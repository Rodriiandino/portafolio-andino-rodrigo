// The logo of each technology in the classic style: a tile like the ones of the
// apps of a phone, with the color and the mark of the brand. `npm run pixel`
// draws them all in one image (src/assets/logos*.webp), in the order of
// `relics` (scripts/pixel/logos.mjs): a technology has the same `--n` in both
// styles.
//
// marks.json has the marks: a path of 24x24 (Simple Icons, CC0), or the drawing
// of the brand when it takes several colors (svgl). What has no mark of its own,
// or none that is free to use, has a line drawing in `lines`.
import { readFileSync } from 'node:fs'
import { skillsData } from '../../src/data/skills.js'

const marks = JSON.parse(readFileSync(new URL('marks.json', import.meta.url)))
const all = Object.values(skillsData).flat()
const own = name =>
  all.find(skill => skill.name === name).icon.match(/ d="([^"]+)"/)[1]

const WHITE = '#ffffff'
const INK = '#14161c'

// Its color, two of them from top to bottom, and the one of the mark
const COLORS = {
  TypeScript: ['#3178c6'],
  JavaScript: ['#f7df1e', INK],
  React: ['#20232a', '#61dafb'],
  'Next.js': [INK],
  Java: [WHITE],
  'Spring Boot': ['#6db33f'],
  Convex: [WHITE],
  HTML: ['#e34f26'],
  CSS: ['#663399'],
  Astro: [['#3a1d6e', '#17191e']],
  'Tailwind CSS': ['#0b1c33', '#38bdf8'],
  PostgreSQL: ['#336791'],
  MySQL: ['#00758f'],
  SQLite: ['#0f80cc'],
  Docker: ['#2496ed'],
  Cloudflare: ['#f38020'],
  'Cloudflare R2': [WHITE, '#f38020'],
  'Vercel AI SDK': [INK],
  Zustand: ['#6b4a33'],
  WhatsApp: ['#25d366'],
  Instagram: [['#7b3ff2', '#e1306c', '#fcaf45']],
  'Meta API': ['#0467df'],
  'Tienda Nube': ['#0059d5'],
  Shopify: ['#5e8e3e'],
  WooCommerce: ['#873eff'],
  VTEX: ['#f71963'],
  Webhooks: ['#c73a63'],
  Clerk: ['#6c47ff'],
  MotherDuck: ['#ffde3b', INK],
  Vercel: [INK],
  npm: ['#cb3837'],
  Messenger: [['#a033ff', '#0084ff']],
  TikTok: [INK],
  'Mercado Libre': ['#ffe600'],
  Magento: ['#f26322'],
  Anthropic: ['#f0eee6', '#191919'],
  'OAuth 2.0': ['#3b4252'],
  ClickHouse: ['#faff69', '#161616'],
  OpenAI: [WHITE, INK],
  Gemini: [WHITE, ['#4285f4', '#9b72cb', '#d96570']],
  Gemma: [['#4285f4', '#1a56c4']],
  'Claude Code': ['#d97757'],
  Codex: [WHITE],
  'AGENTS.md': ['#475569'],
  'Agent Skills': ['#a85a12'],
  Subagents: ['#2563eb'],
  Hooks: ['#0f766e'],
  Ably: ['#ff5416'],
  Typesense: [WHITE],
  Runpod: ['#673ab7'],
  'Vast.ai': ['#1d3fbb'],
  Prometheus: ['#e6522c'],
  Grafana: ['#f46800'],
  Bun: ['#fbf0df', INK],
  Playwright: ['#2b8a34'],
  Vitest: ['#3b5c12', '#fcc72b'],
  'Vector Search': ['#4f46e5'],
  'Spring AI': ['#4d8a28'],
  'TanStack Query': ['#ff4154'],
  'TanStack Router': ['#0d8a68'],
  'Three.js': [INK],
  JWT: [INK],
  'Payload CMS': [INK],
  Tauri: ['#24303f', '#ffc131'],
  Flyway: ['#cc0200'],
  Swagger: ['#85ea2d', '#173647'],
  Sharp: ['#99cc00', '#1c2b00'],
  'REST API': ['#0369a1'],
  Redis: ['#ff4438'],
  Git: ['#f05032'],
  GitHub: ['#181717'],
  VSCode: ['#007acc'],
  'IntelliJ IDEA': [['#fe2857', '#7b2ff7']],
  'Android Studio': ['#3ddc84', '#073042'],
  Figma: ['#1e1e1e'],
  'Vercel AI Gateway': [INK],
  Pentest: ['#b3261e'],
  SQL: ['#155e85'],
  WebSockets: ['#5b3fd6'],
  Rust: ['#a5401f'],
  'Spring Security': ['#5a9a32'],
  'Caffeine Cache': ['#7c4a30'],
  RAG: ['#7c3aed'],
  'AI Agents': ['#0f7f62'],
  MCP: [INK]
}

