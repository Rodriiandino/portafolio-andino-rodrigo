// Where the page ends in the classic style, as the castle in the pixel one: the
// ship of the first screen gets to port, where there is a mailbox to write to
// him. Flat, on the ground of the page: its front waves are the ground of the
// footer (`--sea` of Footer.astro). A phone shows what is around the middle.
import { ART } from '../../src/data/bento.js'
import { cloud, draw, flatColors, lighthouse } from './bento.mjs'
import { RED, YELLOW, flat, flatStuff } from './brush.mjs'
import { hash } from './canvas.mjs'

const W = 960
const H = 104
const MID = W / 2
const SEA = 84

const SKY = { light: '#bddeed', dark: '#0e3349' }

// A wave on the whole width: it repeats without a seam
function waves(b, color, y, long, tall, shift) {
  const top = Array.from({ length: W / 2 + 1 }, (_, i) => [
    i * 2,
    y + tall * Math.cos(((i * 2 + shift) / long) * Math.PI * 2)
  ])
  b.poly([[0, H], ...top, [W, H]], color)
}

function mountains(b, m, x, k) {
  const at = points => points.map(([a, y]) => [x + a * k, SEA - y * k])
  b.poly(
    at([
      [-70, 0],
      [-34, 26],
      [-22, 20],
      [0, 46],
      [20, 24],
      [36, 34],
      [78, 0]
    ]),
    m.peaks[0]
  )
  b.poly(
    at([
      [0, 46],
      [20, 24],
      [36, 34],
      [78, 0],
      [22, 0],
      [8, 24]
    ]),
    m.peaks[2]
  )
  b.poly(
    at([
      [-9, 36],
      [0, 46],
      [9, 36],
      [4, 38],
      [0, 34],
      [-4, 38]
    ]),
    m.snow
  )
}

const hill = (b, x, w, h, color) =>
  b.poly(
    Array.from({ length: 25 }, (_, i) => [
      x + (i / 24) * w,
      SEA + 1 - h * Math.sin((i / 24) * Math.PI)
    ]),
    color
  )

function house(b, m, x, y, wall, roof) {
  b.box(x, y - 9, 13, 9, wall)
  b.poly(
    [
      [x - 2, y - 9],
      [x + 6.5, y - 16],
      [x + 15, y - 9]
    ],
    roof
  )
  b.box(x + 2, y - 6, 3, 3, YELLOW)
  b.box(x + 8, y - 6, 3, 6, m.dark)
}

// A pier with a mailbox: a letter in it, and its flag up
function pier(b, m, x) {
  const deck = SEA - 9
  for (const a of [4, 24, 44]) b.box(x + a, deck, 3, 20, m.wood[0])
  b.box(x - 60, deck - 3, 112, 4, m.wood[1])
  b.box(x - 60, deck - 3, 112, 1.2, m.wood[2])
  const [post, top] = [x + 17, deck - 27]
  b.box(post, top + 10, 3, 15, m.wood[0])
  b.box(post - 9, top, 21, 12, m.sky, 5)
  b.box(post - 9, top + 5, 11, 7, m.sky)
  b.oval(post - 5, top + 5.5, 4, 5, m.dark)
  b.box(post - 11, top + 4, 9, 6, m.paper)
  b.line(
    [
      [post - 11, top + 4],
      [post - 7, top + 7],
      [post - 3, top + 4]
    ],
    '#a9bccb',
    0.8
  )
  b.box(post + 8, top - 7, 1.4, 10, m.dark)
  b.box(post + 8, top - 7, 6, 4, RED)
}

// What someone has just written, on its way
function plane(b, m, x, y) {
  for (let i = 0; i < 9; i++) {
    const t = i / 9
    b.box(
      x - 40 + t * 36,
      y + 23 - 27 * t ** 0.6 + Math.sin(t * 5) * 2.4,
      2.4,
      0.9,
      m.sea[1],
      0.4
    )
  }
  b.poly(
    [
      [x, y],
      [x + 19, y - 8],
      [x + 7, y + 4]
    ],
    m.paper
  )
  b.poly(
    [
      [x + 19, y - 8],
      [x + 7, y + 4],
      [x + 12, y + 7]
    ],
    '#cfe2ec'
  )
  b.poly(
    [
      [x + 7, y + 4],
      [x + 19, y - 8],
      [x + 7, y + 9]
    ],
    '#a9bccb'
  )
}

export function shoreClassic(theme) {
  const m = { ...flatStuff[theme], ...flatColors[theme], sky: '#3d8bff' }
  const b = flat()

  const light = MID + 76
  b.oval(light, 42, 32, 32, m.air[0])
  b.oval(light, 42, 22, 22, m.air[1])
  b.oval(light, 42, 13, 13, m.disc)
  for (const [x, y, k] of [
    [-74, 20, 0.8],
    [-196, 34, 1],
    [-330, 18, 0.7],
    [-430, 40, 0.9],
    [176, 22, 1],
    [290, 42, 0.8],
    [418, 24, 0.9]
  ])
    cloud(b, m, MID + x, y, k)

  // The coast he sails to, at the ends, for wide screens
  mountains(b, m, MID - 300, 1)
  mountains(b, m, MID - 420, 0.7)
  hill(b, MID - 250, 190, 15, m.peaks[1])
  hill(b, MID + 150, 170, 13, m.peaks[2])
  hill(b, MID + 260, 230, 20, m.peaks[1])
  house(b, m, MID - 168, SEA - 12, '#ffffff', RED)
  house(b, m, MID - 146, SEA - 13, '#f2d5a0', m.wood[0])
  house(b, m, MID + 352, SEA - 17, '#ffffff', m.cloth[1])

  lighthouse(b, m, light, SEA - 4)
  hill(b, light - 26, 52, 6, m.isle)
  b.box(0, SEA, W, H - SEA, m.sea[0])
  for (let i = 0; i < 70; i++)
    b.box(
      Math.round(hash(i, 1) * W),
      Math.round(SEA + 2 + hash(i, 2) * 8),
      Math.round(5 + hash(i, 3) * 9),
      1,
      m.sea[1]
    )
  for (let i = 0; i < 4; i++)
    b.box(light - 9 + (i % 2) * 5, SEA + 2 + i * 2.4, 13 + i * 2, 1, m.glint)
  pier(b, m, MID - 96)
  plane(b, m, MID - 62, 30)

  const ship = flat()
  draw.ship(ship, m)
  const front = flat()
  waves(front, m.sea[1], SEA + 13, 40, 2.2, 8)

  const { w, h } = ART.ship
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="${SKY[theme]}" stop-opacity="0"/><stop offset="1" stop-color="${SKY[theme]}"/></linearGradient></defs><path fill="url(#a)" d="M0 0h${W}v${SEA}H0z"/>${b.body()}<svg x="${MID - 47}" y="${SEA + 15 - h}" width="${w}" height="${h}">${ship.body()}</svg>${front.body()}</svg>\n`
}
