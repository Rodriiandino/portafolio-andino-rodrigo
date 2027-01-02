// The rooms drawn next to each job, study and course of Experience (Study.astro).
// `scene`, in an item of experience_*.json, is the one it shows; an item without
// it shows none. The order here is the one in the drawing.
//
// Each is drawn in scripts/pixel/study.mjs and, for the classic style, in
// study-classic.mjs; the ones of the jobs, once for both, in jobs.mjs. After
// changing one, `npm run pixel`.
export const ROOMS = [
  'lead',
  'fullstack',
  'freelance',
  'vivero',
  'central',
  'thesis',
  'systems',
  'electrical',
  'backend',
  'data'
]

// Of one room, in drawn pixels. Over it, up to `wall`, there is only more wall:
// next to a long text its ceiling is higher
export const ROOM = { width: 150, height: 56, wall: 190 }
