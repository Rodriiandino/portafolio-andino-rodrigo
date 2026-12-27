// The way over the list of Experience (Way.astro): what overlapped with what.
// `id` is the item of experience_*.json each one opens; its texts are in ui.js
// (`way.<id>`). Years with decimals: 2025.35 is May 2025.

// Places on the line, in order. `marks`: the years to point at on it
export const places = [
  { id: 'electricista', art: 'school' },
  { id: 'central', art: 'plant', marks: [2021, 2022, 2024] },
  { id: 'notchatbot', art: 'tower', marks: [2025.35] }
]

// What went on meanwhile
export const meanwhile = [
  { id: 'vivero', from: 2021, to: 2025.35 },
  { id: 'carrera', from: 2022, to: 2026.5 }
]

const [START, END] = [2021, 2027]

/** Where a year falls from 2021 on, in %. What came before has its own column. */
export const at = year => (((year - START) / (END - START)) * 100).toFixed(1)
