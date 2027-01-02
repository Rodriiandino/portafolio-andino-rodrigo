// Where the page ends in the pixel style, as shore.mjs in the classic one: the
// ship of the first screen gets to its castle. The water goes on in the footer
// (`--sea` of Footer.astro). A phone shows what is around the middle.
import { draw, pixelColors } from './bento.mjs'
import {
  YELLOW,
  bird,
  flame,
  letter,
  moved,
  pixelStuff,
  pixels
} from './brush.mjs'
import { Canvas, clamp, clouds, hash } from './canvas.mjs'
import { LIGHT, LOOK } from './props.mjs'
import { moon, pine, ridge, sky } from './scenes.mjs'
import { fortress, loft } from './stage.mjs'

const W = 640
const H = 104
const MID = W / 2
const SEA = 78

// Things in front, with a line around them so they stand out of the sky
function outlined(p, line, paint) {
  const own = new Canvas(W, H)
  paint(own)
  const solid = (x, y) =>
    x >= 0 && y >= 0 && x < W && y < H && own.data[(y * W + x) * 4 + 3] > 0
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const at = (y * W + x) * 4
      if (solid(x, y)) own.data.copy(p.data, at, at, at + 4)
      else if (
        solid(x + 1, y) ||
        solid(x - 1, y) ||
        solid(x, y + 1) ||
        solid(x, y - 1)
      )
        p.set(x, y, line)
    }
}

// An island of rock, flat on top
function rock(p, colors, x, w, top) {
  for (let i = 0; i < w; i++) {
    const side = Math.min(i, w - 1 - i)
    const y = Math.round(top + Math.max(0, 7 - side * 0.9) + hash(x + i, 2))
    for (let j = y; j < SEA + 3; j++)
      p.shade(x + i, j, colors, j === y ? 1 : 0.62 - (j - y) * 0.06)
  }
}

function house(b, m, x, y, wall, roof) {
  b.box(x, y - 8, 12, 8, wall)
  b.poly(
    [
      [x - 2, y - 8],
      [x + 3, y - 14],
      [x + 9, y - 14],
      [x + 14, y - 8]
    ],
    roof
  )
  b.box(x + 2, y - 6, 3, 3, LIGHT)
  b.box(x + 7, y - 6, 3, 6, m.dark)
}

function torch(b, m, x, y) {
  b.box(x, y - 9, 1, 9, m.wood[1])
  flame(b, x, y - 9, 3, 0)
}

export function port(palette, name) {
  const c = LOOK[name]
  const colors = pixelColors[name]
  const m = { ...pixelStuff(c), ...colors, pixel: true }
  const [deep, front, foam] = colors.sea
  const p = new Canvas(W, H)
  const b = pixels(p)
  const castle = MID - 69

  sky(p, palette, SEA, { glow: 0.5 })
  moon(p, palette, castle + 24, 31, 16)
  p.fadeTop(26)
  ridge(p, SEA + 1, 24, 34, 21, palette.far, palette.rim)
  ridge(p, SEA + 3, 12, 20, 9, palette.mid)
  // Lower hills behind the castle and the ship: the moon and the sail go there
  for (const [x, tall] of [
    [-292, 15],
    [-281, 21],
    [-268, 14],
    [-206, 18],
    [-196, 12],
    [-128, 15],
    [-117, 20],
    [118, 17],
    [129, 12],
    [206, 20],
    [219, 14],
    [292, 17],
    [304, 22]
  ])
    pine(p, MID + x, SEA, tall, palette.stars ? palette.tree : palette.far)

  // The water, with the light of the sky on it
  for (let y = SEA; y < H; y++) for (let x = 0; x < W; x++) p.set(x, y, deep)
  for (let i = 0; i < 90; i++)
    b.box(
      Math.round(hash(i, 1) * W),
      Math.round(SEA + 2 + hash(i, 2) * 9),
      Math.round(4 + hash(i, 3) * 8),
      1,
      front
    )
  for (let i = 0; i < 5; i++)
    b.box(
      castle + 14 + (i % 2) * 6,
      SEA + 4 + i * 2,
      15 + i * 2,
      1,
      colors.glint
    )

  // What one sees from a wide screen: the loft and the village of the coast
  outlined(p, c.line, own => {
    rock(own, c.wall, MID - 184, 52, SEA - 7)
    loft(pixels(moved(own, MID - 198, SEA - 51)), m)
    rock(own, c.wall, MID + 138, 66, SEA - 6)
    const village = pixels(own)
    house(village, m, MID + 148, SEA - 6, '#f7f3e4', m.cloth[2])
    house(village, m, MID + 166, SEA - 6, '#f2d5a0', m.wood[1])
    torch(village, m, MID + 186, SEA - 6)
  })

  outlined(p, c.line, own => {
    const near = pixels(own)
    rock(own, c.wall, castle - 32, 66, SEA - 6)
    fortress(pixels(moved(own, castle - 100, SEA - 50)), m, 0)
    // The pier, with a light for who arrives
    for (const x of [6, 18, 30])
      near.box(castle + 28 + x, SEA - 4, 2, 10, m.wood[0])
    near.box(castle + 28, SEA - 6, 38, 2, m.wood[2])
    near.box(castle + 28, SEA - 4, 38, 1, m.wood[0])
    torch(near, m, castle + 44, SEA - 6)
  })
  outlined(p, c.line, own => {
    const ship = moved(own, MID - 9, SEA - 65)
    draw.ship(pixels(ship), { ...m, p: ship, palette })
  })
  // What someone has just written, on its way
  outlined(p, c.line, own => {
    const sent = pixels(own)
    bird(sent, m, MID - 23, 42, YELLOW, true)
    letter(sent, m, MID - 24, 44)
  })

  // The wave in front, whose color goes down into that of the footer
  for (let x = 0; x < W; x++) {
    const top = Math.round(
      SEA + 9 - 1.6 * Math.cos(((x + 8) / 40) * Math.PI * 2)
    )
    for (let y = top; y < H; y++) {
      const t = clamp((y - top - 4) / (H - top - 7))
      p.shade(
        x,
        y,
        [front, deep],
        t + (clouds(x / 9, y / 5) - 0.5) * 0.3 * (t < 1),
        1
      )
    }
    if ((x + 28) % 40 < 9) p.set(x, top + 2, foam)
  }
  return p
}
