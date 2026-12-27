// Checks the project pages against the built site in a real headless Chrome:
// what they do while someone scrolls, swipes and plays with them.
// - wide windows: the cover travels with the scroll and lands exactly on the
//   viewer, in every project; the thumbnails change the image
// - phones: the images are a strip that is swiped, and nothing else moves; on
//   its side, the buttons and a whole image fit
// - every interactive block answers, in both languages
// - the Spanish pages in the classic style and the English ones in the pixel one
// - card → project → next project → back, with the scripts still working
// - the lightbox opens, and the viewer stays on the image it closed with
// - reduced motion and no JS: everything is there, nothing travels
//
// Usage: npm run build && npm run check:browser, which serves the build. Against
// a server of yours: npm run check:project -- http://localhost:4321
// CHROME_PATH and CHROME_ARGS: see scripts/lib/chrome.mjs.
// Exit code 1 when something fails.
import convertTitleToURL from '../src/components/utils/convert_title_to_url.js'
import projectsEn from '../src/data/projects_en.json' with { type: 'json' }
import projectsEs from '../src/data/projects_es.json' with { type: 'json' }
import { launchChrome, requireServer, sleep } from './lib/chrome.mjs'

const BASE = (
  process.argv[2] ||
  process.env.CHECK_BASE ||
  'http://localhost:4321'
).replace(/\/$/, '')
await requireServer('check-project', BASE)

const paths = [
  ...projectsEs.map(({ title }) => `/projects/${convertTitleToURL(title)}/`),
  ...projectsEn.map(({ title }) => `/en/projects/${convertTitleToURL(title)}/`)
]
const first = paths[0]

const failures = []
const check = (ok, message) => {
  console.log(`${ok ? '✓' : '✗'} ${message}`)
  if (!ok) failures.push(message)
}

let browser
try {
  browser = await launchChrome()
} catch (error) {
  console.error(`check-project: ${error.message}`)
  process.exit(1)
}
const { send, evaluate, viewport, pageErrors } = browser

// Every page is checked once per language: Spanish in the classic style and
// English in the pixel one
await send('Page.addScriptToEvaluateOnNewDocument', {
  source: `try { localStorage.setItem('estilo-portafolio-andino', location.pathname.startsWith('/en/') ? 'pixel' : 'classic') } catch {}`
})

const goto = async path => {
  await send('Page.navigate', { url: `${BASE}${path}` })
  for (let i = 0; i < 60; i++) {
    await sleep(100)
    if (
      await evaluate(
        `location.pathname === '${path}' && document.readyState === 'complete'`
      )
    )
      break
  }
  await sleep(250)
}
const scrollTo = async y => {
  await evaluate(`window.scrollTo({ top: ${y}, behavior: 'instant' })`)
  await sleep(120)
}
const reducedMotion = value =>
  send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value }]
  })

const TRIP = `document.querySelector('[data-details]').offsetTop`
const ACTIVE = `[...document.querySelectorAll('.viewer__shot')]
  .findIndex(shot => shot.hasAttribute('data-active'))`

