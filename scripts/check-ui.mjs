// Measures the rendered interface in a real headless Chrome, where reading the
// CSS is not enough: content cut at some width, tap targets that are too small,
// low contrast in a theme or on a red night, controls without a name, images that
// never load. It covers the home and one project page, in es and en, and the
// colors and the width of every project, since each one has its own accent.
//
// Usage: npm run build && npm run check:browser, which serves the build. Against
// a server of yours: npm run check:ui -- http://localhost:4321
// CHROME_PATH and CHROME_ARGS: see scripts/lib/chrome.mjs.
// Errors fail (exit code 1). Warnings need a pair of eyes: use npm run capture.
import convertTitleToURL from '../src/components/utils/convert_title_to_url.js'
import projects from '../src/data/projects_es.json' with { type: 'json' }
import { LOOKS, launchChrome, requireServer, sleep } from './lib/chrome.mjs'

const BASE = (
  process.argv[2] ||
  process.env.CHECK_BASE ||
  'http://localhost:4321'
).replace(/\/$/, '')
const WIDTHS = [320, 390, 620, 768, 860, 1024, 1440, 1920]
const MOBILE_MAX = 768
const THEMES = Object.keys(LOOKS)

await requireServer('check-ui', BASE)

// Runs in the page. Reduced motion is on, so nothing is hidden by data-reveal.
const HELPERS = `
  const describe = e => {
    const name = e.tagName.toLowerCase() +
      (e.id ? '#' + e.id : '') +
      (typeof e.className === 'string' && e.className.trim()
        ? '.' + e.className.trim().split(/\\s+/)[0] : '')
    const text = (e.getAttribute('aria-label') || e.textContent || '')
      .replace(/\\s+/g, ' ').trim().slice(0, 12)
    return text ? name + ' "' + text + '"' : name
  }
  const shown = e => {
    const r = e.getBoundingClientRect()
    if (r.width < 2 || r.height < 2) return false
    return e.checkVisibility({ opacityProperty: true, visibilityProperty: true })
  }
  const hiddenOnPurpose = e => e.closest('.sr-only, .skip-link, .tooltip__text')
  const ownText = e => [...e.childNodes]
    .filter(n => n.nodeType === 3).map(n => n.data).join('').trim()
  const all = selector => [...document.querySelectorAll(selector)]
    .filter(e => shown(e) && !hiddenOnPurpose(e))
`

const run = body => `(() => { ${HELPERS} ${body} })()`

// <main> hides its overflow: with a fixed height, whatever does not fit is lost
// and there is no scroll bar to reach it
const CUT_BELOW = run(`
  const clipped = e => {
    for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) {
      const { position, overflowY } = getComputedStyle(p)
      if (/auto|scroll/.test(overflowY) || position === 'fixed') return false
      if (/hidden|clip/.test(overflowY) &&
        e.getBoundingClientRect().top >= p.getBoundingClientRect().bottom)
        return true
    }
    return false
  }
  return all('body *')
    .filter(e => ownText(e) || e.matches('a, button, input'))
    .filter(clipped)
    .map(describe)
`)

// <html> and <main> hide the horizontal overflow, so scrollWidth lies: look for
// content that ends outside the window without a scroller to reach it
const CUT_OFF = run(`
  const scrolls = e => {
    for (let p = e.parentElement; p && p !== document.body; p = p.parentElement)
      if (/auto|scroll/.test(getComputedStyle(p).overflowX)) return true
    return false
  }
  return all('body *')
    .filter(e => ownText(e) || e.matches('a, button, input'))
    .filter(e => {
      const r = e.getBoundingClientRect()
      return (r.right > innerWidth + 1 || r.left < -1) && !scrolls(e)
    })
    .map(describe)`)

// The iPhone enlarges some texts when the page is zoomed out, and anybody can
// ask for larger ones: the cards of the bento grow with what they say
const SPILLED = run(`
  document.documentElement.style.fontSize = '120%'
  const found = [...document.querySelectorAll('.bento-item')].flatMap(card => {
    const c = card.getBoundingClientRect()
    return [...card.querySelectorAll('*')]
      .filter(e => shown(e) && !hiddenOnPurpose(e) &&
        (ownText(e) || e.matches('a, button')) &&
        !e.closest('.phrase__panel, .bento__6-name'))
      .filter(e => {
        const r = e.getBoundingClientRect()
        return r.bottom > c.bottom + 1 || r.right > c.right + 1 ||
          r.top < c.top - 1 || r.left < c.left - 1
      })
      .map(describe)
  })
  document.documentElement.style.fontSize = ''
  return found`)

