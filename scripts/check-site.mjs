// Checks the built HTML (dist/) without a browser. It guards what the build
// accepts and nobody sees: a broken reference, a page without its translation,
// structured data pointing nowhere, a route that search engines or AI
// assistants cannot reach.
//
// Usage: npm run build && npm run check:site
// Errors break something for a visitor, a crawler or an assistant: exit code 1.
// Warnings are worth a look but do not fail.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { gzipSync } from 'node:zlib'

const DIST = 'dist'
const SITE = 'https://portafolio-andino-rodrigo.vercel.app'
const LOCALES = ['es', 'en']
const HREFLANGS = [...LOCALES, 'x-default']
const LIMITS = {
  title: 65,
  description: [70, 160],
  htmlGzipKb: 50,
  // Everything the home downloads before any interaction, gzipped
  homeJsKb: 40,
  homeCssKb: 25,
  ogImageKb: 600
}

if (!existsSync(DIST)) {
  console.error('check-site: no dist/. Run npm run build first.')
  process.exit(1)
}

const errors = []
const warnings = []
const error = (where, message) => errors.push(`${where}: ${message}`)
const warn = (where, message) => warnings.push(`${where}: ${message}`)

const files = readdirSync(DIST, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => relative(DIST, join(entry.parentPath, entry.name)))
const read = file => readFileSync(join(DIST, file), 'utf8')
const kb = bytes => Math.round(bytes / 102.4) / 10
const gzipKb = file => kb(gzipSync(readFileSync(join(DIST, file))).length)

// ---------- Minimal HTML helpers ----------

const decode = text =>
  text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) =>
      String.fromCodePoint(parseInt(code, 16))
    )
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')