// What each block does, and whether it answered
const TOYS = {
  admin: `$('[data-plant="2"]').click(); return !$('[data-item="2"]').hidden`,
  care: `const was = text('[data-result]'); $$('[data-value]')[1].click()
    return text('[data-result]') !== was`,
  cipher: `const was = $('[data-text]').value; $('[data-mode=decode]').click()
    return $('[data-text]').value !== was && text('[data-result]') === was`,
  converter: `const was = text('[data-result]'); fill('[data-amount]', '25')
    return was !== '' && text('[data-result]') !== was`,
  cube: `fill('[data-turn]', '90')
    return $('.cube__body').style.getPropertyValue('--turn') === '90deg'`,
  deck: `const was = $('[data-deck] [data-place]').dataset.place
    $('[data-next]').click(); return $('[data-deck] [data-place]').dataset.place !== was`,
  finder: `$('[data-type=house]').click()
    return $$('[data-home=flat]').every(home => home.hidden)`,
  interview: `$('[data-right]').click(); return text('[data-result]') !== ''`,
  kana: `$('[data-flip]').click(); return text('[data-status]') !== ''`,
  notes: `$('[data-text]').value = 'ok'; $('[data-form]').requestSubmit()
    return $('[data-notes]').lastElementChild.textContent === 'ok'`,
  pokedex: `const was = text('[data-name]'); $('[data-step="1"]').click()
    return text('[data-name]') !== was`,
  routes: `return $$('li').length > 0`,
  score: `return $('.score__value') !== null`,
  stay: `$('[data-to]').value = $('[data-from]').value
    $('[data-to]').dispatchEvent(new Event('change'))
    return $('[data-result]').hasAttribute('data-small')`,
  theme: `$('[data-switch]').click()
    return $('[data-switch]').getAttribute('aria-checked') === 'true'`,
  ticket: `$('[data-dish="1"]').click(); $('[data-send]').click()
    return !$('[data-line="1"]').hidden && $('[data-ticket]').hasAttribute('data-gone')`
}
const play = async () => {
  const name = await evaluate(`document.querySelector('.toy')?.dataset.toy`)
  if (!TOYS[name]) return `no check for "${name}"`
  const answered = await evaluate(`(() => {
    const root = document.querySelector('.toy')
    const $ = selector => root.querySelector(selector)
    const $$ = selector => [...root.querySelectorAll(selector)]
    const text = selector => $(selector).textContent.trim()
    const fill = (selector, value) => {
      $(selector).value = value
      $(selector).dispatchEvent(new Event('input', { bubbles: true }))
    }
    ${TOYS[name]}
  })()`)
  return answered ? '' : `"${name}" does not answer`
}

