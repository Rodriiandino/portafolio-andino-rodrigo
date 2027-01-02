// Draws the pixel art of the site: landscapes, relics and icons, from code, and
// the two portraits, from the photos of src/assets/main.
//
// Usage: npm run pixel            everything
//        npm run pixel -- vivero  only the cover of that project
//
// Writes src/assets/pixel/*, which are versioned: run it only after
// touching something in scripts/pixel/. The result is always the same for the
// same code, so git shows exactly what changed.
import { tiles } from './logos/tiles.mjs'
import { BIG, GLYPHS, relicNames, relics } from './pixel/logos.mjs'
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { bento, bentoClassic } from './pixel/bento.mjs'
import { shoreClassic } from './pixel/shore.mjs'
import { Canvas, clamp } from './pixel/canvas.mjs'
import { palettes } from './pixel/palettes.mjs'
import { portrait } from './pixel/portrait.mjs'
import {
  backdrop,
  camp,
  dissolve,
  flames,
  horizon,
  land,
  orbit
} from './pixel/scenes.mjs'
import { ICONS, K } from './pixel/sprites.mjs'
import { walker, way } from './pixel/way.mjs'
import {
  bricks,
  courier,
  courierClassic,
  halo,
  stage,
  stageClassic
} from './pixel/stage.mjs'
import { port } from './pixel/port.mjs'
import { study } from './pixel/study.mjs'
import { studyClassic } from './pixel/study-classic.mjs'
import { tower, towerClassic } from './pixel/tower.mjs'
import { walkerClassic, wayClassic } from './pixel/way-classic.mjs'
import { wayTall } from './pixel/way-tall.mjs'
import { wayTallClassic } from './pixel/way-tall-classic.mjs'

const OUT = fileURLToPath(new URL('../src/assets/pixel/', import.meta.url))
const COVERS = new URL('./pixel/covers/', import.meta.url)
const SIDE = 18

// `scale`: how many real pixels each drawn one takes in the file
async function write(name, { data, width, height }, scale = 1) {
  const { size } = await sharp(data, { raw: { width, height, channels: 4 } })
    .resize(width * scale, height * scale, { kernel: 'nearest' })
    .webp({ lossless: true, effort: 6 })
    .toFile(`${OUT}${name}.webp`)
  console.log(
    `  ${name}.webp ${width}x${height} ${(size / 1024).toFixed(1)} KB`
  )
}

// The place of each project. Enlarged, so a card of any size shows even pixels
async function covers(names) {
  mkdirSync(`${OUT}covers`, { recursive: true })
  for (const name of names) {
    const { default: draw } = await import(new URL(`${name}.mjs`, COVERS))
    const p = new Canvas(240, 240)
    draw(p)
    await write(`covers/${name}`, p, 4)
  }
}

const only = process.argv.slice(2)
if (only.length) {
  await covers(only)
  process.exit()
}

// One row of 16x16 sprites, each with the dark outline that makes it readable
// on any background
function sheet(sprites) {
  const list = Object.values(sprites)
  const p = new Canvas(SIDE * list.length, SIDE)
  list.forEach((rows, n) => {
    const filled = (x, y) => rows[y]?.[x] !== undefined && rows[y][x] !== '.'
    for (let y = -1; y <= 16; y++)
      for (let x = -1; x <= 16; x++)
        if (
          filled(x + 1, y) ||
          filled(x - 1, y) ||
          filled(x, y + 1) ||
          filled(x, y - 1)
        )
          p.set(n * SIDE + x + 1, y + 1, K.k)
    p.sprite(rows, n * SIDE + 1, 1, K)
  })
  return p
}

// A drawing of one color, as a mask for the places where PixelIcon.astro cannot
// be used (projects-gallery-card.css)
const glyph = rows => {
  const runs = rows.flatMap((row, y) =>
    [...row.matchAll(/x+/g)].map(
      ({ 0: { length }, index }) => `M${index} ${y}h${length}v1h-${length}z`
    )
  )
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges"><path d="${runs.join('')}"/></svg>\n`
}

const photo = name =>
  fileURLToPath(new URL(`../src/assets/main/${name}.webp`, import.meta.url))

// A little more contrast and color than the photo. The darkest tones lose
// theirs: on so few pixels, brown specks on a black shirt look like dirt
const vivid = ([L, a, b]) => {
  const light = clamp((L ** 0.92 - 0.5) * 1.15 + 0.52)
  const color = 1.2 * clamp((light - 0.12) / 0.25)
  return [light, a * color, b * color - 0.02 * (1 - clamp(light / 0.4))]
}

