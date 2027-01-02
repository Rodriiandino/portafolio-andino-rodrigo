// The way of the Experience section (src/components/Way.astro), pixel style: one
// world with three floors. Over the road, the places and the power line that
// joins them; on the ground, the nursery; under it, the room of the degree, whose
// cable feeds the tower of today. Where each thing goes comes from the dates in
// src/data/way.js. The classic one is in way-classic.mjs.
import { WORLD, at, meanwhile, places } from '../../src/data/way.js'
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
  tree
} from './props.mjs'

const { width: W, height: H, road: ROAD } = WORLD
const [, plantAt, towerAt] = places.map(({ from }) => from && at(from))
const [nursery, degree] = meanwhile.map(({ from, to }) => [at(from), at(to)])

/* Over the road */

// The hills of the valley and the lake the plant stands by
function valley(p, c) {
  const far = x => ROAD - 13 - noise(x / 34, 3) * 13 - noise(x / 9, 8) * 2
  const near = x => ROAD - 3 - noise(x / 17, 4) * 9
  const [from, to] = [plantAt + 44, towerAt + 20]
  for (let x = 0; x < W; x++) {
    // Nothing ends in a straight cut
    const edge = Math.min(x, W - 1 - x) / 26
    for (let y = Math.floor(far(x)); y < ROAD; y++)
      if (edge > bayer(x, y)) p.set(x, y, c.hills[0])
    const shore = Math.min(x - from, to - x)
    if (shore > 0)
      for (let y = ROAD - 9 + (shore < 6 ? 6 - shore : 0); y < ROAD; y++) {
        const shine = noise(x / 5, y * 1.9 + 20)
        p.set(x, y, c.lake[shine > 0.78 ? 2 : shine > 0.5 ? 1 : 0])
      }
    else
      for (let y = Math.floor(near(x)); y < ROAD; y++)
        if (edge > bayer(x, y)) p.set(x, y, c.hills[1])
  }
  for (let i = 0; i < 52; i++) {
    const x = Math.floor(i * 7.7 + hash(i, 5) * 6)
    if (x < 8 || x > W - 10) continue
    const water = x > from - 3 && x < to + 3
    const tall = Math.floor(6 + hash(i, 6) * (water ? 5 : 12))
    const foot = water ? ROAD - 8 : ROAD
    for (let j = 0; j < tall; j++) {
      const half = Math.floor((j % 4) * 0.5 + j * 0.18)
      rect(p, x - half, foot - tall + j, half * 2 + 1, 1, c.hills[1])
    }
  }
}

// From the pole of the technical school to the tower of today
function power(p, c) {
  const y = ROAD
  const tops = [
    [1, y - 40],
    [76, y - 34],
    ...[0.3, 0.6, 0.86].map(t => [
      Math.round(plantAt + 40 + (towerAt - plantAt - 40) * t),
      y - 41
    ]),
    [towerAt + 10, y - 30]
  ]
  for (let i = 1; i < tops.length; i++)
    for (const drop of [0, 6]) {
      const [[x1, y1], [x2, y2]] = [tops[i - 1], tops[i]]
      const sag = Math.max(y1, y2) + drop + (x2 - x1) * 0.13
      line(
        p,
        curve([x1, y1 + drop], [(x1 + x2) / 2, sag], [x2, y2 + drop]),
        c.wire
      )
    }
  for (const [x, top] of tops.slice(2, -1)) {
    // A pylon
    line(
      p,
      [
        [x - 6, y - 1],
        [x - 1, top + 8],
        [x - 1, top]
      ],
      c.wire
    )
    line(
      p,
      [
        [x + 6, y - 1],
        [x + 1, top + 8],
        [x + 1, top]
      ],
      c.wire
    )
    for (const [a, b, half] of [
      [y - 9, y - 19, 4],
      [y - 19, y - 28, 2]
    ]) {
      line(
        p,
        [
          [x - half, a],
          [x + half - 1, b]
        ],
        c.wire
      )
      line(
        p,
        [
          [x + half, a],
          [x - half + 1, b]
        ],
        c.wire
      )
    }
    for (const drop of [0, 6]) {
      rect(p, x - 5, top + drop, 11, 1, c.wire)
      for (const side of [-5, 5]) p.set(x + side, top + drop + 1, '#93ecff')
    }
  }
  // The pole of the corner
  rect(p, 75, y - 37, 2, 37, c.wood[0])
  rect(p, 76, y - 36, 1, 36, c.wood[1])
  rect(p, 71, y - 34, 10, 1, c.wood[1])
}

