// Pixel version of the project pictures, drawn at build time from the same file
// in src/assets/projects: a new project gets its own without any extra step.
// Served by src/pages/pixel/[file].webp.ts and shown only in the pixel style.
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

// Side of a square picture, in drawn pixels; the others keep that area, so all
// of them look equally detailed. `cover` fills the first screen of a project
const SIDES = { shot: 136, cover: 320 }
const COLORS = 28

const made = new Map()

async function draw(src, size) {
  const original = await readFile(
    join(process.cwd(), 'src/assets', src.slice(1))
  )
  const picture = sharp(original)
  const { width, height } = await picture.metadata()
  const drawnWidth = Math.round(SIDES[size] * Math.sqrt(width / height))
  // The colors are chosen on a small picture: no color is lost to detail that
  // will not be seen
  const reduced = await picture
    .resize(drawnWidth, null, { kernel: 'mitchell' })
    .sharpen({ sigma: 0.8 })
    .modulate({ saturation: 1.15 })
    .png({ palette: true, colours: COLORS, dither: 0.35 })
    .toBuffer()
  const data = await sharp(reduced)
    .webp({ lossless: true, effort: 6 })
    .toBuffer()

  // The name changes with the picture, so it can be cached forever
  const hash = createHash('sha256').update(data).digest('hex').slice(0, 8)
  const name = src
    .split('/')
    .pop()
    .replace(/\.\w+$/, '')
  return { file: `${name}-${size}.${hash}`, data }
}

function get(src, size) {
  const key = `${size} ${src}`
  if (!made.has(key)) made.set(key, draw(src, size))
  return made.get(key)
}

/** Address of the pixel version of `src`, as written in the project JSON. */
export async function pixelImage(src, size = 'shot') {
  return `/pixel/${(await get(src, size)).file}.webp`
}

/** Every pixel picture of these projects, to write the files. */
export function pixelImages(projects) {
  return Promise.all(
    projects.flatMap(({ images }) => [
      get(images[0].src, 'cover'),
      ...images.map(({ src }) => get(src, 'shot'))
    ])
  )
}
