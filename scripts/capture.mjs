// Takes real screenshots of the site so a design review looks at pixels, not at
// CSS: every section, in every look (LOOKS in lib/chrome.mjs) and both languages, on desktop and mobile.
//
// Usage: npm run build, then
//   npm run with:preview -- "npm run capture"
// or against a server of yours: npm run capture -- --base=http://localhost:4321
// Options, to take only what the review needs:
//   --lang=es --theme=dark --device=mobile --only=projects
//   --path=/projects/<slug>/   another page   --out=/tmp/shots   another folder
// --only matches the section id ("top" is the first screen, "page" is the whole
// page). Images go to .captures/ (ignored by git), names say what they show.
// CHROME_PATH and CHROME_ARGS: see scripts/lib/chrome.mjs.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { LOOKS, launchChrome, requireServer, sleep } from './lib/chrome.mjs'

const DEVICES = {
  desktop: { width: 1440, height: 900, mobile: false },
  mobile: { width: 390, height: 844, mobile: true }
}
const HOMES = { es: '/', en: '/en/' }
const THEMES = Object.keys(LOOKS)

const { values: options } = parseArgs({
  options: {
    base: {
      type: 'string',
      default: process.env.CHECK_BASE || 'http://localhost:4321'
    },
    out: { type: 'string', default: '.captures' },
    path: { type: 'string' },
    lang: { type: 'string' },
    theme: { type: 'string' },
    device: { type: 'string' },
    only: { type: 'string' }
  }
})

function pick(name, all) {
  const value = options[name]
  if (!value) return all
  if (!all.includes(value)) {
    console.error(`capture: --${name} must be one of ${all.join(', ')}`)
    process.exit(1)
  }
  return [value]
}

const base = options.base.replace(/\/$/, '')
const out = resolve(options.out)
const themes = pick('theme', THEMES)
const devices = pick('device', Object.keys(DEVICES))
const paths = options.path
  ? [options.path]
  : pick('lang', Object.keys(HOMES)).map(lang => HOMES[lang])

await requireServer('capture', base)
mkdirSync(out, { recursive: true })

const slug = path => path.replace(/^\/|\/$/g, '').replace(/\W+/g, '-') || 'home'

let browser
let taken = 0
try {
  browser = await launchChrome()
  const { send, evaluate, viewport, open } = browser

  const shoot = async name => {
    const { data } = await send('Page.captureScreenshot', { format: 'png' })
    writeFileSync(join(out, `${name}.png`), Buffer.from(data, 'base64'))
    console.log(`  ${name}.png`)
    taken++
  }

  for (const path of paths)
    for (const device of devices)
      for (const theme of themes) {
        const { width, height, mobile } = DEVICES[device]
        await viewport(width, height, mobile)
        await open(`${base}${path}`, theme)

        // Grow the window to fit the element instead of using a clip outside
        // of it: Chrome lays the page out again for those and the clip misses
        const shootElement = async (name, selector) => {
          const target = `document.querySelector(${JSON.stringify(selector)})`
          const tall = await evaluate(
            `Math.ceil(${target}.getBoundingClientRect().height)`
          )
          await viewport(width, tall + 32, mobile)
          await evaluate(`(async () => {
            await new Promise(done => setTimeout(done, 150))
            const { top } = ${target}.getBoundingClientRect()
            scrollTo({ top: top + scrollY - 16, behavior: 'instant' })
            await new Promise(done => setTimeout(done, 150))
          })()`)
          await shoot(name)
          await viewport(width, height, mobile)
        }

        const prefix = `${slug(path)}-${device}-${theme}`
        const wanted = name => !options.only || options.only === name
        // The browser restores the scroll of the previous theme
        await evaluate(`scrollTo({ top: 0, behavior: 'instant' })`)
        await sleep(150)
        if (wanted('top')) await shoot(`${prefix}-top`)

        // Load the lazy images, then wait for the layout to settle
        const names = await evaluate(`(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) {
            scrollTo({ top: y, behavior: 'instant' })
            await new Promise(done => setTimeout(done, 80))
          }
          scrollTo({ top: 0, behavior: 'instant' })
          // The bottom nav is fixed: it would sit on top of a section
          document.getElementById('nav')?.style.setProperty('display', 'none')
          await new Promise(done => setTimeout(done, 200))
          return [...document.querySelectorAll('main > section[id], body > footer')]
            .filter(e => e.offsetHeight > 0)
            .map(e => e.id || 'footer')
        })()`)
        for (const name of names) {
          if (!wanted(name)) continue
          await shootElement(
            `${prefix}-${name}`,
            name === 'footer' ? 'body > footer' : `#${name}`
          )
        }
        // Pages without sections are only readable whole. A project page fits
        // the window (its panel scrolls inside), so "top" already shows it
        const tall = await evaluate(
          `document.documentElement.scrollHeight > ${height} + 50`
        )
        if (options.only === 'page' || (!options.only && !names.length && tall))
          await shootElement(`${prefix}-page`, 'body')
      }
} catch (error) {
  console.error(`capture: ${error.message}`)
  process.exitCode = 1
} finally {
  await browser?.close()
}

if (!taken && !process.exitCode) {
  console.error(`capture: nothing matches --only=${options.only}`)
  process.exitCode = 1
}
console.log(`capture: ${taken} images in ${out}`)
