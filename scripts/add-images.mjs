// Turns screenshots into the images of a project: WebP, named and placed where
// the site expects them, with the cover duplicated for og:image. Uses sharp,
// which Astro already brings.
//
// Usage: npm run images -- <dir> <file…>            e.g. my_project ~/a.png ~/b.jpg
//   --replace   overwrite the images the project already has
//   --dry-run   say what would be written, write nothing
// <dir> is snake_case and does not depend on the project title. Files are added
// in the order given; the first one is the cover. Originals are not touched.
import {
  existsSync,
  mkdirSync,
  readdirSync,
  statSync,
  writeFileSync
} from 'node:fs'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import sharp from 'sharp'

// The largest copy the site serves is 1400 px (Project.astro) and the lightbox
// opens this file as is: more pixels only add weight
const MAX_WIDTH = 2000
const MAX_HEIGHT = 4000
const MIN_WIDTH = 1000
const QUALITY = 88
const HEAVY_KB = 400

const fail = message => {
  console.error(`images: ${message}`)
  process.exit(1)
}

const { values: options, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    replace: { type: 'boolean', default: false },
    'dry-run': { type: 'boolean', default: false }
  }
})
const [dir, ...sources] = positionals
if (!dir || !sources.length) fail('usage: npm run images -- <dir> <file…>')
if (!/^[a-z0-9]+(_[a-z0-9]+)*$/.test(dir)) fail(`"${dir}" is not snake_case`)
for (const source of sources)
  if (!existsSync(source)) fail(`no such file: ${source}`)

const assets = join('src/assets/projects', dir)
const covers = join('public/projects', dir)
if (!existsSync('src/assets/projects')) fail('run it from the repo root')

const existing = existsSync(assets)
  ? readdirSync(assets).filter(file => file.endsWith('.webp'))
  : []
if (existing.length && !options.replace)
  fail(
    `${assets} already has ${existing.join(', ')}.\n` +
      '  Pass --replace to overwrite the ones with the same name.'
  )

const kb = bytes => Math.round(bytes / 1024)

// Convert everything first: a broken file must not leave half a project
const outputs = []
for (const [index, source] of sources.entries()) {
  const image = sharp(source).rotate() // applies the EXIF orientation
  let data, info
  try {
    ;({ data, info } = await image
      .resize({
        width: MAX_WIDTH,
        height: MAX_HEIGHT,
        fit: 'inside',
        withoutEnlargement: true
      })
      .webp({ quality: QUALITY, effort: 6 })
      .toBuffer({ resolveWithObject: true }))
  } catch (error) {
    fail(`cannot read ${source}: ${error.message}`)
  }
  const name = `${dir}_${index + 1}.webp`
  console.log(
    `${source} (${kb(statSync(source).size)} KB) -> ${name} ` +
      `${info.width}x${info.height}, ${kb(info.size)} KB`
  )
  if (info.width < MIN_WIDTH && info.height <= info.width)
    console.warn(`  ! only ${info.width} px wide: it will look soft`)
  if (kb(info.size) > HEAVY_KB)
    console.warn(`  ! over ${HEAVY_KB} KB: the lightbox opens this file`)
  outputs.push({ name, data })
}

if (!options['dry-run']) {
  mkdirSync(assets, { recursive: true })
  mkdirSync(covers, { recursive: true })
  for (const { name, data } of outputs) writeFileSync(join(assets, name), data)
  writeFileSync(join(covers, outputs[0].name), outputs[0].data)
}

console.log(
  `\n${options['dry-run'] ? 'Dry run, nothing written.' : `Written to ${assets} (cover also in ${covers}).`}`
)
console.log('For projects_es.json and projects_en.json (translate each alt):')
console.log(
  JSON.stringify(
    {
      images: outputs.map(({ name }) => ({
        src: `/projects/${dir}/${name}`,
        alt: ''
      }))
    },
    null,
    2
  )
)
