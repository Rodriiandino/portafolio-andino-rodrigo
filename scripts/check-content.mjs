// Validates the portfolio content that lives outside the type system:
// es/en parity of projects, experience and UI strings, and that every
// referenced image exists where the cards and the detail pages look for it.
// Usage: npm run check:content  (exit code 1 when something is wrong)
import { readFileSync, existsSync } from 'node:fs'
import { ui } from '../src/i18n/ui.js'
import { phrase } from '../src/i18n/phrase.js'
import { toys } from '../src/i18n/toys.js'
import { reviewer } from '../src/i18n/reviewer.js'
import { skillsData } from '../src/data/skills.js'
import { hasTile } from './logos/tiles.mjs'
import { BIG, relicIndex } from './pixel/logos.mjs'
import { ROOMS as TOWER } from '../src/data/tower.js'
import {
  core,
  shelves,
  feats,
  job,
  portfolio,
  projectUses,
  thesis,
  tools,
  trip,
  withImplied
} from '../src/data/stack.js'
import { stack } from '../src/i18n/stack.js'
import { ROOMS } from '../src/data/study.js'
import { meanwhile, places } from '../src/data/way.js'
import { isBloodMoon } from '../src/lib/blood-moon.js'
import convertTitleToURL from '../src/components/utils/convert_title_to_url.js'

const root = new URL('../', import.meta.url)
const readJSON = path => JSON.parse(readFileSync(new URL(path, root), 'utf8'))
const exists = path => existsSync(new URL(path, root))

const errors = []
const warnings = []

// Same function the pages use, so the check cannot drift from the real URLs
const slug = convertTitleToURL

// `status` is shown as-is in the UI, the JSON-LD and the Markdown versions:
// one spelling per state, and es[i] must be the translation of en[i]
const allowedStatus = {
  es: ['Completo', 'En Progreso'],
  en: ['Complete', 'In Progress']
}

// UI strings
const esKeys = Object.keys(ui.es)
const enKeys = Object.keys(ui.en)
for (const key of esKeys)
  if (!enKeys.includes(key)) errors.push(`ui.js: "${key}" missing in en`)
for (const key of enKeys)
  if (!esKeys.includes(key)) errors.push(`ui.js: "${key}" missing in es`)

// Texts of the interactive blocks: same keys and same lists in both languages
const shape = value =>
  Array.isArray(value)
    ? value.map(shape)
    : value && typeof value === 'object'
      ? Object.fromEntries(
          Object.entries(value).map(([key, inner]) => [key, shape(inner)])
        )
      : typeof value
if (JSON.stringify(shape(toys.es)) !== JSON.stringify(shape(toys.en)))
  errors.push('toys.js: es and en do not have the same shape')
if (JSON.stringify(shape(reviewer.es)) !== JSON.stringify(shape(reviewer.en)))
  errors.push('reviewer.js: es and en do not have the same shape')

// The phrase of the bento: a panel for each verb
if (JSON.stringify(shape(phrase.es)) !== JSON.stringify(shape(phrase.en)))
  errors.push('phrase.js: es and en do not have the same shape')
