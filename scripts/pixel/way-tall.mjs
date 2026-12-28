// The world of way.mjs for a phone, pixel style: the same places and years, but
// climbing. On the left, the terraces of the nursery; in the middle, the rooms of
// the degree, one per year; on the right, work. What overlapped is on the same
// floor. Its shape is in src/data/way.js. The classic one, way-tall-classic.mjs.
import { TALL, climb, meanwhile, places } from '../../src/data/way.js'
import { Canvas, bayer, hash, noise } from './canvas.mjs'
import { curve, glow, line, poly, rect } from './paint.mjs'
import {
  GREEN,
  LIGHT,
  LOOK,
  PETALS,
  block,
  board,
  books,
  breakers,
  bulb,
  bush,
  capOf,
  database,
  desk,
  diploma,
  flower,
  greenhouse,
  keys,
  lamp,
  leafy,
  merlons,
  pane,
  pot,
  rack,
  screen,
  tree,
  workbench
} from './props.mjs'

const { width: W, height: H, ground: GROUND, base: BASE, shaft: SHAFT } = TALL
const [nursery, degree] = meanwhile
const today = climb(places.at(-1).from)
// The columns
const GARDEN = 14
const ROOMS = SHAFT + 12
const ROOMS_END = ROOMS + 31
const WORK = 98

const soil = (p, c, x, y, light = 0) =>
  p.shade(
    x,
    y,
    c.soil,
    0.5 + light - (y - GROUND) / 150 + (noise(x / 16, y / 5 + 60) - 0.5) * 0.6
  )

// The hill the terraces are cut in, the crag of today and the ground
function rock(p, c) {
  // Far away, behind the plant
  for (let x = WORK - 2; x < W; x++)
    for (let y = GROUND - 14 - noise(x / 9, 3) * 16; y < GROUND; y++)
      if ((W - 1 - x) / 10 > bayer(x, Math.floor(y))) p.set(x, y, c.hills[0])
  // It gets thinner towards the edge, as if hanging
  for (let x = ROOMS_END; x < W; x++) {
    const under = 9 + (W - x) * 0.32 + noise(x / 4, 12) * 5
    for (let y = today; y < today + under; y++) soil(p, c, x, y, 0.2)
    rect(p, x, today, 1, 1, c.road[1])
  }
  for (let x = 0; x < W; x++) {
    const edge = Math.min(x, W - 1 - x)
    const end = H - 6 + noise(x / 9, 40) * 6 - Math.max(0, 8 - edge)
    for (let y = GROUND; y < end; y++) soil(p, c, x, y)
  }
  rect(p, ROOMS, climb(degree.from), ROOMS_END - ROOMS, 24, (x, y) =>
    soil(p, c, x, y)
  )
  for (let i = 0; i < 26; i++) {
    const w = 2 + Math.floor(hash(i, 73) * 4)
    const [x, y] = [6 + hash(i, 71) * (W - 16), GROUND + 6 + hash(i, 72) * 46]
    rect(p, x, y, w, 2, c.soil[2])
    rect(p, x, y + 2, w, 1, c.soil[0])
  }
  rect(p, 0, GROUND, W, 1, c.road[1])
  rect(p, 0, GROUND + 1, W, 2, c.road[0])
}

// A terrace per year, each one further into the hill
function terraces(p, c, green) {
  const right = SHAFT
  const years = Math.ceil(nursery.to - nursery.from)
  for (let i = 0; i < years; i++) {
    const year = nursery.from + i
    const y = climb(year)
    const top = Math.max(climb(year + 1), today)
    const x = GARDEN + i * 2
    for (let b = top; b < y; b++)
      for (let a = x; a < right; a++)
        p.shade(a, b, c.field, 0.5 + (noise(a / 6, b / 2) - 0.5) * 0.7)
    if (y - top < 12) {
      // The last months
      for (let a = x + 2, n = 0; a < right - 2; a += 5, n++)
        if (n % 2) flower(p, green, a, y, 4, PETALS[n % 5])
        else bush(p, green, a, y, 3, PETALS[(n * 3) % 5])
    } else {
      const seed = i * 17
      if (i % 2) greenhouse(p, c, green, x + 4, y - 5, right - x - 9, 14)
      else
        for (let a = x + 4, n = 0; a < right - 4; a += 9, n++)
          if ((n + i) % 3 === 1) leafy(p, green, a, y - 6, 13)
          else
            tree(p, c, green, a, y - 5, 15, n % 2 ? '#ff8f3c' : PETALS[i % 5])
      for (let a = x + 2, n = 0; a < right - 2; n++) {
        const kind = hash(n + seed, 81)
        if (kind > 0.78 && a < right - 6) {
          leafy(p, green, a + 2, y - 3, 7)
          pot(p, a, y)
          a += 3
        } else if (kind > 0.42)
          bush(p, green, a + 1, y, 3, PETALS[(n * 3 + i) % 5])
        else flower(p, green, a, y, 4, PETALS[(n + i) % 5])
        a += 5
      }
    }
    // The wall that holds it, with its grass
    rect(p, x - 1, y - 1, right - x + 1, 1, green[1])
    rect(p, x - 1, y, right - x + 1, 2, (a, b) =>
      p.shade(a, b, c.wall, (a + b * 3) % 5 ? 0.45 : 0.1)
    )
  }
}

