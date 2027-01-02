// Checks the scroll animations against the built site in a real headless
// Chrome, driven over the DevTools protocol with Node's built-in WebSocket (no
// Playwright, nothing to install). What it guards only shows up by scrolling:
// - every [data-reveal] block ends visible, and none stays hidden in view
//   (desktop es/en, mobile, after "See all" and after a ClientRouter round trip)
// - ClientRouter keeps `html.js` and the theme across a swap
// - reduced motion and no-JS never hide content
// - keyboard focus shows a hidden block at once, without animating it
// - the red moon turns on, survives a swap and leaves the light theme alone
// - the skills panel marks the projects of each technology without moving
// - its rooms open, close and say what is in them on a phone
// - each verb of the bento phrase opens its panel, and the way over Experience
//   leads to its item, unfolded
// - the clock of the bento tells the distance from the visitor's hour
// - the header hides and the bottom nav shows on scroll (issue fixed in #15)
//
// Usage: npm run build && npm run check:browser, which serves the build. Against
// a server of yours: npm run check:reveal -- http://localhost:4321
// CHROME_PATH and CHROME_ARGS: see scripts/lib/chrome.mjs.
// Exit code 1 when something fails.
import projects from '../src/data/projects_es.json' with { type: 'json' }
import { projectUses } from '../src/data/stack.js'
import { parseArgs } from 'node:util'
import convertTitleToURL from '../src/components/utils/convert_title_to_url.js'
import { launchChrome, requireServer, sleep } from './lib/chrome.mjs'

// Parts that need nothing from each other, to run at the same time:
// `--part=home` (scrolled whole on desktop, in both languages), `--part=pages`
// (the same on a phone and in the other pages) and `--part=behavior` (the rest)
const { values, positionals } = parseArgs({
  options: { part: { type: 'string' } },
  allowPositionals: true
})
const PART = values.part

const BASE = (
  positionals[0] ||
  process.env.CHECK_BASE ||
  'http://localhost:4321'
).replace(/\/$/, '')
await requireServer('check-reveal', BASE)

let browser
try {
  browser = await launchChrome()
} catch (error) {
  console.error(`check-reveal: ${error.message}`)
  process.exit(1)
}
const { send, evaluate, viewport, pageErrors } = browser

const goto = async path => {
  await send('Page.navigate', { url: `${BASE}${path}` })
  await sleep(2500)
}

const scrollTo = y =>
  evaluate(`window.scrollTo({ top: ${y}, behavior: 'instant' })`)

// Reveal blocks inside the viewport that are still not fully visible
const BLOCKS = `[...document.querySelectorAll('[data-reveal], [data-reveal="stagger"] > *')]`

const GAPS = `${BLOCKS}
  .filter(e => {
    const r = e.getBoundingClientRect()
    return r.top < innerHeight - 40 && r.bottom > 40 && r.height > 0
  })
  .filter(e => Number(getComputedStyle(e).opacity) < 0.99)
  .map(e => e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0])`

// What is not shown (filtered-out cards, the photo of Contact on phones) is
// revealed when it shows
const UNREVEALED = `[...document.querySelectorAll('[data-reveal]:not([data-revealed])')]
  .filter(e => e.checkVisibility()).length`

const ROOT_STATE = `({
  js: document.documentElement.classList.contains('js'),
  dark: document.documentElement.classList.contains('dark'),
  theme: document.documentElement.dataset.theme
})`

const failures = []
const check = (ok, message) => {
  console.log(`${ok ? '✓' : '✗'} ${message}`)
  if (!ok) failures.push(message)
}

// Scrolls the whole page in steps of 60% of the viewport, waiting longer than
// the max stagger (210 ms) plus the animation (600 ms) at each one
async function walk(label) {
  const height = await evaluate('document.documentElement.scrollHeight')
  const step = Math.round((await evaluate('innerHeight')) * 0.6)
  const gaps = []
  for (let y = 0; y <= height; y += step) {
    await scrollTo(y)
    await sleep(900)
    const found = await evaluate(GAPS)
    if (found.length) gaps.push(`y=${y}: ${found.join(', ')}`)
  }
  const left = await evaluate(UNREVEALED)
  check(
    gaps.length === 0 && left === 0,
    `${label}: no hidden block in view, all revealed` +
      (gaps.length ? `\n    ${gaps.join('\n    ')}` : '') +
      (left ? `\n    ${left} never revealed` : '')
  )
}

