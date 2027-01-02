// The drawings of the bento, all in one image for each look: where each one is
// in it, in drawn pixels (`x`, `y`, `w`, `h`). Bento.astro places them and
// scripts/pixel/bento.mjs draws them: after changing one, `npm run pixel`.
//
// The first ones are the places: they take the whole width of the image, more
// than any card, and each card shows the middle or an end of its own. The rest
// are the things in them, apart because they move or go over a text. `only`: the
// style that has it, when the other has none.
export const SHEET = { width: 300, height: 708 }
export const ART = {
  voyage: { x: 0, y: 0, w: 300, h: 130 },
  desk: { x: 0, y: 132, w: 300, h: 136 },
  heaven: { x: 0, y: 270, w: 300, h: 70 },
  andes: { x: 0, y: 342, w: 300, h: 52 },
  perch: { x: 0, y: 396, w: 180, h: 76 },
  far: { x: 0, y: 474, w: 300, h: 14 },
  near: { x: 0, y: 490, w: 300, h: 14 },
  isle: { x: 0, y: 624, w: 300, h: 84, only: 'pixel' },
  cv: { x: 182, y: 506, w: 92, h: 116 },
  ship: { x: 0, y: 506, w: 102, h: 72 },
  owl: { x: 104, y: 506, w: 46, h: 33 },
  sun: { x: 104, y: 542, w: 20, h: 20 },
  moon: { x: 126, y: 542, w: 20, h: 20 },
  stars: { x: 104, y: 564, w: 44, h: 14 }
}