// The technical school: a workshop and its pole
function school(p, c) {
  const y = ROAD
  block(p, c.wall, 14, y - 18, 40, 18)
  // Roof with skylights, as in a workshop
  for (const [i, x] of [14, 27, 40].entries())
    poly(
      p,
      [
        [x - 1, y - 17],
        [x + 3, y - 28],
        [x + 14, y - 17]
      ],
      (a, b) =>
        p.shade(a, b, c.roof, 0.2 + i * 0.1 + (a - x) / 26 - (b % 3 ? 0 : 0.2))
    )
  for (const x of [14, 27, 40]) {
    rect(p, x + 3, y - 24, 1, 6, LIGHT)
    rect(p, x + 4, y - 22, 1, 4, LIGHT)
  }
  rect(p, 13, y - 18, 42, 1, c.line)
  // A door wide open, a bench and a lamp inside
  rect(p, 19, y - 13, 14, 13, c.wood[0])
  rect(p, 20, y - 12, 12, 12, LIGHT)
  rect(p, 22, y - 5, 8, 1, c.wood[0])
  rect(p, 23, y - 4, 1, 4, c.wood[0])
  rect(p, 28, y - 4, 1, 4, c.wood[0])
  rect(p, 24, y - 7, 3, 2, c.roof[2])
  rect(p, 26, y - 12, 1, 3, c.wood[0])
  pane(p, 38, y - 13, 5, 5)
  pane(p, 46, y - 13, 5, 5)
  rect(p, 40, y - 13, 1, 5, c.wood[1])
  rect(p, 48, y - 13, 1, 5, c.wood[1])
  // The bolt over the door
  for (const [a, b, w] of [
    [26, 17, 2],
    [25, 16, 3],
    [26, 15, 1]
  ])
    rect(p, a, y - b, w, 1, '#ffe08a')
  // Pole, crossarm and the cable down to the roof
  for (const from of [1, 9])
    line(p, curve([from, y - 40], [13, y - 26], [18, y - 27]), c.wire)
  rect(p, 4, y - 44, 2, 44, c.wood[0])
  rect(p, 5, y - 43, 1, 43, c.wood[1])
  rect(p, 0, y - 39, 11, 1, c.wood[1])
  for (const x of [1, 9]) rect(p, x, y - 42, 1, 3, '#93ecff')
}

// The nuclear plant: reactor, turbine hall and chimney
function plant(p, c) {
  const y = ROAD
  const left = plantAt
  const [cx, r] = [left + 15, 14]
  block(p, c.wall, left + 26, y - 19, 26, 19)
  rect(p, left + 26, y - 19, 26, 1, c.wall[3])
  for (let i = 0; i < 4; i++) {
    pane(p, left + 31 + i * 5, y - 14, 2, 3)
    if (i !== 1) pane(p, left + 31 + i * 5, y - 7, 2, 3)
  }
  rect(p, left + 45, y - 34, 3, 16, c.pale[1])
  rect(p, left + 47, y - 34, 1, 16, c.pale[3])
  for (const b of [32, 27]) rect(p, left + 45, y - b, 3, 2, '#dd453e')
  const spring = y - 29
  for (let b = y - 41; b < y; b++)
    for (let a = cx - r; a <= cx + r; a++) {
      const u = (a - cx) / r
      if (b < spring && u * u + ((spring - b) / 12) ** 2 > 1) continue
      const seam = b > spring && (b - spring) % 8 === 0
      p.shade(
        a,
        b,
        c.pale,
        0.6 + u * 0.4 - (seam ? 0.2 : 0) - (Math.abs(u) > 0.95 ? 0.2 : 0)
      )
    }
  rect(p, cx - r, spring, r * 2 + 1, 1, c.pale[3])
  rect(p, cx, y - 44, 1, 3, c.pale[1])
  rect(p, cx, y - 45, 1, 1, '#ff5148')
}