try {
  await send('Emulation.setFocusEmulationEnabled', { enabled: true })

  // 1. Every project, in a wide window
  await viewport(1440, 900)
  const missed = []
  const silent = []
  for (const path of paths) {
    await goto(path)
    const trip = await evaluate(TRIP)
    const widths = []
    for (const part of [0, 0.3, 0.6, 0.99]) {
      await scrollTo(trip * part)
      widths.push(
        await evaluate(
          `document.querySelector('[data-cover-box]').getBoundingClientRect().width`
        )
      )
    }
    const landing = await evaluate(`(() => {
      const rect = selector =>
        document.querySelector(selector).getBoundingClientRect()
      const [cover, frame] = [rect('[data-cover-box]'), rect('[data-shots]')]
      // The viewer is still arriving: it has as far to go as the page
      const left = ${trip} - window.scrollY
      return Math.max(
        Math.abs(cover.left - frame.left),
        Math.abs(cover.width - frame.width),
        Math.abs(cover.top - (frame.top - left)),
        Math.abs(cover.height - frame.height)
      )
    })()`)
    const image = await evaluate(ACTIVE)
    const shrinks = widths.every((width, i) => !i || width < widths[i - 1])
    await scrollTo(trip + 40)
    const [cover, frame] = await evaluate(`['[data-cover]', '[data-shots]']
      .map(s => getComputedStyle(document.querySelector(s)).opacity)`)
    if (
      landing > 1.5 ||
      image !== 0 ||
      !shrinks ||
      cover !== '0' ||
      frame !== '1'
    )
      missed.push(
        `${path} off by ${landing.toFixed(1)} px, image ${image + 1}, widths ${widths.map(Math.round).join(' > ')}, opacity ${cover} and ${frame}`
      )
    const problem = await play()
    if (problem) silent.push(`${path}: ${problem}`)
  }
  check(
    !missed.length,
    `the cover lands on the viewer in ${paths.length} pages` +
      missed.map(line => `\n    ${line}`).join('')
  )
  check(
    !silent.length,
    'every interactive block answers' +
      silent.map(line => `\n    ${line}`).join('')
  )

  // 2. Thumbnails and lightbox
  await goto(first)
  await scrollTo((await evaluate(TRIP)) + 10)
  await evaluate(`document.querySelectorAll('[data-thumbs] button')[1].click()`)
  await sleep(600)
  const chosen = await evaluate(`({
    index: ${ACTIVE},
    pressed: document.querySelector('[data-thumbs] [aria-pressed=true]').ariaLabel,
    seen: [...document.querySelectorAll('.viewer__shot')]
      .filter(shot => shot.checkVisibility({ visibilityProperty: true })).length
  })`)
  check(
    chosen.index === 1 && chosen.seen === 1 && /2/.test(chosen.pressed),
    `a thumbnail changes the image (${chosen.pressed})`
  )
  await evaluate(`document.querySelector('.viewer__shot[data-active]').click()`)
  await sleep(1500)
  const opened = await evaluate(`!!document.querySelector('.pswp--open')`)
  await evaluate(`document.querySelector('.pswp__button--arrow--next').click()`)
  await sleep(700)
  await evaluate(`document.querySelector('.pswp__button--close').click()`)
  await sleep(800)
  const focused = await evaluate(
    `[...document.querySelectorAll('.viewer__shot')].indexOf(document.activeElement)`
  )
  check(
    opened &&
      focused === 2 &&
      (await evaluate(ACTIVE)) === 2 &&
      !(await evaluate(`!!document.querySelector('.pswp')`)),
    'the lightbox opens; the viewer and the focus stay on the image it closed with'
  )

  // 3. Keyboard: the links of the first screen come back into view
  await evaluate(`(() => {
    document.querySelector('.hero__actions a').focus({ focusVisible: true, preventScroll: true })
  })()`)
  await sleep(200)
  check(
    (await evaluate('window.scrollY')) === 0,
    'focus on the links of the cover brings it back'
  )

  // Back at the cover, a chosen image gives way to the first one
  await sleep(300)
  check(
    (await evaluate(ACTIVE)) === 0,
    'back at the cover, the viewer goes back to the first image'
  )

  // 4. ClientRouter: card → project → next one → back
  await goto('/')
  await evaluate(
    `document.querySelector('.projects__gallery-item .item__title a').click()`
  )
  await sleep(2000)
  const opening = await evaluate(`({
    path: location.pathname,
    morph: document.querySelector('[data-project]')?.hasAttribute('data-morph')
  })`)
  const answered = await play()
  // Fixed and full screen: left on, it would cover the end of the page
  await scrollTo(99999)
  const leftOver = await evaluate(
    `document.querySelector('[data-cover]').checkVisibility({ opacityProperty: true, visibilityProperty: true })`
  )
  check(!leftOver, 'the cover is gone at the end of the page')
  await evaluate(`document.querySelector('.next__link').click()`)
  await sleep(2000)
  const next = await evaluate(`({
    path: location.pathname,
    top: window.scrollY,
    morph: document.querySelector('[data-project]')?.hasAttribute('data-morph')
  })`)
  const answeredNext = await play()
  await evaluate('history.back()')
  await sleep(2000)
  check(
    opening.morph &&
      next.morph &&
      next.top === 0 &&
      next.path !== opening.path &&
      !answered &&
      !answeredNext &&
      (await evaluate('location.pathname')) === opening.path,
    `card → project → next → back (${opening.path} → ${next.path}) ${answered}${answeredNext}`
  )

  // Each style shows its own cover, and does not download the one of the other.
  // Without cache: a picture already in memory counts as downloaded even if
  // nothing asks for it
  await send('Network.enable')
  await send('Network.setCacheDisabled', { cacheDisabled: true })
  const covers = []
  for (const style of ['clasico', 'pixel']) {
    await goto(`${first}?estilo=${style}`)
    await scrollTo((await evaluate(TRIP)) + 10)
    covers.push(
      await evaluate(`(() => {
        const drawn = [...document.querySelectorAll('main img.pixel-only')]
        return {
          drawn: drawn.length,
          seen: drawn.filter(image => image.checkVisibility()).length,
          real: document.querySelector('main img.classic-only').checkVisibility(),
          downloaded: performance.getEntriesByType('resource')
            .filter(({ name }) => drawn.some(image => image.src === name)).length
        }
      })()`)
    )
  }
  await send('Network.setCacheDisabled', { cacheDisabled: false })
  const [inClassic, inPixel] = covers
  check(
    inPixel.seen === inPixel.drawn &&
      inPixel.drawn > 0 &&
      !inPixel.real &&
      inClassic.real &&
      inClassic.seen === 0 &&
      inClassic.downloaded === 0,
    `each style shows its own cover (${JSON.stringify(covers)})`
  )

  // 5. Phone: a strip to swipe; the cover stays where it is
  await viewport(390, 844, true)
  await goto(first)
  const phone = await evaluate(`(async () => {
    const wait = ms => new Promise(done => setTimeout(done, ms))
    const strip = document.querySelector('[data-shots]')
    const sheet = document.querySelector('[data-details]')
    const peek = innerHeight - sheet.getBoundingClientRect().top
    const box = () => {
      const { top, width } =
        document.querySelector('[data-cover-box]').getBoundingClientRect()
      return top + ' ' + width
    }
    const before = box()
    scrollTo({ top: sheet.offsetTop, behavior: 'instant' })
    await wait(300)
    const still = before === box()
    const second = strip.children[1]
    strip.scrollTo({ left: second.offsetLeft, behavior: 'instant' })
    await wait(500)
    return {
      peek,
      still,
      swipes: strip.scrollWidth > strip.clientWidth,
      mark: [...document.querySelectorAll('[data-marks] i')]
        .findIndex(mark => mark.hasAttribute('data-active')),
      thumbs: document.querySelector('[data-thumbs]').checkVisibility()
    }
  })()`)
  check(
    phone.peek > 16 && phone.peek < 120,
    `phone: the sheet shows its edge (${Math.round(phone.peek)} px)`
  )
  check(phone.still, 'phone: the cover does not move under the sheet')
  check(
    phone.swipes && phone.mark === 1 && !phone.thumbs,
    'phone: the images are swiped and the mark follows'
  )
  await evaluate(`document.querySelectorAll('.viewer__shot')[1].click()`)
  await sleep(1500)
  check(
    await evaluate(`!!document.querySelector('.pswp--open')`),
    'phone: a tap opens the image'
  )

  await viewport(844, 390, true)
  const cut = []
  for (const path of paths) {
    await goto(path)
    const fits = await evaluate(`(() => {
      const { bottom } =
        document.querySelector('.hero__actions a').getBoundingClientRect()
      const image = document.querySelector('.viewer__shot').offsetHeight
      return bottom <= innerHeight && image <= innerHeight
    })()`)
    if (!fits) cut.push(path)
  }
  check(
    !cut.length,
    'phone on its side: the buttons and a whole image fit' +
      cut.map(line => `\n    ${line}`).join('')
  )

  // 6. Reduced motion and no JS
  await viewport(1440, 900)
  const STILL = `(() => {
    const main = document.querySelector('[data-project]')
    const opacity = selector =>
      getComputedStyle(document.querySelector(selector)).opacity
    return !main.hasAttribute('data-morph') &&
      ['[data-cover]', '[data-shots]', '[data-hero-content]']
        .every(selector => opacity(selector) === '1') &&
      [...document.querySelectorAll('.viewer__shot')]
        .map(shot => shot.checkVisibility({ visibilityProperty: true }))
        .every((seen, i) => seen === (i === 0))
  })()`
  await reducedMotion('reduce')
  await goto(first)
  await scrollTo(1200)
  check(await evaluate(STILL), 'reduced motion: nothing travels, all visible')
  await reducedMotion('no-preference')
  await send('Emulation.setScriptExecutionDisabled', { value: true })
  await goto(first)
  check(await evaluate(STILL), 'without JS: nothing travels, all visible')
  await send('Emulation.setScriptExecutionDisabled', { value: false })

  check(
    !pageErrors.length,
    'no uncaught errors in the page' +
      pageErrors.map(line => `\n    ${line}`).join('')
  )
} catch (error) {
  failures.push(String(error))
  console.error(error)
} finally {
  await browser.close()
}

console.log(
  failures.length
    ? `\ncheck-project: ${failures.length} failing`
    : '\ncheck-project: all good'
)
process.exit(failures.length ? 1 : 0)