// A last row with a hole in it: one card alone beside nothing
const HOLES = run(`
  return ['.projects__gallery', '.skills .stack'].flatMap(name => {
    const grid = document.querySelector(name)
    if (!grid) return []
    const cards = [...grid.children].filter(shown).map(e => e.getBoundingClientRect())
    const bottom = Math.max(...cards.map(r => r.bottom))
    const last = Math.max(...cards.filter(r => r.bottom > bottom - 2).map(r => r.right))
    // The frame of the pixel style goes in the margin (styles/frames.css)
    const frame = parseFloat(getComputedStyle(grid.lastElementChild).marginRight)
    return last + frame < grid.getBoundingClientRect().right - 2 ? [name] : []
  })`)

// WCAG 2.5.8: 24x24 px, except links inside a sentence
const TARGETS = run(`
  return all('a[href], button, [role="switch"], input, select')
    .filter(e => getComputedStyle(e).display !== 'inline' ||
      !ownText(e.parentElement))
    .map(e => ({ e, r: e.getBoundingClientRect() }))
    .filter(({ r }) => r.width < 24 || r.height < 24)
    .map(({ e, r }) =>
      describe(e) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height))`)

const NAMELESS = run(`
  return all('a[href], button, [role="switch"]')
    .filter(e => {
      const labelled = (e.getAttribute('aria-labelledby') || '').split(/\\s+/)
        .some(id => id && document.getElementById(id)?.textContent.trim())
      const image = [...e.querySelectorAll('img[alt], svg title')]
        .some(i => (i.alt || i.textContent || '').trim())
      return !labelled && !image && !e.getAttribute('aria-label')?.trim() &&
        !e.textContent.trim() && !e.title
    })
    .map(e => describe(e) + ' in ' + describe(e.parentElement))`)

const TINY_TEXT = run(`
  return all('body *').filter(ownText)
    .filter(e => parseFloat(getComputedStyle(e).fontSize) < 12)
    .map(e => describe(e) + ' ' +
      parseFloat(getComputedStyle(e).fontSize).toFixed(1) + ' px')`)

// Form controls do not inherit the font: without font-family they fall back to
// the system one
const OTHER_FONT = run(`
  const site = getComputedStyle(document.documentElement).fontFamily
  return all('body *').filter(ownText)
    .filter(e => getComputedStyle(e).fontFamily !== site)
    // Titles and code have their own on purpose
    .filter(e => !e.closest(
      '.section-title, .block__title, .hero__title, .next__name, .intro h1, .cv, code'))
    .map(describe)`)

const BROKEN_IMAGES = run(`
  return all('img').filter(i => i.naturalWidth === 0)
    .map(i => i.currentSrc || i.src)`)

// Text over an image or a gradient cannot be computed: it is left out, and has
// to be looked at in the captures
const CONTRAST = run(`
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const context = canvas.getContext('2d', { willReadFrequently: true })
  const parse = color => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
    return [r, g, b, a / 255]
  }
  const over = (top, under) =>
    [0, 1, 2].map(i => top[i] * top[3] + under[i] * (1 - top[3])).concat(1)
  const luminance = color => {
    const [r, g, b] = color.map(v => v / 255)
      .map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const backdrop = e => {
    const layers = []
    for (let p = e; p; p = p.parentElement) {
      const style = getComputedStyle(p)
      if (p !== document.body && style.backgroundImage !== 'none') return null
      const color = parse(style.backgroundColor)
      if (color[3] > 0) layers.push(color)
      if (color[3] === 1) break
      if (p !== e && /fixed|absolute/.test(style.position)) return null
    }
    if (!layers.length || layers.at(-1)[3] < 1) return null
    return layers.reverse().reduce((under, top) => over(top, under))
  }
  const found = new Map()
  for (const e of all('body *').filter(ownText)) {
    if (e.closest('[aria-hidden="true"], :disabled')) continue
    if (/fixed|absolute/.test(getComputedStyle(e).position)) continue
    const under = backdrop(e)
    if (!under) continue
    const style = getComputedStyle(e)
    const [a, b] = [luminance(over(parse(style.color), under)), luminance(under)]
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
    const size = parseFloat(style.fontSize)
    const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700)
    if (ratio < (large ? 3 : 4.5))
      found.set(describe(e), describe(e) + ' ' + ratio.toFixed(2) + ':1')
  }
  return [...found.values()]`)

// The same finding usually repeats at several widths: keep one entry per item
// and remember where it was seen
const failures = []
const errors = new Map()
const warnings = new Map()
const report = (map, what, where, items) => {
  if (!map.has(what)) map.set(what, new Map())
  const found = map.get(what)
  for (const item of new Set(items))
    found.set(item, [...(found.get(item) ?? []), where])
}
const count = map =>
  [...map.values()].reduce((sum, found) => sum + found.size, 0)