for (const [lang, { quote, rooms }] of Object.entries(phrase))
  if (quote.match(/\[/g)?.length !== rooms.length)
    errors.push(`phrase.js (${lang}): one verb between brackets per room`)

// Projects
const projects = {
  es: readJSON('src/data/projects_es.json'),
  en: readJSON('src/data/projects_en.json')
}
const required = [
  'title',
  'description',
  'what_i_learned',
  'features',
  'date',
  'technologies',
  'status',
  'deploy',
  'github',
  'images'
]

if (projects.es.length !== projects.en.length)
  errors.push(
    `projects: es has ${projects.es.length} entries, en has ${projects.en.length}`
  )

for (const lang of ['es', 'en']) {
  const seen = new Set()
  projects[lang].forEach((project, i) => {
    const where = `projects_${lang}.json[${i}] "${project.title}"`
    for (const field of required)
      if (!(field in project)) errors.push(`${where}: missing field "${field}"`)

    if ('status' in project && !allowedStatus[lang].includes(project.status))
      errors.push(
        `${where}: status "${project.status}" must be one of ${allowedStatus[lang].join(' | ')}`
      )

    const s = slug(project.title ?? '')
    if (!s) errors.push(`${where}: title produces an empty slug`)
    if (seen.has(s)) errors.push(`${where}: duplicated slug "${s}"`)
    seen.add(s)

    if (!project.images?.length) {
      errors.push(`${where}: needs at least one image`)
      return
    }
    project.images.forEach((image, j) => {
      if (!image.src?.startsWith('/projects/'))
        errors.push(`${where}: images[${j}].src must start with /projects/`)
      if (!image.alt) warnings.push(`${where}: images[${j}] has no alt text`)
      const rel = image.src.slice('/projects/'.length)
      // Detail page resolves every image through import.meta.glob on src/assets
      if (!exists(`src/assets/projects/${rel}`))
        errors.push(`${where}: src/assets/projects/${rel} not found`)
    })
    // Gallery card loads the first image straight from public/
    const cover = project.images[0].src
    if (!exists(`public${cover}`))
      errors.push(`${where}: cover public${cover} not found`)
    const shared = cover.replace(/[^/]+$/, 'og.jpg')
    if (!exists(`public${shared}`))
      errors.push(`${where}: public${shared} not found, run npm run og`)
  })
}

// Red nights: real full moons and the fixed dates (local time)
for (const [expected, ...date] of [
  [true, 2026, 11, 23, 23],
  [true, 2027, 0, 23, 3],
  [true, 2026, 9, 31, 15],
  [true, 2026, 10, 13, 15],
  [true, 2026, 11, 10, 0, 30],
  [false, 2026, 11, 10, 1],
  [false, 2026, 11, 24, 12],
  [false, 2026, 11, 27, 22]
])
  if (isBloodMoon(new Date(...date)) !== expected)
    errors.push(`blood-moon.js: ${new Date(...date)} should be ${expected}`)

// Skills panel: every technology has its logo in both styles, its sentence and somewhere
// to light up, and each name is written like in skills.js
const skills = Object.values(skillsData).flat()
const known = new Set(skills.map(({ name }) => name))
const used = withImplied([
  ...job,
  ...portfolio,
  ...thesis,
  ...projects.es
    .filter(project => !project.archived)
    .flatMap(project => [...projectUses(project)]),
  ...Object.keys(tools)
])
for (const shelf of Object.keys(shelves))
  for (const lang of ['es', 'en'])
    if (!stack[lang].shelves[shelf])
      errors.push(`i18n/stack.js ${lang}: the shelf "${shelf}" has no name`)
for (const { name } of skills) {
  if (!hasTile(name))
    errors.push(`skills.js "${name}": has no tile in scripts/logos/tiles.mjs`)
  if (!relicIndex(name))
    errors.push(`skills.js "${name}": has no drawing in pixel/logos.mjs`)
}
// The ones shown big: the main ones and what he works with in each program
for (const name of new Set([...core, ...Object.values(tools).flat()]))
  if (relicIndex(name) >= BIG)
    errors.push(
      `stack.js "${name}": goes with the big ones, in pixel/logos.mjs`
    )
for (const name of core)
  if (!used.has(name)) errors.push(`stack.js "${name}": nothing would light up`)
for (const name of [
  ...job,
  ...portfolio,
  ...thesis,
  ...Object.keys(stack.es.notes),
  ...Object.values(tools).flat(),
  ...feats.pods.uses,
  ...feats.coding.uses
])
  if (!known.has(name)) errors.push(`stack.js "${name}": not in skills.js`)
for (const name of used)
  if (!known.has(name))
    warnings.push(`skills.js: "${name}" is missing, it cannot be chosen`)
if (JSON.stringify(shape(stack.es)) !== JSON.stringify(shape(stack.en)))
  errors.push('i18n/stack.js: es and en do not have the same shape')
for (const area of Object.keys(skillsData))
  if (!stack.es.areas[area])
    errors.push(`skills.js "${area}": i18n/stack.js has no name for the area`)
if (
  JSON.stringify([...TOWER].sort()) !==
  JSON.stringify(Object.keys(skillsData).sort())
)
  errors.push('data/tower.js: every area of skills.js needs its room, once')
for (const area of Object.keys(stack.es.areaNotes))
  if (!skillsData[area])
    errors.push(`i18n/stack.js areaNotes "${area}": not an area of skills.js`)
for (const name of Object.keys(stack.es.notes))
  if (!used.has(name))
    warnings.push(
      `i18n/stack.js "${name}": nobody can choose it, nothing uses it`
    )
for (const { name } of skills)
  if (!used.has(name))
    warnings.push(
      `skills.js "${name}": nothing uses it, it cannot be chosen (see \`tools\`)`
    )
if (trip.length !== stack.es.trip.stops.length)
  errors.push('stack.js: each stop of the trip needs its text in i18n/stack.js')
for (const name of trip.flat()) {
  if (!job.includes(name))
    errors.push(`stack.js "${name}": it is in the trip and not in \`job\``)
  if (!skills.find(skill => skill.name === name)?.icon)
    errors.push(`stack.js "${name}": the trip needs its icon in skills.js`)
}

projects.es.forEach((es, i) => {
  const en = projects.en[i]
  if (!en) return
  const pair = `projects[${i}] "${es.title}"`
  if (es.images.length !== en.images.length)
    warnings.push(
      `${pair}: es has ${es.images.length} images, en has ${en.images.length}`
    )
  es.images.forEach((image, j) => {
    if (en.images[j] && en.images[j].src !== image.src)
      errors.push(
        `${pair}: images[${j}].src differs between es and en (order mismatch?)`
      )
  })
  if (
    allowedStatus.es.indexOf(es.status) !== allowedStatus.en.indexOf(en.status)
  )
    errors.push(
      `${pair}: status "${es.status}" (es) does not match "${en.status}" (en)`
    )
  // Optional flag: hides old/practice projects behind the gallery switch
  for (const [lang, project] of [
    ['es', es],
    ['en', en]
  ])
    if ('archived' in project && typeof project.archived !== 'boolean')
      errors.push(`${pair}: "archived" must be true or false (${lang})`)
  if (Boolean(es.archived) !== Boolean(en.archived))
    errors.push(`${pair}: "archived" differs between es and en`)
  // Look of the project page
  if (!/^#[0-9a-f]{6}$/i.test(es.accent ?? ''))
    errors.push(`${pair}: "accent" must be a color like #a6d1e6`)
  if (es.accent !== en.accent || es.toy !== en.toy)
    errors.push(`${pair}: "accent" or "toy" differs between es and en`)
  if (es.toy && !toys.es[es.toy])
    errors.push(`${pair}: toy "${es.toy}" has no texts in i18n/toys.js`)
  const cover = es.images?.[0]?.src.match(/([^/]+)_1\.webp$/)?.[1]
  if (!existsSync(`src/assets/pixel/covers/${cover}.webp`))
    warnings.push(
      `${pair}: no pixel cover (draw scripts/pixel/covers/${cover}.mjs and run npm run pixel -- ${cover})`
    )
  const digits = project =>
    (project.highlights ?? []).map(({ value }) => value.replace(/\D/g, ''))
  if (String(digits(es)) !== String(digits(en)))
    errors.push(`${pair}: "highlights" do not match between es and en`)
  if (es.github !== en.github)
    warnings.push(`${pair}: github link differs between es and en`)
  if (es.deploy?.demo !== en.deploy?.demo)
    warnings.push(`${pair}: demo link differs between es and en`)
})

// Experience
const experience = {
  es: readJSON('src/data/experience_es.json'),
  en: readJSON('src/data/experience_en.json')
}
const sections = [
  ['education', 0],
  ['workExperience', 0],
  ['professionalCourses', 1]
]
for (const [name, index] of sections) {
  const es = experience.es[index]?.[name]
  const en = experience.en[index]?.[name]
  if (!Array.isArray(es) || !Array.isArray(en)) {
    errors.push(
      `experience: section "${name}" missing at index ${index} in es or en`
    )
    continue
  }
  if (es.length !== en.length)
    errors.push(
      `experience.${name}: es has ${es.length} items, en has ${en.length}`
    )
}

// The room drawn next to each study and course
const scenesOf = lang =>
  sections.flatMap(([name, index]) =>
    (experience[lang][index]?.[name] ?? []).map(({ scene }) => scene ?? '')
  )
if (String(scenesOf('es')) !== String(scenesOf('en')))
  errors.push('experience: "scene" differs between es and en')
for (const scene of scenesOf('es').filter(Boolean))
  if (!ROOMS.includes(scene))
    errors.push(`experience: the scene "${scene}" is not in study.js`)

// The way opens items of the list by their `id`
const idsOf = lang =>
  sections.flatMap(([name, index]) =>
    (experience[lang][index]?.[name] ?? []).map(({ id }) => id ?? '')
  )
if (String(idsOf('es')) !== String(idsOf('en')))
  errors.push('experience: "id" differs between es and en')
for (const { id } of [...places, ...meanwhile]) {
  if (!idsOf('es').includes(id))
    errors.push(`way.js "${id}": no item of experience_*.json has that id`)
  for (const key of [`way.${id}`, `way.${id}.date`])
    if (!ui.es[key]) errors.push(`way.js "${id}": ui.js has no "${key}"`)
}
for (const [lang, { rooms }] of Object.entries(phrase))
  for (const { to, project } of rooms.flatMap(({ links }) => links)) {
    if (project && !projects[lang].some(({ toy }) => toy === project))
      errors.push(`phrase.js (${lang}): no project with the toy "${project}"`)
    if (to?.startsWith('#exp-') && !idsOf(lang).includes(to.slice(5)))
      errors.push(`phrase.js (${lang}): "${to}" is not in experience_*.json`)
  }

for (const w of warnings) console.warn(`warn  ${w}`)
for (const e of errors) console.error(`error ${e}`)
console.log(
  `\ncheck-content: ${projects.es.length} projects, ${esKeys.length} ui keys, ${errors.length} errors, ${warnings.length} warnings`
)
process.exit(errors.length ? 1 : 0)
