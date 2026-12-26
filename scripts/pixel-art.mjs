// Draws the pixel art of the site: landscapes, relics and icons, from code.
//
// Usage: npm run pixel
//
// Writes src/assets/pixel/*.webp, which are versioned: run it only after
// touching something in scripts/pixel/. The result is always the same for the
// same code, so git shows exactly what changed.
import { mkdirSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { Canvas } from './pixel/canvas.mjs'
import { palettes } from './pixel/palettes.mjs'
import { camp, flames, horizon, orbit, walls } from './pixel/scenes.mjs'
import { ICONS, K, RELICS } from './pixel/sprites.mjs'

const OUT = fileURLToPath(new URL('../src/assets/pixel/', import.meta.url))
const SIDE = 18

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

const images = {
  relics: sheet(RELICS),
  icons: sheet(ICONS),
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
  images[`walls-${name}`] = walls(palette, { width: 640, height: 66 })
  images[`orbit-${name}`] = orbit(palette, { width: 160, height: 72 })
  images[`orbit-${name}-secret`] = orbit(palette, {
    width: 160,
    height: 72,
    secret: true
  })
}

rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })
for (const [name, { data, width, height }] of Object.entries(images)) {
  const { size } = await sharp(data, { raw: { width, height, channels: 4 } })
    .webp({ lossless: true, effort: 6 })
    .toFile(`${OUT}${name}.webp`)
  console.log(
    `  ${name}.webp ${width}x${height} ${(size / 1024).toFixed(1)} KB`
  )
}