const print = (mark, map) => {
  for (const [what, found] of map) {
    if (!found.size) continue
    console.log(`${mark} ${what} (${found.size})`)
    for (const [item, where] of [...found].slice(0, 12))
      console.log(
        `    ${item}  [${where.slice(0, 3).join(', ')}${where.length > 3 ? ', …' : ''}]`
      )
    if (found.size > 12) console.log(`    … ${found.size - 12} more`)
  }
}

let browser
try {
  browser = await launchChrome()
  const { evaluate, viewport, pageErrors } = browser
  // With the rooms of the Skills section open: on small screens, closed, what is
  // in them is only a glimpse (check:reveal opens and closes them)
  const open = async (...page) => {
    await browser.open(...page)
    await evaluate(`document.querySelector('[data-all]')?.click()`)
  }

  await viewport(1440, 900)
  const paths = ['/', '/en/']
  for (const home of [...paths]) {
    await open(`${BASE}${home}`, 'light')
    paths.push(
      await evaluate(
        `new URL(document.querySelector('.item__title a').href).pathname`
      )
    )
  }

  // reviewerPath in src/lib/site.js
  paths.push('/revisor-de-codigo-con-ia/', '/en/ai-code-reviewer/')

  for (const path of paths) {
    for (const theme of THEMES) {
      await viewport(1440, 900)
      await open(`${BASE}${path}`, theme)
      for (const width of [1440, 390]) {
        await viewport(width, 900, width <= MOBILE_MAX)
        await sleep(150)
        const where = `${path} ${theme} ${width}`
        report(errors, 'contrast under AA', where, await evaluate(CONTRAST))
      }
    }

    // Each style has its own controls, letters and images
    for (const look of ['dark', 'night']) {
      const here = `${path} ${look}`
      await viewport(1440, 900)
      await open(`${BASE}${path}`, look)
      for (const width of WIDTHS) {
        await viewport(width, 900, width <= MOBILE_MAX)
        await sleep(200)
        const where = `${path} ${look} ${width}`
        report(errors, 'cut off by the window', where, await evaluate(CUT_OFF))
        report(errors, 'out of reach below', where, await evaluate(CUT_BELOW))
        report(errors, 'a hole in the last row', where, await evaluate(HOLES))
        report(
          errors,
          'out of its card with a larger text',
          where,
          await evaluate(SPILLED)
        )
        if (width > MOBILE_MAX) continue
        report(errors, 'tap target under 24x24', where, await evaluate(TARGETS))
        report(warnings, 'text under 12 px', where, await evaluate(TINY_TEXT))
      }

      // Lazy images only load when they come near the window
      await evaluate(`(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) {
        scrollTo({ top: y, behavior: 'instant' })
        await new Promise(resolve => setTimeout(resolve, 60))
      }
      await Promise.race([
        Promise.all([...document.images].filter(i => !i.complete).map(i =>
          new Promise(resolve => { i.onload = i.onerror = resolve }))),
        new Promise(resolve => setTimeout(resolve, 5000))
      ])
    })()`)
      report(errors, 'image not loaded', here, await evaluate(BROKEN_IMAGES))
      report(errors, 'control without a name', here, await evaluate(NAMELESS))
      report(warnings, 'not in the site font', here, await evaluate(OTHER_FONT))
    }
    console.log(`checked ${path}`)
  }

  for (const { title } of projects) {
    const path = `/projects/${convertTitleToURL(title)}/`
    if (paths.includes(path)) continue
    for (const theme of THEMES) {
      await viewport(1440, 900)
      await open(`${BASE}${path}`, theme)
      const where = `${path} ${theme}`
      report(errors, 'contrast under AA', where, await evaluate(CONTRAST))
    }
    for (const look of ['dark', 'night']) {
      await viewport(320, 700, true)
      await open(`${BASE}${path}`, look)
      const where = `${path} ${look} 320`
      report(errors, 'cut off by the window', where, await evaluate(CUT_OFF))
      report(errors, 'tap target under 24x24', where, await evaluate(TARGETS))
    }
  }
  report(errors, 'uncaught error', 'any page', pageErrors)
} catch (error) {
  failures.push(String(error))
} finally {
  await browser?.close()
}

print('!', warnings)
print('✗', errors)
for (const failure of failures) console.error(`✗ ${failure}`)
const total = count(errors) + failures.length
console.log(
  `check-ui: ${total} errors, ${count(warnings)} warnings ` +
    `(${WIDTHS.join(', ')} px, ${THEMES.join(', ')})`
)
process.exit(total ? 1 : 0)