// Today: a keep with its towers, and someone talking
function tower(p, c) {
  const y = ROAD
  const x = towerAt
  block(p, c.wall, x, y - 17, 42, 17, 0.35)
  merlons(p, x, y - 19, 42, c.wall[1])
  block(p, c.wall, x - 1, y - 24, 9, 24, 0.5)
  merlons(p, x - 1, y - 26, 9, c.wall[3])
  block(p, c.wall, x + 34, y - 22, 9, 22, 0.4)
  merlons(p, x + 34, y - 24, 9, c.wall[2])
  block(p, c.wall, x + 11, y - 30, 20, 30, 0.55)
  rect(p, x + 10, y - 31, 22, 2, c.wall[3])
  merlons(p, x + 10, y - 33, 22, c.wall[3])
  rect(p, x + 17, y - 11, 8, 11, c.wood[0])
  rect(p, x + 18, y - 10, 6, 10, LIGHT)
  rect(p, x + 20, y - 10, 1, 10, c.wood[1])
  for (const [a, b] of [
    [15, 25],
    [25, 25],
    [15, 18],
    [25, 18]
  ])
    pane(p, x + a, y - b, 2, 4)
  for (const a of [2, 37]) {
    pane(p, x + a, y - 19, 2, 4)
    pane(p, x + a, y - 10, 2, 3)
  }
  // The bubble
  const [a, b] = [x + 17, 2]
  rect(p, a + 1, b, 22, 12, c.line)
  rect(p, a, b + 1, 24, 10, c.line)
  rect(p, a + 1, b + 1, 22, 10, '#f7f3e4')
  rect(p, a + 4, b + 12, 5, 2, c.line)
  rect(p, a + 5, b + 11, 3, 2, '#f7f3e4')
  rect(p, a + 4, b + 14, 3, 1, c.line)
  for (const i of [5, 11, 17]) rect(p, a + i, b + 5, 2, 2, c.roof[2])
}

/* The ground */

function ground(p, c, green) {
  rect(p, 0, ROAD, W, 1, c.road[1])
  rect(p, 0, ROAD + 1, W, WORLD.vivero - ROAD - 1, c.road[0])
  // Wild grass by the road, before and after the nursery
  const wild = WORLD.viveroName - 6
  for (let y = WORLD.vivero; y < wild + 5; y++)
    for (let x = 0; x < W; x++) {
      if (y > wild + noise(x / 7, 33) * 5) continue
      p.shade(x, y, c.field, 0.42 + (noise(x / 6, y / 2) - 0.5) * 0.7)
    }
  // And under it, down to an end of loose rock
  for (let y = wild; y < H; y++)
    for (let x = 0; x < W; x++) {
      const edge = Math.min(x, W - 1 - x)
      const end = WORLD.end + noise(x / 9, 40) * 6 - Math.max(0, 9 - edge)
      if (y > end || y <= wild + noise(x / 7, 33) * 5) continue
      const vein = noise(x / 16, y / 5 + 60)
      p.shade(
        x,
        y,
        c.soil,
        0.62 - (y - WORLD.vivero) / 150 + (vein - 0.5) * 0.6
      )
    }
  for (let i = 0; i < 46; i++) {
    const x = 6 + hash(i, 71) * (W - 14)
    const y = wild + 9 + hash(i, 72) * (WORLD.end - wild - 14)
    const w = 2 + Math.floor(hash(i, 73) * 4)
    rect(p, x, y, w, 2, c.soil[2])
    rect(p, x, y + 2, w, 1, c.soil[0])
  }
  for (let i = 0; i < 60; i++) {
    const x = Math.floor(2 + hash(i, 75) * (W - 4))
    const y = Math.floor(WORLD.vivero + 4 + hash(i, 76) * 13)
    const tall = 2 + Math.floor(hash(i, 77) * 3)
    for (const a of [-1, 0, 1])
      rect(
        p,
        x + a,
        y - tall + Math.abs(a),
        1,
        tall - Math.abs(a),
        green[a + 1]
      )
  }
  // The earth rod of the school: what every installation starts with
  rect(p, 5, ROAD + 1, 1, 42, '#d98a4a')
  rect(p, 4, ROAD + 1, 1, 42, '#8a4c2c')
  for (const [i, half] of [6, 4, 2].entries())
    rect(p, 5 - half, WORLD.viveroName + 9 + i * 2, half * 2 + 1, 1, '#d98a4a')
}