function attributes(tag) {
  const attrs = {}
  const inner = tag.replace(/^<[\w-]+/, '').replace(/\/?>$/, '')
  for (const [, name, double, single, bare] of inner.matchAll(
    /([^\s=/"'<>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g
  ))
    attrs[name.toLowerCase()] = decode(double ?? single ?? bare ?? '')
  return attrs
}

/** Attributes of every `<name …>` in the page. */
const tags = (html, name) =>
  [
    ...html.matchAll(
      new RegExp(`<${name}(?=[\\s/>])(?:"[^"]*"|'[^']*'|[^"'>])*>`, 'gi')
    )
  ].map(([tag]) => attributes(tag))

const srcsetUrls = srcset =>
  srcset
    .split(/,\s+/)
    .map(candidate => candidate.trim().split(/\s+/)[0])
    .filter(Boolean)

// ---------- URLs ----------

/** File in dist/ that answers a site path, or undefined. */
function resolveFile(path) {
  const clean = decodeURIComponent(path).replace(/^\//, '')
  return [clean, join(clean, 'index.html')].find(
    candidate =>
      existsSync(join(DIST, candidate)) &&
      statSync(join(DIST, candidate)).isFile()
  )
}

/** Site path of an own URL (absolute or relative), or null if external. */
function ownUrl(url, from = '/') {
  if (!url || /^(data|blob|mailto|tel|javascript):/i.test(url)) return null
  const parsed = new URL(url, `${SITE}${from}`)
  return parsed.origin === SITE ? parsed : null
}

const pagePath = file => `/${file.replace(/index\.html$/, '')}`

// ---------- Pages ----------

const pages = new Map()
for (const file of files) {
  if (!file.endsWith('.html')) continue
  // Ownership files for search consoles, not pages
  if (/^google[\da-f]+\.html$/.test(file)) continue
  const source = read(file)
  // Scripts and styles hold strings that look like markup
  const html = source
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, '$1</script>')
    .replace(/(<style\b[^>]*>)[\s\S]*?<\/style>/gi, '$1</style>')
  const links = tags(html, 'link')
  const metas = tags(html, 'meta')
  const meta = key =>
    metas.find(item => item.name === key || item.property === key)?.content
  const rel = value => links.filter(item => item.rel === value)
  // `id` also appears as part of other names (data-id), so read real tags only
  const ids = [
    ...html.matchAll(/<[a-z][\w-]*(?=\s)(?:"[^"]*"|'[^']*'|[^"'>])*>/gi)
  ]
    .map(([tag]) => attributes(tag).id)
    .filter(Boolean)

  pages.set(pagePath(file), { file, source, html, links, meta, rel, ids })
}

// The page for unknown addresses: outside of search, so without canonical,
// translation, JSON-LD or a place in the sitemap
const NOT_FOUND = '/404.html'
const notFound = pages.get(NOT_FOUND)
pages.delete(NOT_FOUND)

const titles = new Map()
const descriptions = new Map()

function checkReferences(path, { file, source, html, links, ids }) {
  const missing = new Set()
  const verify = url => {
    const own = ownUrl(url, path)
    if (own && !resolveFile(own.pathname)) missing.add(url)
  }
  for (const name of ['img', 'source', 'script', 'video'])
    for (const item of tags(html, name)) {
      if (item.src) verify(item.src)
      if (item.poster) verify(item.poster)
      if (item.srcset) srcsetUrls(item.srcset).forEach(verify)
    }
  for (const item of tags(html, 'astro-island')) {
    verify(item['component-url'])
    verify(item['renderer-url'])
  }
  for (const item of links) if (item.href) verify(item.href)
  for (const [, url] of source.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g))
    if (!url.startsWith('#') && !url.includes('${')) verify(url)

  for (const item of tags(html, 'a')) {
    const own = item.href && ownUrl(item.href, path)
    if (own) {
      verify(item.href)
      const target = pages.get(
        own.pathname.endsWith('/') ? own.pathname : `${own.pathname}/`
      )
      const id = decodeURIComponent(own.hash.slice(1))
      if (id && target && !target.ids.includes(id))
        error(file, `link to a missing anchor: ${item.href}`)
    }
    if (item.target === '_blank' && !/\bnoopener\b/.test(item.rel ?? ''))
      error(file, `target=_blank without rel=noopener: ${item.href}`)
  }
  for (const url of missing) error(file, `missing in the build: ${url}`)

  const repeated = ids.filter((id, index) => ids.indexOf(id) !== index)
  if (repeated.length)
    error(file, `repeated id: ${[...new Set(repeated)].join(', ')}`)
}

function checkMarkup(path, { file, source, html }) {
  const locale = path.startsWith('/en/') ? 'en' : 'es'
  const lang = tags(html, 'html')[0]?.lang
  if (lang !== locale) error(file, `<html lang='${lang}'>, expected ${locale}`)

  for (const item of tags(html, 'img')) {
    const name = item.src?.split('/').pop()
    if (item.alt === undefined) error(file, `<img> without alt: ${name}`)
    if (!item.width || !item.height)
      warn(file, `<img> without width/height (layout shift): ${name}`)
  }

  const levels = [...html.matchAll(/<h([1-6])\b/gi)].map(match =>
    Number(match[1])
  )
  const h1 = levels.filter(level => level === 1).length
  if (h1 !== 1) error(file, `${h1} <h1>, expected 1`)
  const jump = levels.findIndex(
    (level, index) => index > 0 && level > levels[index - 1] + 1
  )
  if (jump !== -1)
    warn(file, `heading jumps from h${levels[jump - 1]} to h${levels[jump]}`)

  const weight = kb(gzipSync(source).length)
  if (weight > LIMITS.htmlGzipKb) warn(file, `HTML weighs ${weight} KB gzipped`)
}

function checkHead(path, page) {
  const { file, html, meta, rel, links } = page
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '')
  const description = meta('description')

  if (!title) error(file, 'no <title>')
  else if (title.length > LIMITS.title)
    warn(file, `title is ${title.length} characters (max ${LIMITS.title})`)
  if (!description) error(file, 'no meta description')
  else {
    const [min, max] = LIMITS.description
    if (description.length < min || description.length > max)
      warn(file, `description is ${description.length} characters`)
  }
  for (const [seen, value, name] of [
    [titles, title, 'title'],
    [descriptions, description, 'description']
  ]) {
    if (value && seen.has(value))
      warn(file, `same ${name} as ${seen.get(value)}`)
    seen.set(value, file)
  }

  const url = `${SITE}${path}`
  const canonicals = rel('canonical')
  if (canonicals.length !== 1)
    error(file, `${canonicals.length} canonicals, expected 1`)
  else if (canonicals[0].href !== url)
    error(file, `canonical ${canonicals[0].href}, expected ${url}`)
  if (meta('og:url') !== url) error(file, `og:url is ${meta('og:url')}`)
  if (/noindex/.test(meta('robots') ?? '')) error(file, 'noindex')

  for (const key of ['og:title', 'og:description', 'og:image', 'twitter:card'])
    if (!meta(key)) error(file, `no ${key}`)
  const image = meta('og:image')
  const imageFile = image && resolveFile(ownUrl(image)?.pathname ?? '')
  if (image && !imageFile) error(file, `og:image not in the build: ${image}`)
  else if (imageFile) {
    const size = kb(statSync(join(DIST, imageFile)).size)
    if (size > LIMITS.ogImageKb)
      warn(file, `og:image weighs ${size} KB: some chats skip the preview`)
  }

  // Every page has its translation, and the translation points back
  const alternates = Object.fromEntries(
    links
      .filter(item => item.rel === 'alternate' && item.hreflang)
      .map(item => [item.hreflang, item.href])
  )
  for (const lang of HREFLANGS) {
    const target = alternates[lang] && ownUrl(alternates[lang])
    if (!target) error(file, `no hreflang ${lang}`)
    else {
      const twin = pages.get(target.pathname)
      const back = twin?.links.some(item => item.hreflang && item.href === url)
      if (!twin) error(file, `hreflang ${lang} to a missing page: ${target}`)
      else if (!back) error(file, `hreflang ${lang} is not reciprocal`)
    }
  }
  const locale = path.startsWith('/en/') ? 'en' : 'es'
  if (alternates[locale] !== url)
    error(file, `hreflang ${locale} is not the page itself`)

  const markdown = links.find(item => item.type === 'text/markdown')
  if (!markdown) error(file, 'no text/markdown alternate')
  else if (!resolveFile(ownUrl(markdown.href)?.pathname ?? ''))
    error(file, `Markdown version not in the build: ${markdown.href}`)
}

function checkStructuredData(path, { file, source }) {
  const blocks = [
    ...source.matchAll(
      /<script\b[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi
    )
  ]
  if (!blocks.length) error(file, 'no JSON-LD')
  for (const [, json] of blocks) {
    let data
    try {
      data = JSON.parse(json)
    } catch (cause) {
      error(file, `JSON-LD does not parse: ${cause.message}`)
      continue
    }
    const defined = new Set()
    const referenced = new Set()
    const visit = (node, trail) => {
      if (node === '' || node === null)
        error(file, `JSON-LD has an empty value at ${trail}`)
      if (typeof node === 'string' && /undefined|\[object/.test(node))
        error(file, `JSON-LD has a broken value at ${trail}: ${node}`)
      if (typeof node === 'string' && node.startsWith(`${SITE}/`)) {
        const own = new URL(node)
        if (!resolveFile(own.pathname))
          error(file, `JSON-LD points to a missing file at ${trail}: ${node}`)
      }
      if (Array.isArray(node))
        node.forEach((item, index) => visit(item, `${trail}[${index}]`))
      else if (node && typeof node === 'object') {
        const keys = Object.keys(node)
        if (node['@id'])
          (keys.length === 1 ? referenced : defined).add(node['@id'])
        for (const key of keys) visit(node[key], `${trail}.${key}`)
      }
    }
    visit(data, '$')
    for (const id of referenced)
      if (!defined.has(id))
        error(file, `JSON-LD points to an undefined @id: ${id}`)
  }
}

for (const [path, page] of pages) {
  checkReferences(path, page)
  checkMarkup(path, page)
  checkHead(path, page)
  checkStructuredData(path, page)
}

if (!notFound) error('404.html', 'missing: Vercel would show its own page')
else {
  checkReferences(NOT_FOUND, notFound)
  checkMarkup(NOT_FOUND, notFound)
  if (!/noindex/.test(notFound.meta('robots') ?? ''))
    error('404.html', 'has to be noindex')
}

// Every project is one link away from the home, without running JS
for (const path of pages.keys()) {
  const home = path.startsWith('/en/') ? '/en/' : '/'
  if (path === home) continue
  const linked = tags(pages.get(home)?.html ?? '', 'a').some(
    item => item.href === path
  )
  if (!linked) error(home, `does not link ${path}`)
}

// ---------- Stylesheets ----------

// lightningcss merges `animation` + `animation-timeline` into a shorthand that
// browsers drop: it works in dev and dies in production (see AGENTS.md)
const styles = [
  ...files
    .filter(file => file.endsWith('.css'))
    .map(file => [file, read(file)]),
  ...[...pages.values()].map(page => [page.file, page.source])
]
for (const [file, css] of styles)
  for (const [rule] of css.matchAll(
    /(?<![\w-])animation:[^;}"]*(?:scroll|view)\([^)]*\)[^;}"]*/g
  ))
    error(file, `scroll animation merged into an invalid shorthand: ${rule}`)

// What the compositor moves without the main thread. Anything else (`top`,
// `color`, `background-position`…) lays out or repaints the page on every
// frame, and that is felt as lag. The exceptions are short, run once and have a
// layer of their own
const CHEAP = /^(?:opacity|transform|translate|scale|rotate|filter)$/
const CLIPPED = ['appearance-open', 'reveal-title', 'way-appear']
for (const [file, css] of styles) {
  // Each rule inside of a @keyframes is one level deep
  for (const [, name, body] of css.matchAll(
    /@keyframes\s+([\w-]+)\s*\{((?:[^{}]*\{[^{}]*\})*)\s*\}/g
  )) {
    const costly = new Set(
      [...body.matchAll(/[{;]\s*([\w-]+)\s*:/g)]
        .map(([, property]) => property)
        .filter(
          property =>
            !CHEAP.test(property) &&
            !/^(?:--|animation-timing-function$)/.test(property) &&
            !(property === 'clip-path' && CLIPPED.includes(name))
        )
    )
    if (costly.size)
      error(file, `@keyframes ${name} repaints: ${[...costly].join(', ')}`)
  }
  if (/backdrop-filter:\s*blur/.test(css))
    error(file, 'backdrop-filter: blur() is redone on every frame of scroll')
}

// ---------- Crawlers and AI assistants ----------

const ownLinks = text =>
  [...text.matchAll(new RegExp(`${SITE}[^\\s)<>"'\`]*`, 'g'))].map(([url]) =>
    url.replace(/[.,;:]+$/, '')
  )

for (const file of ['robots.txt', 'llms.txt', 'llms-full.txt'])
  if (!existsSync(join(DIST, file))) error(file, 'missing')

const robots = existsSync(join(DIST, 'robots.txt')) ? read('robots.txt') : ''
if (!/^Sitemap: https:\/\/\S+$/m.test(robots))
  error('robots.txt', 'no Sitemap line')
if (/^Disallow:\s*\/\s*$/m.test(robots)) error('robots.txt', 'blocks the site')

const textFiles = files.filter(file => /\.(md|txt)$/.test(file))
for (const file of textFiles) {
  const text = read(file)
  if (!text.trim()) error(file, 'empty')
  if (/\bundefined\b|\[object Object\]/.test(text))
    error(file, 'has an undefined value')
  for (const url of new Set(ownLinks(text)))
    if (!resolveFile(new URL(url).pathname)) error(file, `broken link: ${url}`)
}
// Every page has to be reachable from the index an assistant reads first
if (existsSync(join(DIST, 'llms.txt'))) {
  const listed = new Set(ownLinks(read('llms.txt')))
  for (const path of pages.keys())
    if (!listed.has(`${SITE}${path}`))
      error('llms.txt', `does not list ${path}`)
}

const sitemaps = files.filter(file => /^sitemap-\d+\.xml$/.test(file))
const inSitemap = new Set(
  sitemaps.flatMap(file =>
    [...read(file).matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) =>
      decode(url)
    )
  )
)
if (!inSitemap.size) error('sitemap', 'empty or missing')
for (const url of inSitemap)
  if (!pages.has(new URL(url).pathname))
    error('sitemap', `lists a missing page: ${url}`)
for (const path of pages.keys())
  if (!inSitemap.has(`${SITE}${path}`))
    error('sitemap', `does not list ${path}`)

// ---------- Weight of the home ----------

/** Files a page's scripts pull in statically, following their imports. */
function scriptGraph(html) {
  const queue = [
    ...tags(html, 'script').map(item => item.src),
    ...tags(html, 'link')
      .filter(item => item.rel === 'modulepreload')
      .map(item => item.href),
    ...tags(html, 'astro-island').flatMap(item => [
      item['component-url'],
      item['renderer-url']
    ])
  ]
    .map(url => ownUrl(url)?.pathname.slice(1))
    .filter(Boolean)
  const seen = new Set()
  while (queue.length) {
    const file = queue.pop()
    if (seen.has(file) || !existsSync(join(DIST, file))) continue
    seen.add(file)
    for (const [, target] of read(file).matchAll(
      /(?:\bfrom|\bimport)\s*["'](\.{1,2}\/[^"']+\.js)["']/g
    ))
      queue.push(join(file, '..', target))
  }
  return [...seen]
}

// Never an emoji, nor a symbol that a phone may turn into one (an arrow): it is
// drawn, with the icon of each style. ©, ® and ™ stay as text
const EMOJI =
  /(?![©®™])(?:\p{Extended_Pictographic}|[\u2190-\u21ff\u2300-\u27bf\u2b00-\u2bff]|\ufe0f)/gu
for (const file of files.filter(file => /\.(html|css|js|md|txt)$/.test(file))) {
  const found = new Set(read(file).match(EMOJI))
  if (found.size)
    error(file, `emoji or symbol, draw it instead: ${[...found].join(' ')}`)
}

const home = pages.get('/')
if (home) {
  const total = list =>
    Math.round(list.reduce((sum, file) => sum + gzipKb(file), 0) * 10) / 10
  const js = total(scriptGraph(home.html))
  const css = total(
    home
      .rel('stylesheet')
      .map(item => ownUrl(item.href)?.pathname.slice(1))
      .filter(Boolean)
  )
  console.log(
    `home (gzip): HTML ${gzipKb(home.file)} KB · JS ${js} KB · CSS ${css} KB`
  )
  if (js > LIMITS.homeJsKb) warn('/', `JS over ${LIMITS.homeJsKb} KB: ${js}`)
  if (css > LIMITS.homeCssKb)
    warn('/', `CSS over ${LIMITS.homeCssKb} KB: ${css}`)
} else error('/', 'no home page')

for (const message of warnings) console.warn(`! ${message}`)
for (const message of errors) console.error(`✗ ${message}`)
console.log(
  `check-site: ${pages.size} pages, ${textFiles.length} text files, ` +
    `${errors.length} errors, ${warnings.length} warnings`
)
process.exit(errors.length ? 1 : 0)
