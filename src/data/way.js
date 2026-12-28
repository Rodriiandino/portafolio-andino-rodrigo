// The way over the list of Experience (Way.astro): what overlapped with what.
// `id` is the item of experience_*.json each one opens; its texts are in ui.js
// (`way.<id>`). Years with decimals: 2025.35 is May 2025.
//
// The drawings follow these dates too: after changing one, `npm run pixel`.

// Places on the road, in order. `marks`: the years to point at on it
export const places = [
  { id: 'electricista' },
  { id: 'central', from: 2021, marks: [2021, 2022, 2024] },
  { id: 'notchatbot', from: 2025.35 }
]

// What went on meanwhile: the nursery covers the ground, the degree runs under
export const meanwhile = [
  { id: 'vivero', from: 2021, to: 2025.35 },
  { id: 'carrera', from: 2022, to: 2026.5 }
]

export const [START, END] = [2021, 2027]

// The world, in drawn pixels. Its layers, from top to bottom: the places stand
// on `road`; each lane has its drawing and, under it, a strip for its name
const BEFORE = 96
export const WORLD = {
  width: 400,
  height: 138,
  road: 53,
  vivero: 62,
  viveroName: 86,
  carrera: 97,
  carreraName: 122,
  end: 133
}

/** Where a year falls in the world. What came before 2021 has its own part. */
export const at = year =>
  Math.round(BEFORE + ((year - START) / (END - START)) * (WORLD.width - BEFORE))