// The nursery: greenhouses, trees and rows of plants, all along its years
function garden(p, c, green) {
  const [from, to] = nursery
  const [dark, mid] = green
  const floor = WORLD.viveroName
  // Grass, with the marks of the rows
  for (let y = WORLD.vivero; y < floor; y++)
    for (let x = from; x < to; x++) {
      const row = (y - WORLD.vivero) % 8 > 5 ? 0.25 : 0
      p.shade(x, y, c.field, 0.55 - row + (noise(x / 6, y / 2) - 0.5) * 0.7)
    }

  // At the back
  const back = WORLD.vivero + 11
  const houses = [
    [from + 58, 34],
    [from + 128, 34],
    [from + 189, 27]
  ]
  const free = (x, room = 4) =>
    houses.every(([a, w]) => x < a - room || x > a + w + room)
  for (let x = from + 5, i = 0; x < to - 5; i++) {
    if (free(x, 6)) {
      const kind = hash(i, 91)
      if (kind > 0.62)
        tree(p, c, green, x, back, 10, hash(i, 92) > 0.5 ? '#ff8f3c' : null)
      else if (kind > 0.3) leafy(p, green, x, back, 9)
      else bush(p, green, x, back, 3, PETALS[i % 5])
    }
    x += 6 + Math.floor(hash(i, 93) * 4)
  }
  for (const [x, w] of houses) greenhouse(p, c, green, x, back + 2, w, 12)

  // In front, larger and closer together
  for (let x = from + 3, i = 0; x < to - 3; i++) {
    const kind = hash(i, 81)
    const y = floor - (i % 2)
    if (kind > 0.84) {
      leafy(p, green, x + 2, y - 3, 10)
      pot(p, x, y)
      x += 3
    } else if (kind > 0.62)
      leafy(p, green, x, y, 7 + Math.floor(hash(i, 82) * 6))
    else if (kind > 0.36) bush(p, green, x + 1, y, 4, PETALS[(i * 3) % 5])
    else flower(p, green, x, y, 5 + Math.floor(hash(i, 83) * 4), PETALS[i % 5])
    x += 5 + Math.floor(hash(i, 84) * 3)
  }
  // Grass over the edge
  for (let x = from; x < to; x++)
    rect(
      p,
      x,
      floor - 1 - (hash(x, 85) > 0.6),
      1,
      2,
      hash(x, 86) > 0.5 ? mid : dark
    )
}

/* Under the ground */

// The degree: from the first books to the diploma, with a cable up to the tower
function room(p, c, { cap }) {
  const [from, to] = degree
  const top = WORLD.carrera
  const floor = WORLD.carreraName
  for (let y = top; y < floor; y++)
    for (let x = from; x < to; x++) {
      const brick =
        (y - top) % 5 === 0 || (x + ((y - top) % 10 < 5 ? 0 : 5)) % 10 === 0
      p.shade(x, y, c.room, (brick ? 0.16 : 0.42) + ((y - top) / 25) * 0.22)
    }
  rect(p, from, top - 1, to - from, 1, c.soil[2])
  rect(p, from, floor - 1, to - from, 1, c.wall[1])
  for (const x of [from, to - 2]) rect(p, x, top, 2, floor - top, c.wall[1])

  // The cable along the roof, with a lamp every now and then
  const shaft = towerAt + 21
  const cable = (x, y, w, h) => {
    rect(p, x, y, w, h, c.cable)
  }
  for (let x = from + 26; x < to - 20; x += 38) {
    lamp(p, c, x, top + 2)
  }

  const y = floor - 1
  // In its order: study, code, data, systems
  books(p, c, from + 5, y, 15, 19)
  desk(p, c, from + 26, y, 24)
  screen(p, c, from + 32, y - 17, 14, 9, [
    [0, 0, 2],
    [3, 0, 4],
    [0, 1, 1],
    [2, 1, 6, LIGHT]
  ])
  keys(p, c, from + 28, y)
  board(p, c, from + 57, top + 4, 24)
  database(p, c, from + 89, y, 11, 3)
  desk(p, c, from + 108, y, 38)
  screen(p, c, from + 111, y - 18, 15, 10, [
    [0, 0, 5],
    [2, 1, 7, '#6fb4ff'],
    [2, 2, 4, LIGHT]
  ])
  screen(p, c, from + 128, y - 18, 15, 10, [
    [0, 0, 8, '#6fb4ff'],
    [0, 1, 3],
    [4, 1, 5],
    [0, 2, 6, '#ff8f3c']
  ])
  keys(p, c, from + 118, y)
  books(p, c, from + 152, y, 9, 13)
  const racks = [shaft - 20, shaft - 7, shaft + 6]
  racks.forEach((x, i) => rack(p, c, x, y, i * 7 + 2))

  // Up through the ground, to the door of the tower
  rect(p, shaft - 3, WORLD.vivero, 6, top - WORLD.vivero + 1, c.line)
  rect(p, shaft - 3, WORLD.vivero, 1, top - WORLD.vivero, c.wall[1])
  rect(p, shaft + 2, WORLD.vivero, 1, top - WORLD.vivero, c.wall[1])
  cable(shaft - 1, ROAD + 1, 2, y - 20 - ROAD)
  glow(p, shaft, (WORLD.vivero + top) / 2, 9, 24, c.cable, 0.3)
  cable(from + 39, top + 1, shaft - from - 39, 1)
  for (const x of [from + 39, from + 94, from + 118, from + 135])
    cable(x, top + 1, 1, x === from + 94 ? 7 : 5)

  diploma(p, c, to - 15, y, cap)
}