try {
  // Headless Chrome fires no focus events unless the page believes it is
  // focused
  await send('Emulation.setFocusEmulationEnabled', { enabled: true })

  if (!PART || PART === 'home') {
    // 1. Desktop, both languages
    await viewport(1280, 800)
    await goto('/')
    await walk('desktop /')
    await goto('/en')
    await walk('desktop /en')
  }

  if (!PART || PART === 'pages') {
    // 4. Mobile: no stagger, no horizontal overflow from the slide-ins
    await viewport(390, 844, true)
    await goto('/')
    await walk('mobile /')
    const delays = await evaluate(
      `[...document.querySelectorAll('[data-revealed]')].filter(e => e.style.getPropertyValue('--reveal-delay')).length`
    )
    check(delays === 0, 'mobile reveals without stagger')
    check(
      !(await evaluate('document.documentElement.scrollWidth > innerWidth')),
      'mobile has no horizontal overflow'
    )

    // The other pages: a project, on both sizes, and the 404
    const [project] = projects.filter(({ highlights }) => highlights)
    const path = `/projects/${convertTitleToURL(project.title)}/`
    await goto(path)
    await walk('mobile project')
    await viewport(1280, 800)
    await goto(path)
    await walk('desktop project')
    await goto('/404')
    await walk('404')

    // The example of the reviewer: every button leads to its answer, one answer
    // and no button of another state at a time, and nothing moves
    await goto('/revisor-de-codigo-con-ia/')
    await walk('reviewer')
    const answers = await evaluate(`(() => {
      const root = document.querySelector('[data-review]')
      const shown = selector =>
        [...root.querySelectorAll(selector)].filter(
          part => getComputedStyle(part).visibility === 'visible'
        )
      const height = root.offsetHeight
      return ['fixed', 'approved', 'found', 'forced', 'found'].filter(state => {
        shown('button').find(button => button.dataset.to === state).click()
        return (
          shown('[data-verdict] > *').length === 1 &&
          shown('[data-verdict] > *')[0].dataset.when === state &&
          root.offsetHeight === height &&
          document.activeElement.matches('[data-verdict]')
        )
      }).length
    })()`)
    check(answers === 5, `the example of the reviewer answers (${answers}/5)`)

    // The picture of the next project comes closer as the page ends
    await goto(path)
    const near = await evaluate(`(async () => {
    const next = document.querySelector('.next')
    const cover = next.querySelector('img.next__cover')
    const at = async y => {
      scrollTo({ top: y, behavior: 'instant' })
      await new Promise(done => setTimeout(done, 200))
      const { transform } = getComputedStyle(cover)
      return transform === 'none' ? 1 : new DOMMatrix(transform).a
    }
    const top = next.getBoundingClientRect().top + scrollY
    return [await at(top - innerHeight * 0.6), await at(top + next.offsetHeight)]
  })()`)
    check(
      near[0] > 1.02 && near[0] < 1.14 && near[1] < 1.001,
      `the next project comes closer with the scroll (${near.join(' → ')})`
    )

    // The line of Experience grows with the scroll
    await goto('/')
    const line = await evaluate(`(async () => {
    const list = document.querySelector('.timeline')
    const top = list.getBoundingClientRect().top + scrollY
    const at = async y => {
      scrollTo({ top: y, behavior: 'instant' })
      await new Promise(done => setTimeout(done, 200))
      return Number(getComputedStyle(list, '::after').scale.split(' ')[1] ?? 1)
    }
    return [
      await at(top - innerHeight),
      await at(top + list.offsetHeight / 2 - innerHeight * 0.7),
      await at(top + list.offsetHeight)
    ]
  })()`)
    check(
      line[0] === 0 && Math.abs(line[1] - 0.5) < 0.05 && line[2] === 1,
      `the line of Experience follows the scroll (${line.join(' → ')})`
    )
  }

  if (!PART || PART === 'behavior') {
    // 2. "See all" adds cards after load: they must join the system
    await goto('/')
    await evaluate(
      `document.getElementById('projects').scrollIntoView({ behavior: 'instant' })`
    )
    await sleep(1200)
    const before = await evaluate(
      `document.querySelectorAll('.projects__gallery-item:not([hidden])').length`
    )
    await evaluate(`document.querySelector('.projects__btn')?.click()`)
    await sleep(300)
    const after = await evaluate(
      `document.querySelectorAll('.projects__gallery-item:not([hidden])').length`
    )
    check(after > before, `"See all" renders more cards (${before} → ${after})`)
    await walk('after "See all"')

    // Skills panel: each relic lights exactly the projects that use it, and
    // nothing changes size
    const panel = await evaluate(`(() => {
    const root = document.querySelector('[data-stack]')
    const height = root.offsetHeight
    const lit = {}
    let moved = 0
    let pressed = 0
    let silent = 0
    const keys = document.querySelectorAll('#skills [data-key]')
    keys.forEach(key => {
      key.click()
      lit[key.textContent.trim()] = [
        ...root.querySelectorAll('a[data-on][href*="/projects/"]')
      ].length
      if (root.offsetHeight !== height) moved++
      if (document.querySelectorAll('#skills [aria-pressed=true]').length === 1)
        pressed++
      if (!root.querySelector('[data-stack-status]').textContent.trim()) silent++
      // One name in view, and it is the one of the chosen technology
      const said = [...root.querySelectorAll('[data-stack-panel] strong')]
        .filter(name => name.closest('[data-view]').matches('[data-on]') &&
          !name.closest('.stack__note:not([data-on])'))
      if (said.length !== 1 || said[0].textContent !== key.dataset.name) silent++
    })
    return { lit, moved, pressed, silent, keys: keys.length }
  })()`)
    const current = projects.filter(project => !project.archived)
    const wrong = Object.keys(panel.lit).filter(
      name =>
        panel.lit[name] !==
        current.filter(project => projectUses(project).has(name)).length
    )
    const missing = current
      .flatMap(project => project.technologies)
      .filter(name => !(name in panel.lit))
    check(
      wrong.length === 0 && panel.pressed === panel.keys,
      `skills panel lights the right projects with ${panel.keys} technologies` +
        (wrong.length ? `\n    ${wrong.join(', ')}` : '')
    )
    check(
      missing.length === 0,
      'every technology of every project can be chosen' +
        (missing.length ? `\n    ${missing.join(', ')}` : '')
    )
    // The piece of NotChatbot: the trip fits in the same panel, only one of the
    // two is in view, and each technology of the trip leads to its lights
    const trip = await evaluate(`(() => {
    const root = document.querySelector('[data-stack]')
    const height = root.offsetHeight
    const open = root.querySelector('[data-trip-open]')
    const lit = () => document.querySelectorAll('#skills [data-key][data-lit]').length
    const seen = name => root.querySelector(name).checkVisibility({ visibilityProperty: true })
    const pressed = () => document.querySelectorAll('#skills [aria-pressed=true]')
    const stops = [...root.querySelectorAll('[data-view=trip] [data-go]')]
    const wrong = stops.filter(stop => {
      open.click()
      const opened = seen('.trip__stops') && !seen('.stack__lights') &&
        lit() === root.querySelector('a[data-uses]').dataset.uses.split(' ').length && pressed().length === 1 && pressed()[0] === open
      const same = root.offsetHeight === height
      const name = stop.textContent.trim()
      stop.click()
      return !(opened && same && !seen('.trip__stops') && seen('.stack__lights') &&
        lit() === 0 && pressed().length === 1 && pressed()[0].dataset.name === name &&
        document.activeElement === pressed()[0] &&
        root.querySelector('.stack__light').hasAttribute('data-on'))
    }).map(stop => stop.textContent.trim())
    return { stops: stops.length, wrong }
  })()`)
    check(
      trip.stops > 0 && trip.wrong.length === 0,
      `the trip of a message opens in the panel and leads to its ${trip.stops} technologies` +
        (trip.wrong.length ? `\n    ${trip.wrong.join(', ')}` : '')
    )
    // Behind each chosen one, the room of its area; and each one in the view of
    // a program leads to its technology
    const stage = await evaluate(`(() => {
    const root = document.querySelector('[data-stack]')
    const $stage = root.querySelector('[data-stage]')
    const rooms = [...document.querySelectorAll('#skills [data-room]')]
    const keys = [...document.querySelectorAll('#skills [data-key]')]
    const height = root.offsetHeight
    const wrong = keys.filter(key => {
      key.click()
      const area = key.dataset.area ?? key.closest('[data-room]').dataset.room
      return !$stage.checkVisibility({ visibilityProperty: true }) ||
        root.offsetHeight !== height ||
        rooms[$stage.style.getPropertyValue('--i')]?.dataset.room !== area
    }).map(key => key.dataset.name)
    const tools = [...root.querySelectorAll('.bench__key')]
    wrong.push(...tools.filter(tool => {
      tool.click()
      const key = document.querySelector('#skills [data-key][aria-pressed=true]')
      return key.dataset.name !== tool.textContent.trim()
    }).map(tool => tool.textContent.trim()))
    root.querySelector('[data-trip-open]').click()
    if ($stage.checkVisibility({ visibilityProperty: true })) wrong.push('trip')
    return { keys: keys.length, tools: tools.length, wrong }
  })()`)
    check(
      stage.keys > 0 && stage.tools > 0 && stage.wrong.length === 0,
      `each technology has the room of its area behind (${stage.keys})` +
        (stage.wrong.length ? `\n    ${stage.wrong.join(', ')}` : '')
    )
    // The icons of the bento choose their relic
    const picked = await evaluate(`(() => {
    const links = [...document.querySelectorAll('[data-tech]')]
    const missed = links.filter(link => {
      link.click()
      const key = document.activeElement
      return key.dataset.name !== link.dataset.tech ||
        key.getAttribute('aria-pressed') !== 'true'
    })
    return { links: links.length, missed: missed.length }
  })()`)
    check(
      picked.links > 0 && picked.missed === 0,
      `each icon of the bento opens its technology (${picked.links})`
    )
    check(
      panel.moved === 0 && panel.silent === 0,
      'skills panel keeps its size and announces every choice'
    )
    await sleep(1000)
    const cards = await evaluate(`(async () => {
    const shown = () =>
      document.querySelectorAll('.projects__gallery-item:not([hidden])').length
    const wait = () => new Promise(done => setTimeout(done, 200))
    const before = shown()
    document.querySelector('.projects__switch').click()
    await wait()
    const practice = shown()
    document.querySelectorAll('.projects__chip')[1].click()
    await wait()
    return { before, practice, filtered: shown() }
  })()`)
    check(
      cards.practice > cards.before && cards.filtered < cards.practice,
      `project filters work (${cards.before} → ${cards.practice} → ${cards.filtered})`
    )

    // The tower on a phone: a closed room shows what it has and lets nobody
    // press it; open, it says there what there is to say, without going away
    await viewport(390, 844, true)
    await goto('/')
    const tower = await evaluate(`(async () => {
    const wait = () => new Promise(done => setTimeout(done, 500))
    const rooms = [...document.querySelectorAll('#skills [data-room]')]
    const open = room => room.querySelector('.room__open')
    const shut = room => room.querySelector('ul').inert &&
      open(room).getAttribute('aria-expanded') === 'false'
    const fails = []
    const expect = (fine, what) => fine || fails.push(what)
    expect(rooms.every(shut), 'they start closed')
    const low = Math.max(...rooms.map(room => room.offsetHeight))
    expect(low < 90, 'closed, they are low: ' + low)
    rooms[3].scrollIntoView({ block: 'center', behavior: 'instant' })
    await wait()
    for (const room of rooms) {
      open(room).click()
      const key = room.querySelector('[data-key]')
      const top = scrollY
      key.click()
      const note = document.querySelector('[data-here]')
      expect(!shut(room) && room.offsetHeight > low, room.dataset.room + ' opens')
      expect(room.contains(note) && note.checkVisibility() &&
        note.firstElementChild.textContent.trim(), room.dataset.room + ' tells')
      expect(rooms.filter(one => one.matches('[data-lit]')).includes(room),
        room.dataset.room + ' lights up')
      expect(Math.abs(scrollY - top) < 2, room.dataset.room + ' stays')
      open(room).click()
      expect(shut(room), room.dataset.room + ' closes')
    }
    const all = document.querySelector('[data-all]')
    const says = all.textContent
    all.click()
    expect(!rooms.some(shut) && all.textContent !== says, 'all open')
    all.click()
    expect(rooms.every(shut) && all.textContent.trim() === says.trim(), 'all close')
    document.querySelector('.feat [data-go]').click()
    expect(rooms.filter(one => one.matches('[data-open]')).length === 1,
      'a link to one opens its room')
    await wait()
    document.querySelector('[data-key]').click()
    expect(rooms.filter(one => one.matches('[data-lit]')).length === 1,
      'a main one lights up its room')
    return { rooms: rooms.length, fails }
  })()`)
    check(
      tower.rooms > 0 && tower.fails.length === 0,
      `the ${tower.rooms} rooms of the tower open and close on a phone` +
        (tower.fails.length ? `\n    ${tower.fails.join('\n    ')}` : '')
    )
    await viewport(1280, 800)

    // 3. ClientRouter round trip: `js` and the theme survive both swaps
    await evaluate(`localStorage.setItem('darkMode-portafolio-andino', 'true')`)
    await goto('/')
    await evaluate(`document.querySelector('.item__title a').click()`)
    await sleep(2500)
    const onProject = await evaluate(ROOT_STATE)
    await evaluate('history.back()')
    await sleep(2500)
    const back = await evaluate(ROOT_STATE)
    check(
      onProject.js && onProject.dark && onProject.theme === 'dark',
      'navigating to a project keeps html.js and the dark theme'
    )
    check(
      back.js && back.dark && back.theme === 'dark',
      'navigating back keeps html.js and the dark theme'
    )
    await walk('after a ClientRouter round trip')

    // A card leans towards the mouse and goes back when it leaves, in
    // both styles (the classic one last: what follows goes on in it)
    for (const style of ['pixel', 'clasico']) {
      await goto(`/?estilo=${style}`)
      const spot = await evaluate(`(async () => {
      const card = document.querySelector('[data-tilt]')
      card.scrollIntoView({ block: 'center', behavior: 'instant' })
      await new Promise(done => setTimeout(done, 1200))
      const { left, top, width, height } = card.getBoundingClientRect()
      return { x: left + width * 0.8, y: top + height * 0.3 }
    })()`)
      const LEAN = `getComputedStyle(document.querySelector('[data-tilt]')).transform`
      const move = async (x, y) => {
        await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y })
        await sleep(700)
        return evaluate(LEAN)
      }
      const lean = [await move(spot.x, spot.y), await move(2, 2)]
      check(
        lean[0].startsWith('matrix3d') && lean[1] === 'none',
        `a card leans towards the mouse and goes back (${style})`
      )
    }

    // On a slow connection a page change says it is working, and stops
    await send('Network.enable')
    await send('Network.emulateNetworkConditions', {
      offline: false,
      latency: 800,
      downloadThroughput: -1,
      uploadThroughput: -1
    })
    const LOADING = `document.documentElement.hasAttribute('data-loading')`
    await evaluate(`document.querySelector('.item__title a').click()`)
    await sleep(500)
    const waiting = await evaluate(LOADING)
    await sleep(3500)
    const arrived = await evaluate(
      `!${LOADING} && Boolean(document.querySelector('[data-project]'))`
    )
    await send('Network.emulateNetworkConditions', {
      offline: false,
      latency: 0,
      downloadThroughput: -1,
      uploadThroughput: -1
    })
    check(waiting && arrived, 'a slow page change shows the loading line')

    // The red moon: ?luna=roja turns it on, a swap keeps it and it only paints
    // the dark theme. The moon of the bento answers when pressed
    const MOON = `({
    moon: document.documentElement.dataset.moon ?? '',
    ground: getComputedStyle(document.documentElement)
      .getPropertyValue('--dark-background').trim()
  })`
    await goto('/?luna=roja')
    const classic = await evaluate(MOON)
    await goto('/?estilo=pixel&luna=normal')
    const calm = await evaluate(MOON)
    await goto('/?luna=roja')
    const red = await evaluate(MOON)
    const quote = await evaluate(`(() => {
    const orbit = document.querySelector('[data-orbit]')
    const said = () => orbit.nextElementSibling.textContent.trim()
    orbit.click()
    const on = said()
    orbit.click()
    return { on, off: said() }
  })()`)
    await evaluate(`document.querySelector('.item__title a').click()`)
    await sleep(2500)
    const redProject = await evaluate(MOON)
    await evaluate(`document.documentElement.dataset.theme = 'light'`)
    const dawn = await evaluate(MOON)
    check(
      classic.moon === '' &&
        calm.moon === '' &&
        red.moon === 'blood' &&
        red.ground !== calm.ground &&
        redProject.moon === 'blood' &&
        redProject.ground === red.ground,
      'the red moon paints the dark pixel style and survives a navigation'
    )
    check(
      dawn.ground !== red.ground,
      'the red moon leaves the light theme alone'
    )
    check(quote.on && !quote.off, 'the moon of the bento answers and goes back')
    await evaluate(`sessionStorage.removeItem('luna')`)
    await evaluate(`localStorage.removeItem('estilo-portafolio-andino')`)

    // The hour in Argentina and how far it is, from places without daylight
    // saving: the answer is the same all year
    const far = []
    for (const zone of [
      'America/Argentina/Buenos_Aires',
      'Asia/Tokyo',
      'Asia/Kolkata',
      'Pacific/Honolulu'
    ]) {
      await send('Emulation.setTimezoneOverride', { timezoneId: zone })
      await goto('/')
      far.push(
        await evaluate(`(() => {
    const light = [...document.querySelectorAll('[data-light]')]
      .filter(one => one.checkVisibility())
    return document.querySelector('[data-clock]').textContent
      .replace(/^.*?m\\.,/, '').trim() + (light.length === 1 ? '' : ' (sky)')
  })()`)
      )
    }
    await send('Emulation.setTimezoneOverride', { timezoneId: '' })
    check(
      far.join('; ') ===
        'la misma hora que vos; 12 h menos que vos; 8,5 h menos que vos; 7 h más que vos',
      `the clock of the bento tells how far Argentina is (${far.join('; ')})`
    )

    // The appearance panel: opens from the button, inside the window, and what is
    // chosen is painted, remembered and kept by a navigation
    const LOOK = `({
    style: document.documentElement.dataset.style ?? 'classic',
    theme: document.documentElement.dataset.theme,
    ground: getComputedStyle(document.body).backgroundColor,
    photo: document.querySelector('.bento__2-img.classic-only')?.checkVisibility()
  })`
    const choose = value =>
      evaluate(`(async () => {
      const button = [...document.querySelectorAll('[data-appearance]')]
        .find(b => b.checkVisibility())
      const panel = document.getElementById('appearance')
      // Nothing over the button: a click from a script would not notice
      const r = button.getBoundingClientRect()
      const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)
      const free = panel.matches(':popover-open') || button.contains(top)
      if (!panel.matches(':popover-open')) button.click()
      const box = panel.getBoundingClientRect()
      panel.querySelector('[value="${value}"]').click()
      await new Promise(done => setTimeout(done, 1200))
      return free && box.width > 200 && box.left >= 0 && box.top >= 0 &&
        box.right <= innerWidth && box.bottom <= innerHeight
    })()`)
    for (const width of [1440, 390]) {
      await viewport(width, 844, width < 768)
      await goto('/')
      const start = await evaluate(LOOK)
      const inside = await choose('pixel')
      const pixel = await evaluate(LOOK)
      await choose(start.theme === 'dark' ? 'light' : 'dark')
      const other = await evaluate(LOOK)
      // Again, now with the pixel style on
      await goto('/')
      const insidePixel = await choose('pixel')
      await evaluate(`document.querySelector('.item__title a').click()`)
      await sleep(2500)
      const project = await evaluate(LOOK)
      const insideProject = await choose('classic')
      await goto('/')
      const end = await evaluate(LOOK)
      check(
        inside && insidePixel && insideProject,
        `the appearance button is free and its panel opens inside the window (${width} px)`
      )
      check(
        start.style === 'classic' &&
          start.photo &&
          pixel.style === 'pixel' &&
          !pixel.photo &&
          pixel.ground !== start.ground,
        `the classic style is the first one and the pixel one can be chosen (${width} px)`
      )
      check(
        other.theme !== start.theme &&
          other.ground !== pixel.ground &&
          project.style === 'pixel' &&
          project.theme === other.theme,
        `light and dark change too, and a navigation keeps both (${width} px)`
      )
      check(
        end.style === 'classic' && end.theme === other.theme,
        `the choice is there after loading again (${width} px)`
      )
      await evaluate(`localStorage.clear()`)
    }
    // The phrase of the bento: each verb opens its panel inside the page, away
    // from the phrase, one at a time; and the last one changes the style
    for (const width of [1440, 390]) {
      await viewport(width, 844, width < 768)
      await goto('/')
      const rooms = await evaluate(`(async () => {
      const wait = ms => new Promise(done => setTimeout(done, ms))
      const phrase = document.querySelector('.phrase p')
      phrase.scrollIntoView({ block: 'center', behavior: 'instant' })
      const verbs = [...phrase.querySelectorAll('button')]
      const wrong = []
      for (const verb of verbs) {
        verb.click()
        await wait(300)
        const open = [...document.querySelectorAll('[data-room]:popover-open')]
        const box = open[0]?.getBoundingClientRect()
        const said = phrase.getBoundingClientRect()
        const ok = open.length === 1 &&
          open[0].id === verb.getAttribute('popovertarget') &&
          verb.hasAttribute('data-open') &&
          phrase.querySelectorAll('[data-open]').length === 1 &&
          box.left >= 0 && box.right <= innerWidth &&
          box.top >= 0 && box.bottom <= innerHeight &&
          (box.top >= said.bottom || box.bottom <= said.top)
        if (!ok) wrong.push(verb.textContent)
      }
      const before = document.documentElement.dataset.style
      document.querySelector(':popover-open [data-switch=style]').click()
      await wait(900)
      const after = document.documentElement.dataset.style
      document.querySelector(':popover-open').hidePopover()
      return { verbs: verbs.length, wrong, before, after }
    })()`)
      check(
        rooms.verbs === 5 && rooms.wrong.length === 0,
        `each verb of the phrase opens its panel (${width} px)` +
          (rooms.wrong.length ? `\n    ${rooms.wrong.join(', ')}` : '')
      )
      check(
        !rooms.before && rooms.after === 'pixel',
        `the phrase changes the style (${width} px)`
      )
      await evaluate(`localStorage.clear()`)
    }

    // The way over Experience: on a phone, each part leads to its item, unfolded
    const ways = await evaluate(`document.querySelectorAll('.way a').length`)
    const lost = []
    for (let i = 0; i < ways; i++) {
      await goto('/')
      const missed = await evaluate(`(async () => {
      const link = document.querySelectorAll('.way a')[${i}]
      link.scrollIntoView({ block: 'center', behavior: 'instant' })
      link.click()
      await new Promise(done => setTimeout(done, 1500))
      const item = document.getElementById(link.hash.slice(1))
      const { top } = item.getBoundingClientRect()
      const ok = item.matches(':target') && item.querySelector('details').open &&
        top >= 0 && top < innerHeight / 2
      return ok ? '' : link.hash + ' at ' + Math.round(top)
    })()`)
      if (missed) lost.push(missed)
    }
    check(
      ways === 5 && lost.length === 0,
      `each part of the way leads to its item (${ways})` +
        (lost.length ? `\n    ${lost.join(', ')}` : '')
    )
    // It is whole in sight at any width, in one shape or the other, with every
    // name inside the window and none over another. So are the rooms of the studies
    const crowded = []
    for (const path of ['/', '/en/']) {
      await goto(path)
      for (const width of [320, 360, 390, 480, 640, 720, 768, 1024, 1440]) {
        await viewport(width, 844, width < 800)
        const found = await evaluate(`(async () => {
        await new Promise(done => setTimeout(done, 120))
        const world = document.querySelector('.way__world')
        const found = []
        const boxes = [...world.querySelectorAll('strong, strong + span')].map(e => {
          const range = document.createRange()
          range.selectNodeContents(e)
          return [e.textContent, range.getBoundingClientRect()]
        })
        for (const [name, box] of [
          ['the world', world.getBoundingClientRect()],
          ...boxes,
          ...[...document.querySelectorAll('.study')].map(e => ['a room', e.getBoundingClientRect()])
        ])
          if (box.left < 0 || box.right > innerWidth + 0.5 || !box.width)
            found.push(name + ' is cut')
        boxes.forEach(([name, a], i) => boxes.slice(i + 1).forEach(([other, b]) => {
          if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 3 && b.top < a.bottom - 3)
            found.push(name + ' over ' + other)
        }))
        return found
      })()`)
        crowded.push(...found.map(problem => `${path} ${width} px: ${problem}`))
      }
    }
    check(
      crowded.length === 0,
      'the way and the rooms are whole in sight, 320 to 1440 px' +
        (crowded.length ? `\n    ${crowded.join('\n    ')}` : '')
    )
    // On a phone, someone climbs its ladder at the height one is reading
    await viewport(390, 844, true)
    for (const style of ['clasico', 'pixel']) {
      await goto(`/?estilo=${style}`)
      const climb = await evaluate(`(async () => {
      const walker = document.querySelector('.way__walker')
      const ladder = walker.getBoundingClientRect().height
      const steps = new Set()
      for (let y = -300; y < 400; y += 9) {
        scrollTo({ top: scrollY + walker.getBoundingClientRect().top + y, behavior: 'instant' })
        await new Promise(requestAnimationFrame)
        await new Promise(requestAnimationFrame)
        steps.add(Math.round(new DOMMatrix(getComputedStyle(walker, '::before').transform).e))
      }
      return { ladder: Math.round(ladder), steps: steps.size, position: getComputedStyle(walker, '::before').position }
    })()`)
      check(
        climb.ladder > 300 && climb.steps === 2 && climb.position === 'sticky',
        `on a phone someone climbs with the scroll, ${style} (${JSON.stringify(climb)})`
      )
    }
    await evaluate(`localStorage.clear()`)
    await viewport(1440, 900)
    await evaluate(`localStorage.removeItem('darkMode-portafolio-andino')`)

    // 5. Reduced motion and no JS never hide content
    await viewport(1280, 800)
    await send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }]
    })
    await goto('/')
    const hiddenReduced = await evaluate(
      `${BLOCKS}.filter(e => getComputedStyle(e).opacity !== '1').length`
    )
    check(hiddenReduced === 0, 'reduced motion: nothing hidden')
    await send('Emulation.setEmulatedMedia', { features: [] })

    await send('Emulation.setScriptExecutionDisabled', { value: true })
    await goto('/')
    const hiddenNoJs = await evaluate(
      `${BLOCKS}.filter(e => getComputedStyle(e).opacity !== '1').length`
    )
    check(hiddenNoJs === 0, 'without JS: nothing hidden')
    await send('Emulation.setScriptExecutionDisabled', { value: false })

    // 6. Keyboard focus on a block that is still hidden. A URL not loaded
    // before: reloading the same one restores its scroll, already revealed
    await goto('/?focus-check')
    const focus = await evaluate(`(() => {
    const link = document.querySelector('.contact__link-btn')
    const box = link.closest('[data-reveal]')
    const wasHidden = !box.hasAttribute('data-revealed')
    link.focus({ preventScroll: true })
    const style = getComputedStyle(link)
    return { wasHidden, opacity: style.opacity, animation: style.animationName }
  })()`)
    check(
      focus.wasHidden && focus.opacity === '1' && focus.animation === 'none',
      'focus on a hidden block shows it at once, without animation'
    )

    // 7. Scroll-driven header and bottom nav
    await scrollTo(900)
    await sleep(600)
    const scrolled = await evaluate(`({
    header: getComputedStyle(document.getElementById('header')).opacity,
    nav: new DOMMatrix(getComputedStyle(document.getElementById('nav')).transform).m42
  })`)
    check(
      scrolled.header === '0' && scrolled.nav === 0,
      'scrolled: header hidden, bottom nav in place'
    )
  }

  check(
    pageErrors.length === 0,
    'no uncaught errors in the page' +
      (pageErrors.length ? `\n    ${pageErrors.join('\n    ')}` : '')
  )
} catch (error) {
  failures.push(String(error))
  console.error(error)
} finally {
  await browser.close()
}

console.log(
  failures.length
    ? `\ncheck-reveal: ${failures.length} failing`
    : '\ncheck-reveal: all good'
)
process.exit(failures.length ? 1 : 0)