// Drawn with a line, in the same 24x24
const LINES = {
  'Cloudflare R2':
    'M5 7c0 1.400 3.100 2.500 7 2.500s7-1.100 7-2.500-3.100-2.500-7-2.500S5 5.600 5 7l1.500 11c.2 1.200 2.500 2 5.500 2s5.300-.8 5.500-2L19 7',
  Zustand:
    'M7.500 6.500a2.500 2.500 0 1 0-3 3.800M16.500 6.500a2.500 2.500 0 1 1 3 3.800M12 5a8 7.500 0 1 0 0 15 8 7.500 0 0 0 0-15M9 11v.5M15 11v.5M10 15.500c1.200 1 2.800 1 4 0',
  'OAuth 2.0':
    'M14.500 3a6.500 6.500 0 1 1-2.200 12.600L10 18H7.500v2.500H3V17l6-6a6.500 6.500 0 0 1 5.500-8M16.500 7.500h.01',
  Gemma:
    'M7 4h10l4.500 5.500L12 20.500 2.500 9.500zM2.500 9.500h19M12 20.500l-4-11L12 4l4 5.500z',
  Subagents:
    'M9 3.500h6v5H9zM3 15.500h6v5H3zM15 15.500h6v5h-6zM12 8.500V12M6 15.500V12h12v3.500',
  Hooks:
    'M15 6v8.500a4.500 4.500 0 1 1-9 0V12l3 2.800M15 6a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3',
  Ably: 'M3 19 12 4l9 15M7 19l5-4.500 5 4.500',
  Runpod: 'M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9',
  'Vast.ai':
    'M7 7h10v10H7zM10.500 10.500h3v3h-3zM9.500 7V4M14.500 7V4M9.500 20v-3M14.500 20v-3M7 9.500H4M7 14.500H4M20 9.500h-3M20 14.500h-3',
  'TanStack Router':
    'M6 21a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5M18 8a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5M8.500 18.500H16a3.250 3.250 0 0 0 0-6.500H8a3.250 3.250 0 0 1 0-6.500h7.500',
  'REST API':
    'M8 4.500c-2.500 0-2.500 1.500-2.500 3.500S5.500 12 3 12c2.500 0 2.500 2 2.500 4S5.500 19.500 8 19.500M16 4.500c2.500 0 2.500 1.500 2.500 3.500s0 4 2.500 4c-2.500 0-2.500 2-2.500 4s0 3.500-2.500 3.500M9.500 12h.01M12 12h.01M14.500 12h.01',
  'Vercel AI Gateway': 'M12 4l5 8.500H7zM12 12.500V16M5 20v-4h14v4M12 16v4',
  Pentest:
    'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 2v5M12 17v5M2 12h5M17 12h5M12 12h.01',
  SQL: 'M4 6c0 1.660 3.580 3 8 3s8-1.340 8-3-3.580-3-8-3-8 1.340-8 3v12c0 1.660 3.580 3 8 3s8-1.340 8-3V6M4 12c0 1.660 3.580 3 8 3s8-1.340 8-3',
  'Caffeine Cache':
    'M4 10h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM16 11.500h1.500a2.500 2.500 0 0 1 0 5H16M8 3.500c-1 1.200 1 1.800 0 3.200M12 3.500c-1 1.200 1 1.800 0 3.200'
}
for (const name of [
  'RAG',
  'AI Agents',
  'Vercel AI SDK',
  'Vector Search',
  'AGENTS.md',
  'Agent Skills',
  'WebSockets',
  'Webhooks',
  'MotherDuck',
  'Tienda Nube'
])
  LINES[name] = own(name)