/** The whole world, for one palette. */
export function way(palette, name) {
  const c = LOOK[name]
  const p = new Canvas(W, H)
  valley(p, c)
  power(p, c)
  school(p, c)
  plant(p, c)
  tower(p, c)
  ground(p, c, GREEN[name])
  room(p, c, {
    cap: capOf(name)
  })
  // Where the names go: one color, so they can be read
  for (const [top, [from, to]] of [
    [WORLD.viveroName, nursery],
    [WORLD.carreraName, degree]
  ])
    rect(p, from, top, to - from, 11, c.name)
  garden(p, c, GREEN[name])
  return p
}

/** The traveler: two steps of its walk and two of its climb. */
export const WALKER = { width: 18, height: 24 }
export function walker(palette, name) {
  const { width, height } = WALKER
  const p = new Canvas(width * 4, height)
  const { blade } = palette
  // Lighter than in the landscapes: here there is no sky behind
  const cloak =
    name === 'blood' ? '#c98f7d' : palette.stars ? palette.cape : palette.cloak
  const rim = palette.stars ? palette.sky[5] : palette.sky[1]
  for (const step of [0, 1]) {
    const x = step * width
    const y = height - step
    rect(p, x + 4, y - 17, 4, 5, cloak)
    rect(p, x + 3, y - 16, 5, 3, cloak)
    rect(p, x + 3, y - 12, 7, 4, cloak)
    rect(p, x + 2 - step, y - 8, 8 + step, 6, cloak)
    rect(p, x + 3 + step, height - 2, 2, 2, cloak)
    rect(p, x + 7 - step, height - 2, 2, 2, cloak)
    for (const [a, b, h] of [
      [8, 16, 3],
      [9, 12, 3],
      [10, 8, 6]
    ])
      rect(p, x + a, y - b, 1, h, rim)
    rect(p, x + 11, y - 9, 1, 3, '#b9c3d6')
    for (let i = 0; i < 12; i++) {
      const a = x + 11 + Math.round(i * 0.3)
      rect(p, a, y - 10 - i, 2, 1, blade)
      if (palette.stars) rect(p, a, y - 10 - i, 1, 1, '#ffffff')
    }
  }
  // From behind, an arm and a leg higher than the others
  for (const step of [0, 1]) {
    const x = (step + 2) * width + 4
    const y = height - 19
    for (const side of [0, 1]) {
      const up = side === step
      rect(p, x + side * 8, y + (up ? 1 : 5), 2, up ? 7 : 4, cloak)
      p.set(x + side * 8 + side, y + (up ? 1 : 5), '#e0b48f')
      rect(p, x + 2 + side * 4, y + 15, 2, up ? 2 : 4, cloak)
    }
    rect(p, x + 3, y, 4, 1, cloak)
    rect(p, x + 2, y + 1, 6, 5, cloak)
    rect(p, x + 1, y + 6, 8, 10, cloak)
    rect(p, x + 1, y + 6, 1, 10, rim)
    rect(p, x + 2, y + 1, 1, 5, rim)
    for (let i = 0; i < 11; i++)
      rect(
        p,
        x + 7 - Math.round(i * 0.5),
        y + 4 + i,
        1,
        1,
        i < 3 ? '#b9c3d6' : blade
      )
  }
  return p
}
