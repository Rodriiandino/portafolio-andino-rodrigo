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
// - the header hides and the bottom nav shows on scroll (issue fixed in #15)
//
// Usage: npm run build && npm run check:browser, which serves the build. Against
// a server of yours: npm run check:reveal -- http://localhost:4321
// CHROME_PATH and CHROME_ARGS: see scripts/lib/chrome.mjs.
// Exit code 1 when something fails.
import projects from '../src/data/projects_es.json' with { type: 'json' }
import { core } from '../src/data/stack.js'
import { launchChrome, requireServer, sleep } from './lib/chrome.mjs'

const BASE = (
  process.argv[2] ||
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
const GAPS = `[...document.querySelectorAll('[data-reveal]')]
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

  // 1. Desktop, both languages
  await viewport(1280, 800)
  await goto('/')
  await walk('desktop /')
  await goto('/en')
  await walk('desktop /en')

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
    root.querySelectorAll('[data-key]').forEach(key => {
      key.click()
      lit[key.textContent.trim()] = [
        ...root.querySelectorAll('a[data-on]:not([href="#experience"])')
      ].length
      if (root.offsetHeight !== height) moved++
      if (root.querySelectorAll('[aria-pressed=true]').length === 1) pressed++
      if (!root.querySelector('[data-stack-status]').textContent.trim()) silent++
    })
    return { lit, moved, pressed, silent, notes:
      root.querySelectorAll('[data-note][data-on]').length }
  })()`)
  const wrong = core.filter(
    ({ name }) =>
      panel.lit[name] !==
      projects.filter(
        ({ archived, technologies }) => !archived && technologies.includes(name)
      ).length
  )
  check(
    wrong.length === 0 && panel.pressed === core.length && panel.notes === 1,
    `skills panel lights the right projects (${JSON.stringify(panel.lit)})`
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
  check(dawn.ground !== red.ground, 'the red moon leaves the light theme alone')
  check(quote.on && !quote.off, 'the moon of the bento answers and goes back')
  await evaluate(`sessionStorage.removeItem('luna')`)
  await evaluate(`localStorage.removeItem('estilo-portafolio-andino')`)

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
  await viewport(1440, 900)
  await evaluate(`localStorage.removeItem('darkMode-portafolio-andino')`)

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

  // 5. Reduced motion and no JS never hide content
  await viewport(1280, 800)
  await send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }]
  })
  await goto('/')
  const hiddenReduced = await evaluate(
    `[...document.querySelectorAll('[data-reveal]')].filter(e => getComputedStyle(e).opacity !== '1').length`
  )
  check(hiddenReduced === 0, 'reduced motion: nothing hidden')
  await send('Emulation.setEmulatedMedia', { features: [] })

  await send('Emulation.setScriptExecutionDisabled', { value: true })
  await goto('/')
  const hiddenNoJs = await evaluate(
    `[...document.querySelectorAll('[data-reveal]')].filter(e => getComputedStyle(e).opacity !== '1').length`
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
    const style = getComputedStyle(box)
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
