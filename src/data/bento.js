// The drawings of the bento, all in one image for each look: where each one is
// in it, in drawn pixels (`x`, `y`, `w`, `h`). Bento.astro places them and
// scripts/pixel/bento.mjs draws them: after changing one, `npm run pixel`.
// The waves and the mountains take the whole width of the image.
export const SHEET = { width: 200, height: 168 }
export const ART = {
  ship: { x: 0, y: 0, w: 102, h: 72 },
  scroll: { x: 104, y: 0, w: 46, h: 52 },
  owl: { x: 152, y: 0, w: 46, h: 44 },
  stars: { x: 104, y: 56, w: 44, h: 14 },
  sun: { x: 156, y: 48, w: 20, h: 20 },
  moon: { x: 178, y: 48, w: 20, h: 20 },
  far: { x: 0, y: 74, w: 200, h: 14 },
  near: { x: 0, y: 90, w: 200, h: 14 },
  andes: { x: 0, y: 106, w: 200, h: 42 },
  flag: { x: 0, y: 150, w: 24, h: 18 }
}
