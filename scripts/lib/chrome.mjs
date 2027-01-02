// Drives a real headless Chrome over the DevTools protocol with Node's
// built-in WebSocket: no Playwright, nothing to install. Shared by
// check-reveal, check-ui and capture.
//
// CHROME_PATH overrides the browser binary and CHROME_ARGS adds flags, separated
// by spaces (e.g. --no-sandbox where unprivileged user namespaces are blocked).
import { spawn } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const CHROME_CANDIDATES = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser'
]

// Same key as Layout.astro and theme-change.js
const THEME_KEY = 'darkMode-portafolio-andino'
const STYLE_KEY = 'estilo-portafolio-andino'

// Everything the site can look like: the classic style, in light and dark, and
// the pixel one with its three palettes (scripts/pixel/palettes.mjs)
export const LOOKS = {
  light: { theme: 'light', style: 'classic' },
  dark: { theme: 'dark', style: 'classic' },
  dawn: { theme: 'light', style: 'pixel' },
  night: { theme: 'dark', style: 'pixel' },
  blood: { theme: 'dark', style: 'pixel', moon: 'roja' }
}

// Generous on purpose: a cold start on a small, busy machine takes >10 s
const START_TIMEOUT_MS = 45_000

export const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

/** Exits with a clear message when the site to check is not being served. */
export async function requireServer(name, base) {
  try {
    await fetch(base)
  } catch {
    console.error(
      `${name}: ${base} is not up. Use npm run with:preview or npm run preview.`
    )
    process.exit(1)
  }
}

function findChrome() {
  // An explicit CHROME_PATH that does not exist is a mistake to report, not a
  // reason to silently use another browser
  if (process.env.CHROME_PATH) {
    if (existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH
    throw new Error(`CHROME_PATH does not exist: ${process.env.CHROME_PATH}`)
  }
  const path = CHROME_CANDIDATES.find(candidate => existsSync(candidate))
  if (!path) throw new Error('no Chrome found. Set CHROME_PATH.')
  return path
}

async function connect(profile, hasExited) {
  // With port 0 Chrome picks a free one and writes it here, so two runs never
  // talk to each other's browser
  const portFile = join(profile, 'DevToolsActivePort')
  const deadline = Date.now() + START_TIMEOUT_MS
  while (Date.now() < deadline) {
    if (hasExited()) throw new Error('Chrome exited while starting')
    try {
      const port = readFileSync(portFile, 'utf8').split('\n')[0]
      const targets = await (
        await fetch(`http://127.0.0.1:${port}/json/list`)
      ).json()
      const page = targets.find(target => target.type === 'page')
      if (page) {
        const ws = new WebSocket(page.webSocketDebuggerUrl)
        await new Promise((resolve, reject) => {
          ws.addEventListener('open', resolve, { once: true })
          ws.addEventListener('error', reject, { once: true })
        })
        return ws
      }
    } catch {
      // Not listening yet
    }
    await sleep(250)
  }
  throw new Error(`could not connect to Chrome in ${START_TIMEOUT_MS / 1000} s`)
}

/**
 * Launch Chrome with one page. Always `await close()` in a `finally`.
 * `pageErrors` collects the uncaught exceptions of every page visited.
 */
export async function launchChrome() {
  const profile = mkdtempSync(join(tmpdir(), 'portfolio-chrome-'))
  let exited = false
  let ws
  let chrome

  const close = async () => {
    ws?.close()
    if (chrome && !exited) {
      const gone = new Promise(resolve => chrome.once('exit', resolve))
      chrome.kill()
      await Promise.race([gone, sleep(3000)])
    }
    rmSync(profile, { recursive: true, force: true, maxRetries: 5 })
  }

  try {
    chrome = spawn(
      findChrome(),
      [
        '--headless=new',
        '--remote-debugging-port=0',
        `--user-data-dir=${profile}`,
        '--no-first-run',
        '--hide-scrollbars',
        ...(process.env.CHROME_ARGS || '').split(' ').filter(Boolean),
        'about:blank'
      ],
      { stdio: 'ignore' }
    )
    chrome.once('exit', () => (exited = true))
    chrome.once('error', () => (exited = true))
    ws = await connect(profile, () => exited)
  } catch (error) {
    await close()
    throw error
  }

  let lastId = 0
  const pending = new Map()
  const pageErrors = []
  const waiters = new Set()

  ws.addEventListener('message', event => {
    const message = JSON.parse(event.data)
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id)
      pending.delete(message.id)
      if (message.error) reject(new Error(message.error.message))
      else resolve(message.result)
    }
    if (message.method === 'Runtime.exceptionThrown') {
      const { exception, text } = message.params.exceptionDetails
      pageErrors.push(exception?.description?.split('\n')[0] || text)
    }
    for (const waiter of waiters)
      if (waiter.method === message.method) {
        waiters.delete(waiter)
        waiter.resolve()
      }
  })
  // A browser that dies mid-run must fail the script, not hang it
  ws.addEventListener('close', () => {
    for (const { reject } of pending.values())
      reject(new Error('Chrome closed the connection'))
    pending.clear()
  })

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++lastId
      pending.set(id, { resolve, reject })
      ws.send(JSON.stringify({ id, method, params }))
    })

  const once = (method, timeout = 15_000) =>
    Promise.race([
      new Promise(resolve => waiters.add({ method, resolve })),
      sleep(timeout)
    ])

  const evaluate = async expression => {
    const { result, exceptionDetails } = await send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true
    })
    if (exceptionDetails)
      throw new Error(
        exceptionDetails.exception?.description || exceptionDetails.text
      )
    return result.value
  }

  const viewport = (width, height, mobile = false, deviceScaleFactor = 1) =>
    send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor,
      mobile
    })

  let themeScript
  /**
   * Load a page in a theme, with reduced motion so every animation shows its
   * final state. The site stores the theme on the first visit and then ignores
   * prefers-color-scheme, so the stored choice is what has to be set.
   */
  // `look`: one of LOOKS. The moon is always set, or the results would change
  // with the time of the day
  const open = async (url, look) => {
    const { theme, style, moon = 'normal' } = LOOKS[look]
    if (themeScript)
      await send('Page.removeScriptToEvaluateOnNewDocument', themeScript)
    themeScript = await send('Page.addScriptToEvaluateOnNewDocument', {
      source: `try { localStorage.setItem('${THEME_KEY}', '${theme === 'dark'}'); localStorage.setItem('${STYLE_KEY}', '${style}'); sessionStorage.setItem('luna', '${moon}') } catch {}`
    })
    await send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }]
    })
    const loaded = once('Page.loadEventFired')
    await send('Page.navigate', { url })
    await loaded
    // Bento, skills and the gallery finish rendering after load
    await sleep(600)
    const shown = await evaluate(
      `document.documentElement.dataset.theme + ' ' + (document.documentElement.dataset.style ?? 'classic')`
    )
    if (shown !== `${theme} ${style}`)
      throw new Error(`${url}: asked for ${look}, the page shows ${shown}`)
  }

  await send('Page.enable')
  await send('Runtime.enable')
  return { send, evaluate, viewport, open, pageErrors, close }
}