// A floor per year, from the first books to the diploma, and the cable that goes
// from there to the tower of today
function rooms(p, c, cap) {
  const [x, w] = [ROOMS, ROOMS_END - ROOMS]
  const top = climb(2026)
  for (let y = top; y < climb(degree.from); y++)
    for (let a = x; a < x + w; a++) {
      const row = (climb(degree.from) - y) % 24
      const brick = row % 5 === 0 || (a + (row % 10 < 5 ? 0 : 5)) % 10 === 0
      p.shade(a, y, c.room, brick ? 0.16 : 0.5)
    }
  const furniture = [
    y => {
      books(p, c, x + 2, y, 11, 19)
      desk(p, c, x + 14, y, 14)
      screen(p, c, x + 15, y - 16, 12, 8, [
        [0, 0, 3],
        [1, 1, 5, LIGHT]
      ])
    },
    y => {
      board(p, c, x + 3, y - 20, 24)
      desk(p, c, x + 5, y, 20)
      keys(p, c, x + 9, y)
    },
    y => {
      database(p, c, x + 2, y, 9, 3)
      desk(p, c, x + 13, y, 15)
      screen(p, c, x + 14, y - 17, 13, 9, [
        [0, 0, 5],
        [2, 1, 6, '#6fb4ff'],
        [0, 2, 3, '#ff8f3c']
      ])
    },
    y => {
      rack(p, c, x + 2, y, 2)
      rack(p, c, x + 15, y, 9)
    }
  ]
  furniture.forEach((draw, i) => {
    const y = climb(degree.from + i)
    lamp(p, c, x + 13, y - 23, 0.8)
    draw(y - 1)
    rect(p, x, y - 1, w, 2, c.wall[1])
    rect(p, x, y - 1, w, 1, c.wall[2])
  })
  for (const a of [x, x + w - 2])
    rect(p, a, top, 2, climb(degree.from) - top, c.wall[1])
  // The roof, and on it the end of the degree
  rect(p, x - 1, top - 1, w + 2, 2, c.wall[3])
  merlons(p, x - 1, top - 3, w + 2, c.wall[3])
  diploma(p, c, x + 10, top - 1, cap)

  const cable = x + w - 4
  rect(p, cable, today + 4, 1, climb(degree.from) - today - 12, c.cable)
  for (const i of [0, 2]) {
    const y = climb(degree.from + i) - 13
    rect(p, cable - 1, y, 1, 1, c.cable)
  }
  rect(p, cable, today + 3, WORK + 16 - cable, 1, c.cable)
  rect(p, WORK + 15, today, 2, 4, c.cable)
}

// From the workshop to the top
function ladder(p, c) {
  const w = ROOMS - SHAFT
  rect(p, SHAFT, today, w, BASE - today, (x, y) =>
    p.shade(x, y, c.room, 0.12 + (noise(x / 3, y / 4) - 0.5) * 0.3)
  )
  for (const x of [SHAFT, ROOMS - 1])
    rect(p, x, today, 1, BASE - today, c.wall[1])
  for (const x of [SHAFT + 3, ROOMS - 4])
    rect(p, x, today - 3, 1, BASE - today + 3, c.wood[1])
  for (let y = today; y < BASE; y += 4)
    rect(p, SHAFT + 3, y, w - 6, 1, c.wood[1])
}

// What it all stands on: the workshop of the technical school
function workshop(p, c) {
  const [x, w] = [GARDEN, SHAFT - GARDEN]
  rect(p, x, BASE - 28, w, 28, (a, y) => p.shade(a, y, c.wall, 0.24))
  rect(p, x, BASE - 29, w, 1, c.wall[3])
  rect(p, x, BASE - 28, 1, 28, c.wall[2])
  rect(p, x, BASE, w + 12, 1, c.wall[2])
  breakers(p, c, x + 4, BASE - 23, 10, 14)
  bulb(p, c, x + 26, BASE - 28, 6)
  workbench(p, c, x + 15, BASE, 22)
  // The earth rod
  rect(p, x + 8, BASE - 9, 1, 15, '#d98a4a')
  for (const [i, half] of [4, 3, 1].entries())
    rect(p, x + 8 - half, BASE + 6 + i * 2, half * 2 + 1, 1, '#d98a4a')
}

