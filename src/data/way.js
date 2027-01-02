// The way over the list of Experience (Way.astro): what overlapped with what.
// `id` is the item of experience_*.json each one opens; its texts are in ui.js
// (`way.<id>`). Years with decimals: 2025.35 is May 2025.
//
// The drawings follow these dates too: after changing one, `npm run pixel`.

// Places on the road, in order. `marks`: the years to point at on it. `tall`:
// what each one takes of the tall world, as [x, y, width, height]
export const places = [
  { id: 'electricista', tall: [14, 176, 116, 30] },
  {
    id: 'central',
    from: 2021,
    marks: [2021, 2022, 2024],
    tall: [66, 112, 64, 68]
  },
  { id: 'notchatbot', from: 2025.35, tall: [34, 8, 96, 46] }
]

// What went on meanwhile: the nursery covers the ground, the degree runs under
export const meanwhile = [
  { id: 'vivero', from: 2021, to: 2025.35, tall: [14, 54, 39, 118] },
  { id: 'carrera', from: 2022, to: 2026.5, tall: [65, 26, 31, 122] }
]

export const [START, END] = [2021, 2027]

// The world comes in two shapes, both in drawn pixels. Where there is room, wide:
// the years go along the road. Its layers, from top to bottom: the places stand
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

// On a phone, tall: the years climb, so what overlapped is on the same floor, and
// what came before 2021 is what it all stands on. `ground`: 2021; `base`: the
// floor under it; `shaft`: the ladder, from one end to the other
export const TALL = {
  width: 130,
  height: 218,
  year: 24,
  ground: 158,
  base: 204,
  shaft: 53
}

/** How high a year falls in the tall world. */
export const climb = year =>
  Math.round(TALL.ground - (year - START) * TALL.year)