// A strip of dots to use as a mask, to repeat along the edge. Solid on `side`,
// each dot is smaller than the one before
function halftone(side) {
  const [length, step] = [240, 8]
  const dots = []
  for (let i = 0; i < length / step; i++) {
    const r = (8.4 * (1 - i / (length / step)) ** 0.8).toFixed(1)
    for (const across of i % 2 ? [step] : [0, step * 2]) {
      const along = side === 'left' ? i * step : length - i * step
      const [x, y] = side === 'bottom' ? [across, along] : [along, across]
      dots.push(`<circle cx="${x}" cy="${y}" r="${r}"/>`)
    }
  }
  const [w, h] = side === 'bottom' ? [step * 2, length] : [length, step * 2]
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${dots.join('')}</svg>\n`
}

const images = {
  portrait: await portrait(photo('bento-img'), {
    width: 104,
    height: 114,
    crop: { left: 78, top: 24, width: 600, height: 660 },
    face: { x: 0.49, y: 0.42, rx: 0.26, ry: 0.34, colors: 18 },
    colors: 7,
    tone: vivid,
    sharp: 0.8,
    dither: 0.2,
    outline: '#0b0a14'
  }),
  'portrait-contact': await portrait(photo('contact-img'), {
    width: 104,
    height: 124,
    crop: { left: 60, top: 0, width: 620, height: 739 },
    face: { x: 0.48, y: 0.36, rx: 0.27, ry: 0.32, colors: 14 },
    colors: 11,
    tone: vivid,
    sharp: 1
  }),
  dissolve: dissolve({ width: 8, height: 40 }),
  'dissolve-left': dissolve({ width: 40, height: 8, side: 'left' }),
  'dissolve-right': dissolve({ width: 40, height: 8, side: 'right' }),
  relics: sheet(relics),
  courier: courier(),
  halo: halo(),
  icons: sheet(ICONS),
  // In the order of the verbs (src/i18n/phrase.js)
  verbs: sheet(
    ['forge', 'book', 'meat', 'moon', 'sword'].map(name => GLYPHS[name])
  ),
  flames: flames({ width: 15, height: 22, frames: 10 })
}
for (const [name, palette] of Object.entries(palettes)) {
  images[`horizon-${name}`] = horizon(palette, { width: 640, height: 300 })
  images[`horizon-${name}-s`] = horizon(palette, {
    width: 200,
    height: 150,
    small: true
  })
  images[`camp-${name}`] = camp(palette, { width: 640, height: 104 })
  images[`camp-${name}-s`] = camp(palette, {
    width: 300,
    height: 74,
    small: true
  })
  images[`land-${name}`] = land(palette, { width: 640, height: 74 })
  images[`land-${name}-s`] = land(palette, {
    width: 200,
    height: 56,
    small: true
  })
  images[`backdrop-${name}`] = backdrop(palette, { width: 104, height: 114 })
  images[`way-${name}`] = way(palette, name)
  images[`way-${name}-tall`] = wayTall(palette, name)
  images[`study-${name}`] = study(palette, name)
  images[`tower-${name}`] = tower(name)
  images[`stage-${name}`] = stage(name)
  images[`bento-${name}`] = bento(name)
  images[`bricks-${name}`] = bricks(name)
  images[`walker-${name}`] = walker(palette, name)
  images[`port-${name}`] = port(palette, name)
  images[`orbit-${name}`] = orbit(palette, { width: 160, height: 72 })
  images[`orbit-${name}-secret`] = orbit(palette, {
    width: 160,
    height: 72,
    secret: true
  })
}

// Shown at any size, not at a whole multiple of their own like the rest: with
// every pixel already enlarged, the browser can shrink them and they stay even
const ENLARGED = {
  portrait: 7,
  'portrait-contact': 7,
  dissolve: 4,
  'dissolve-left': 4,
  'dissolve-right': 4
}

rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })
for (const name of ['arrow', 'code'])
  writeFileSync(`${OUT}glyph-${name}.svg`, glyph(GLYPHS[name]))
for (const [name, image] of Object.entries(images))
  await write(name, image, ENLARGED[name])
// What the classic style has instead: the same worlds, as flat drawings, and
// the print dots that join a cover to the page, as `dissolve` does with pixels
const asset = (name, svg) =>
  writeFileSync(
    fileURLToPath(new URL(`../src/assets/${name}.svg`, import.meta.url)),
    svg
  )
for (const theme of ['light', 'dark']) {
  asset(`way-${theme}`, wayClassic(theme))
  asset(`way-${theme}-tall`, wayTallClassic(theme))
  asset(`study-${theme}`, studyClassic(theme))
  asset(`tower-${theme}`, towerClassic(theme))
  asset(`stage-${theme}`, stageClassic(theme))
  asset(`bento-${theme}`, bentoClassic(theme))
  asset(`shore-${theme}`, shoreClassic(theme))
}
asset('courier', courierClassic())
asset('walker', walkerClassic())
// The logos, as an image and not as an SVG: they are shown some eighty times
for (const [name, names, side] of [
  ['logos', relicNames.slice(0, BIG), 180],
  ['logos-small', relicNames, 72]
])
  await sharp(Buffer.from(tiles(names, side)))
    .webp({ quality: side > 99 ? 88 : 80, effort: 6 })
    .toFile(
      fileURLToPath(new URL(`../src/assets/${name}.webp`, import.meta.url))
    )
for (const side of ['left', 'right', 'bottom'])
  asset(`halftone-${side}`, halftone(side))
await covers(readdirSync(COVERS).map(file => file.replace('.mjs', '')))