const channel = (hex, i) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16)
const mix = (a, b, t) =>
  `#${[0, 1, 2]
    .map(i =>
      Math.round(channel(a, i) * (1 - t) + channel(b, i) * t)
        .toString(16)
        .padStart(2, '0')
    )
    .join('')}`

// How much of the tile its mark takes, when it is not 0.6
const SCALE = {
  TypeScript: 0.88,
  JavaScript: 0.88,
  CSS: 0.88,
  npm: 0.88,
  Java: 0.72,
  Vercel: 0.52,
  'Mercado Libre': 0.8,
  'IntelliJ IDEA': 0.5
}
// These are already a tile, with the letters cut out
const SQUARES = ['TypeScript', 'JavaScript', 'CSS', 'npm']
// A wordmark says nothing this small: only its symbol
const CROP = { WooCommerce: '-.2 9.1 8.4 5.8', MySQL: '12.6 2.6 11.4 9.4' }

/** The tile of a technology, as the content of an SVG of 48x48. */
function tile(name, n) {
  const [base, ink = WHITE] = COLORS[name]
  const square = SQUARES.includes(name)
  const stops = Array.isArray(base)
    ? base
    : square
      ? [base, base]
      : base === WHITE
        ? [WHITE, '#eef2f6']
        : [mix(base, WHITE, 0.14), mix(base, '#000000', 0.06)]
  const ramp = (id, colors) =>
    `<linearGradient id="${id}${n}" x1="0" y1="0" x2="${id === 'i' ? 1 : 0.25}" y2="1">${colors
      .map(
        (color, i) =>
          `<stop offset="${+(i / (colors.length - 1)).toFixed(2)}" stop-color="${color}"/>`
      )
      .join('')}</linearGradient>`
  const paint = Array.isArray(ink) ? `url(#i${n})` : ink
  const mark = marks[name]
  const k = (SCALE[name] ?? 0.6) * 2
  const at = 24 - 12 * k
  const inside =
    typeof mark === 'string' &&
    (square ? `<path fill="${ink}" d="M2 2h20v20H2z"/>` : '') +
      `<path fill="${square ? base : paint}" d="${mark}"/>`
  const box = mark?.box ?? CROP[name]
  const drawing = box
    ? `<svg x="${at}" y="${at}" width="${24 * k}" height="${24 * k}" viewBox="${box}">${mark.body ?? inside}</svg>`
    : `<g transform="translate(${at} ${at}) scale(${k})">${
        inside ||
        `<path fill="none" stroke="${paint}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="${LINES[name]}"/>`
      }</g>`
  return `<defs>${ramp('b', stops)}${Array.isArray(ink) ? ramp('i', ink) : ''}</defs><rect width="48" height="48" fill="url(#b${n})"/>${drawing}`
}

/** Whether a technology has its tile. */
export const hasTile = name =>
  Boolean(COLORS[name] && (marks[name] ?? LINES[name]))

/** All of them in a row, each `side` wide. */
export const tiles = (names, side) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${names.length * side}" height="${side}" viewBox="0 0 ${names.length * 48} 48">${names
    .map(
      (name, n) =>
        COLORS[name] &&
        `<svg x="${n * 48}" width="48" height="48" viewBox="0 0 48 48">${tile(name, n)}</svg>`
    )
    .filter(Boolean)
    .join('')}</svg>`