function plant(p, c) {
  const [y, cx, r] = [GROUND, WORK + 12, 10]
  block(p, c.wall, WORK + 19, y - 17, 11, 17)
  rect(p, WORK + 19, y - 17, 11, 1, c.wall[3])
  for (const [a, b] of [
    [24, 13],
    [27, 13],
    [27, 7]
  ])
    pane(p, WORK + a, y - b, 2, 3)
  rect(p, WORK + 26, y - 29, 3, 12, c.pale[1])
  rect(p, WORK + 28, y - 29, 1, 12, c.pale[3])
  rect(p, WORK + 26, y - 27, 3, 2, '#dd453e')
  const spring = y - 27
  for (let b = spring - 10; b < y; b++)
    for (let a = cx - r; a <= cx + r; a++) {
      const u = (a - cx) / r
      if (b < spring && u * u + ((spring - b) / 10) ** 2 > 1) continue
      const seam = b > spring && (b - spring) % 8 === 0
      p.shade(
        a,
        b,
        c.pale,
        0.6 + u * 0.4 - (seam ? 0.2 : 0) - (Math.abs(u) > 0.95 ? 0.2 : 0)
      )
    }
  rect(p, cx - r, spring, r * 2 + 1, 1, c.pale[3])
  rect(p, cx, spring - 12, 1, 2, c.pale[1])
  rect(p, cx, spring - 13, 1, 1, '#ff5148')
}

// From the plant to today, by a rock halfway
function power(p, c) {
  const y = climb(2024)
  const x = WORK + 18
  poly(
    p,
    [
      [x - 11, y],
      [W, y],
      [W - 1, y + 5],
      [x + 3, y + 10],
      [x - 7, y + 5]
    ],
    (a, b) => soil(p, c, a, b, 0.2)
  )
  rect(p, x - 11, y, W - x + 11, 1, c.road[1])
  const top = y - 21
  for (const side of [-1, 1])
    line(
      p,
      [
        [x + side * 5, y - 1],
        [x + side, top + 6],
        [x + side, top]
      ],
      c.wire
    )
  for (const [a, b, half] of [
    [y - 5, y - 11, 3],
    [y - 11, y - 16, 2]
  ])
    for (const side of [-1, 1])
      line(
        p,
        [
          [x - side * half, a],
          [x + side * (half - 1), b]
        ],
        c.wire
      )
  for (const drop of [1, 6]) {
    rect(p, x - 5, top + drop, 11, 1, c.wire)
    for (const side of [-5, 5]) p.set(x + side, top + drop + 1, '#93ecff')
  }
  for (const [side, end] of [
    [-5, WORK + 4],
    [5, WORK + 27]
  ])
    line(
      p,
      curve(
        [x + side, top + 7],
        [x + side * 2.6, y + 14],
        [end, GROUND - 28],
        40
      ),
      c.wire
    )
}

function tower(p, c) {
  const y = today
  const x = WORK
  block(p, c.wall, x + 4, y - 15, 24, 15, 0.35)
  block(p, c.wall, x, y - 21, 8, 21, 0.5)
  merlons(p, x, y - 23, 8, c.wall[3])
  block(p, c.wall, x + 23, y - 19, 8, 19, 0.4)
  merlons(p, x + 23, y - 21, 8, c.wall[2])
  block(p, c.wall, x + 8, y - 27, 15, 27, 0.55)
  rect(p, x + 7, y - 28, 17, 2, c.wall[3])
  merlons(p, x + 7, y - 30, 17, c.wall[3])
  rect(p, x + 12, y - 10, 8, 10, c.wood[0])
  rect(p, x + 13, y - 9, 6, 9, LIGHT)
  rect(p, x + 15, y - 9, 1, 9, c.wood[1])
  for (const a of [11, 18]) pane(p, x + a, y - 22, 2, 4)
  for (const a of [3, 26]) for (const b of [16, 8]) pane(p, x + a, y - b, 2, 3)
  const [a, b] = [x + 8, 9]
  rect(p, a + 1, b, 20, 10, c.line)
  rect(p, a, b + 1, 22, 8, c.line)
  rect(p, a + 1, b + 1, 20, 8, '#f7f3e4')
  rect(p, a + 4, b + 10, 4, 2, c.line)
  rect(p, a + 5, b + 9, 2, 2, '#f7f3e4')
  for (const i of [4, 10, 16]) rect(p, a + i, b + 4, 2, 2, c.roof[2])
}

/** The whole world, climbing, for one palette. */
export function wayTall(palette, name) {
  const c = LOOK[name]
  const p = new Canvas(W, H)
  rock(p, c)
  power(p, c)
  plant(p, c)
  tower(p, c)
  terraces(p, c, GREEN[name])
  rooms(p, c, capOf(name))
  ladder(p, c)
  workshop(p, c)
  glow(p, WORK + 16, today - 4, 14, 10, LIGHT, 0.3)
  // Where the names go: one color, so they can be read
  rect(p, GARDEN, GROUND + 2, SHAFT - GARDEN, 13, c.name)
  rect(p, ROOMS, climb(degree.from) + 1, ROOMS_END - ROOMS, 14, c.name)
  for (let x = ROOMS + 1; x < W; x++)
    for (let y = GROUND + 3; y < BASE - 3 + noise(x / 7, 33) * 5; y++)
      if ((W - 1 - x) / 5 > bayer(x, y)) p.set(x, y, c.name)
  return p
}
