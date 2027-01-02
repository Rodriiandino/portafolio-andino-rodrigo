// A room for each study and course of Experience (src/components/Study.astro),
// pixel style: what was learned there. One under the other in a single image, in
// the order of src/data/study.js. The classic ones are in study-classic.mjs.
import { ROOM, ROOMS } from '../../src/data/study.js'
import { pixelStuff, moved, pixels } from './brush.mjs'
import { Canvas, hash, noise } from './canvas.mjs'
import { higher, jobs } from './jobs.mjs'
import { curve, ellipse, glow, line, rect, text } from './paint.mjs'
import { palettes } from './palettes.mjs'
import {
  GREEN,
  LIGHT,
  LOOK,
  board,
  books,
  breakers,
  bulb,
  capOf,
  database,
  desk,
  diploma,
  keys,
  lamp,
  leafy,
  pot,
  rack,
  screen,
  workbench
} from './props.mjs'

const { width: W, height: H, wall: WALL } = ROOM
const FLOOR = H - 2
// What hangs from the ceiling, and what joins them all
const LAMPS = [47, 103]
const CABLE = 142
const BLUE = '#6fb4ff'
const ORANGE = '#ff8f3c'
const MINT = '#5fd39a'
const PAPER = '#f7f3e4'

// Something on the wall, with its frame
function frame(p, c, x, y, w, h, color = PAPER) {
  rect(p, x, y, w, h, c.wood[1])
  rect(p, x + 1, y + 1, w - 2, h - 2, color)
}

const draw = {
  // The final thesis: from the documents, through their meaning, to the answer
  thesis(p, c, name) {
    books(p, c, 5, FLOOR, 24, 43)
    // What the machine sees of them: near, what means the same
    rect(p, 36, 7, 34, 22, c.pale[1])
    rect(p, 37, 8, 32, 20, '#07140f')
    const groups = [
      [44, 13, BLUE],
      [60, 14, ORANGE],
      [51, 23, c.screen]
    ]
    for (const [i, [x, y, color]] of groups.entries())
      for (let n = 0; n < 7; n++)
        p.set(
          x + (hash(n, i) - 0.5) * 11,
          y + (hash(n + 9, i) - 0.5) * 9,
          color
        )
    for (const [a, b] of [
      [30, 14],
      [30, 18],
      [30, 23]
    ])
      for (let x = a; x < 36; x += 2) p.set(x, b, c.cable)
    line(
      p,
      [
        [51, 23],
        [56, 19],
        [66, 25]
      ],
      PAPER
    )
    rect(p, 50, 22, 3, 3, PAPER)
    glow(p, 53, 18, 24, 18, c.screen, 0.2)
    // The agent, at its desk
    rect(p, 41, FLOOR - 13, 9, 7, c.pale[2])
    rect(p, 42, FLOOR - 12, 7, 4, '#07140f')
    for (const x of [43, 47]) rect(p, x, FLOOR - 11, 1, 2, c.screen)
    rect(p, 45, FLOOR - 15, 1, 2, c.pale[2])
    p.set(45, FLOOR - 16, ORANGE)
    rect(p, 42, FLOOR - 6, 7, 4, c.pale[1])
    rect(p, 40, FLOOR - 6, 1, 3, c.pale[1])
    rect(p, 50, FLOOR - 6, 1, 3, c.pale[1])
    for (const x of [43, 47]) rect(p, x, FLOOR - 2, 1, 2, c.pale[0])
    // The chat
    desk(p, c, 57, FLOOR, 34)
    screen(p, c, 63, FLOOR - 24, 24, 16, [
      [11, 0, 8, BLUE],
      [0, 2, 12],
      [0, 3, 9],
      [13, 4, 6, BLUE],
      [0, 5, 7]
    ])
    keys(p, c, 57, FLOOR)
    rack(p, c, 95, FLOOR, 4)
    // Passed with a 10
    frame(p, c, 112, 9, 21, 15)
    text(p, '10', 117, 13, c.roof[2])
    diploma(p, c, 118, FLOOR, capOf(name))
  },

  // Analysis, algorithms, data
  systems(p, c, name) {
    books(p, c, 5, FLOOR, 13, 25)
    board(p, c, 21, 8, 24)
    desk(p, c, 22, FLOOR, 44)
    screen(p, c, 25, FLOOR - 19, 17, 11, [
      [0, 0, 6],
      [2, 1, 8, BLUE],
      [2, 2, 5, ORANGE],
      [0, 3, 3]
    ])
    screen(p, c, 45, FLOOR - 19, 17, 11, [
      [0, 0, 9, BLUE],
      [0, 1, 4],
      [6, 1, 5],
      [2, 2, 8, LIGHT]
    ])
    keys(p, c, 31, FLOOR)
    keys(p, c, 50, FLOOR)
    // The board of the team: to do, doing, done
    frame(p, c, 53, 7, 32, 19)
    for (const x of [63, 74]) rect(p, x, 9, 1, 15, c.pale[1])
    for (const [x, y, color] of [
      [56, 10, ORANGE],
      [56, 15, LIGHT],
      [66, 10, BLUE],
      [77, 10, MINT],
      [77, 15, MINT],
      [77, 20, MINT]
    ])
      rect(p, x, y, 5, 4, color)
    // A tree, of the ones with data
    const nodes = [
      [120, 10],
      [113, 18],
      [127, 18],
      [109, 26],
      [117, 26],
      [131, 26]
    ]
    for (const [a, b] of [
      [0, 1],
      [0, 2],
      [1, 3],
      [1, 4],
      [2, 5]
    ])
      line(p, [nodes[a], nodes[b]], c.wall[3])
    nodes.forEach(([x, y], i) =>
      rect(p, x - 1, y - 1, 4, 4, [ORANGE, BLUE, BLUE, MINT, MINT, MINT][i])
    )
    database(p, c, 73, FLOOR, 13, 4)
    database(p, c, 90, FLOOR, 13, 3)
    leafy(p, GREEN[name], 126, FLOOR - 4, 14)
    pot(p, 123, FLOOR, 7)
  },

  // The workshop: panels, plans and coils. Under it, its earth rod
  electrical(p, c) {
    const y = FLOOR - 11
    breakers(p, c, 8, 11, 16, 22)
    // From the panel to every lamp
    rect(p, 15, 3, 1, 8, c.pale[2])
    rect(p, 15, 3, 116, 1, c.pale[2])
    // A house, as in the plans
    frame(p, c, 58, 8, 34, 20, '#1d4fa8')
    const ink = '#cfe6ff'
    rect(p, 61, 11, 28, 1, ink)
    rect(p, 61, 24, 28, 1, ink)
    for (const x of [61, 73, 88]) rect(p, x, 11, 1, 14, ink)
    rect(p, 73, 17, 9, 1, ink)
    rect(p, 73, 20, 1, 3, '#1d4fa8')
    for (const [x, b] of [
      [67, 15],
      [80, 14],
      [80, 21]
    ]) {
      rect(p, x - 1, b, 3, 1, LIGHT)
      rect(p, x, b - 1, 1, 3, LIGHT)
    }
    workbench(p, c, 30, y, 30)
    // A motor, with its shaft
    rect(p, 73, y - 12, 18, 11, (a, b) =>
      p.shade(a, b, c.pale, 0.85 - (b - y + 12) / 14)
    )
    for (let x = 76; x < 89; x += 3) rect(p, x, y - 11, 1, 9, c.pale[0])
    rect(p, 91, y - 8, 4, 3, c.pale[3])
    rect(p, 75, y - 15, 8, 3, c.wall[3])
    for (const x of [74, 87]) rect(p, x, y - 1, 3, 1, c.line)
    // A pole, to climb
    rect(p, 118, 7, 3, y - 7, c.wood[0])
    rect(p, 119, 7, 1, y - 7, c.wood[1])
    for (const [b, half] of [
      [12, 11],
      [19, 8]
    ]) {
      rect(p, 119 - half, b, half * 2 + 1, 2, c.wood[1])
      for (const x of [-half, half]) rect(p, 119 + x, b - 3, 1, 3, '#93ecff')
    }
    rect(p, 0, y, W, 2, c.wall[1])
    rect(p, 0, y, W, 1, c.wall[2])
    rect(p, 0, y + 2, W, H - y - 2, (x, b) =>
      p.shade(x, b, c.soil, 0.6 + (noise(x / 14, b / 4) - 0.5) * 0.8)
    )
    rect(p, 15, 33, 1, 14, '#d98a4a')
    for (const [i, half] of [5, 3, 1].entries())
      rect(p, 15 - half, 47 + i * 3, half * 2 + 1, 1, '#d98a4a')
  },

  // 330 hours of servers, coffee and cloud
  backend(p, c, name) {
    for (const [i, x] of [6, 20].entries()) rack(p, c, x, FLOOR, i * 7 + 3, 8)
    // The cloud, through the window
    frame(p, c, 53, 7, 36, 21, c.lake[0])
    for (const [x, y, rx, ry] of [
      [65, 20, 6, 4],
      [72, 17, 7, 6],
      [79, 20, 5, 4]
    ])
      ellipse(p, x, y, rx, ry, (u, v) => (v > 0.5 ? c.pale[2] : PAPER))
    for (const x of [68, 72, 76]) rect(p, x, 21, 1, 3, c.cable)
    line(
      p,
      [
        [72, 28],
        [72, 31],
        [38, 31],
        [38, 20],
        [32, 20]
      ],
      c.cable
    )
    desk(p, c, 44, FLOOR, 46)
    screen(p, c, 49, FLOOR - 19, 20, 11, [
      [0, 0, 7, ORANGE],
      [2, 1, 10],
      [4, 2, 8, BLUE],
      [0, 3, 2]
    ])
    keys(p, c, 72, FLOOR)
    // Coffee, as it comes with Java
    const mug = 80
    rect(p, mug, FLOOR - 14, 7, 7, c.roof[2])
    rect(p, mug, FLOOR - 14, 7, 1, PAPER)
    rect(p, mug + 7, FLOOR - 13, 2, 1, c.roof[2])
    rect(p, mug + 8, FLOOR - 13, 1, 4, c.roof[2])
    rect(p, mug + 7, FLOOR - 10, 2, 1, c.roof[2])
    for (const [x, y] of [
      [1, 17],
      [2, 18],
      [1, 19],
      [4, 17],
      [5, 18],
      [4, 19],
      [5, 20]
    ])
      p.set(mug + x, FLOOR - y, PAPER)
    database(p, c, 96, FLOOR, 14, 4)
    ellipse(p, 122, 16, 8, 8, (u, v) =>
      u * u + v * v > 0.72 ? c.wood[1] : PAPER
    )
    rect(p, 122, 11, 1, 6, c.line)
    rect(p, 122, 16, 4, 1, c.line)
    leafy(p, GREEN[name], 123, FLOOR - 4, 13)
    pot(p, 120, FLOOR, 7)
  },

  // Data, and the snake that reads it
  data(p, c, name) {
    // Bars and their trend
    rect(p, 6, 8, 38, 26, c.pale[1])
    rect(p, 7, 9, 36, 24, '#07140f')
    ;[6, 10, 8, 14, 12, 18].forEach((tall, i) =>
      rect(
        p,
        10 + i * 5,
        31 - tall,
        3,
        tall,
        [BLUE, BLUE, BLUE, MINT, MINT, ORANGE][i]
      )
    )
    line(
      p,
      [
        [10, 22],
        [17, 18],
        [23, 20],
        [31, 13],
        [40, 11]
      ],
      LIGHT
    )
    glow(p, 25, 21, 26, 18, c.screen, 0.18)
    // Points, and the line that explains them
    frame(p, c, 57, 7, 34, 22)
    rect(p, 60, 9, 1, 17, c.line)
    rect(p, 60, 25, 28, 1, c.line)
    for (let i = 0; i < 18; i++) {
      const x = 63 + hash(i, 4) * 23
      const y = 24 - ((x - 60) / 28) * 14 + (hash(i, 6) - 0.5) * 8
      p.set(x, Math.max(9, Math.min(23, y)), i % 3 ? '#2f7fd0' : c.roof[3])
    }
    line(
      p,
      [
        [62, 23],
        [87, 11]
      ],
      c.roof[2]
    )
    // The notebook
    desk(p, c, 10, FLOOR, 34)
    rect(p, 16, FLOOR - 9, 14, 2, c.pale[2])
    books(p, c, 32, FLOOR - 7, 9, 7)
    desk(p, c, 50, FLOOR, 44)
    screen(p, c, 55, FLOOR - 20, 22, 12, [
      [0, 0, 3, ORANGE],
      [5, 0, 10],
      [0, 1, 3, ORANGE],
      [5, 1, 7, BLUE],
      [5, 2, 12, LIGHT],
      [5, 3, 9, BLUE]
    ])
    keys(p, c, 80, FLOOR)
    database(p, c, 98, FLOOR, 12, 2)
    // Python
    const [dark, mid, bright] = GREEN[name]
    const body = [
      ...curve([136, FLOOR - 2], [106, FLOOR - 1], [117, FLOOR - 7]),
      ...curve([117, FLOOR - 7], [140, FLOOR - 8], [130, FLOOR - 14]),
      ...curve([130, FLOOR - 14], [112, FLOOR - 16], [119, FLOOR - 27])
    ]
    line(p, body, dark, 5)
    line(p, body, mid, 3)
    body.forEach(
      ([x, y], i) => i % 6 === 0 && rect(p, x - 1, y - 1, 2, 2, LIGHT)
    )
    rect(p, 114, FLOOR - 32, 10, 6, dark)
    rect(p, 115, FLOOR - 31, 8, 4, bright)
    rect(p, 117, FLOOR - 31, 2, 2, c.line)
    rect(p, 111, FLOOR - 28, 3, 1, '#ff5148')
  }
}

// Over the rooms with the longest texts. `y` is where the room itself starts
const above = {
  thesis(p, c, name, y) {
    // The library goes on up to the ceiling, with its ladder
    for (let b = y + 11; b > 0; b -= 42) books(p, c, 5, b + 1, 24, 43)
    for (const x of [30, 36]) rect(p, x, 0, 1, y + FLOOR, c.wood[1])
    for (let b = 3; b < y + FLOOR; b += 5) rect(p, 31, b, 5, 1, c.wood[1])
    sky(p, c, name, y)
    shelf(p, c, y - 14)
    books(p, c, 112, y - 14, 15, 7)
    rect(p, 130, y - 19, 5, 5, c.roof[2])
    rect(p, 131, y - 21, 3, 2, LIGHT)
  },
  systems(p, c, name, y) {
    // Its own title
    frame(p, c, 9, y - 38, 28, 21)
    rect(p, 14, y - 34, 18, 1, c.line)
    rect(p, 12, y - 30, 22, 1, c.pale[1])
    rect(p, 12, y - 27, 15, 1, c.pale[1])
    rect(p, 29, y - 26, 4, 4, c.roof[2])
    rect(p, 30, y - 22, 1, 3, c.roof[2])
    rect(p, 32, y - 22, 1, 3, c.roof[2])
    sky(p, c, name, y)
    shelf(p, c, y - 14)
    leafy(p, GREEN[name], 116, y - 18, 9)
    pot(p, 114, y - 14)
    books(p, c, 122, y - 14, 13, 7)
  }
}

const shelf = (p, c, y) => {
  rect(p, 109, y, 29, 2, c.wood[1])
  for (const x of [113, 133]) rect(p, x, y + 2, 1, 3, c.wood[0])
}

// The window, between both lamps, with what is outside in each palette
function sky(p, c, name, y) {
  const { sky, moon, far } = palettes[name]
  const [cx, r, top] = [75, 18, y - 34]
  const inside = (x, b, grow) =>
    b < top
      ? (x - cx) ** 2 + (b - top) ** 2 <= (r + grow) ** 2
      : Math.abs(x - cx) <= r + grow && b <= y - 8 + grow
  for (let b = top - r - 2; b <= y - 6; b++)
    for (let x = cx - r - 2; x <= cx + r + 2; x++) {
      if (!inside(x, b, 2)) continue
      if (!inside(x, b, 0)) {
        p.set(x, b, c.wall[inside(x, b, 1) ? 2 : 3])
        continue
      }
      const hill = y - 16 - noise(x / 7, 31) * 9
      if (b > hill) p.set(x, b, far)
      else p.shade(x, b, sky, (b - top + r) / (r * 2 + 14))
      const dot = hash(x, b) > 0.985 && b < y - 34
      if (dot && name !== 'dawn') p.set(x, b, '#ffffff')
    }
  ellipse(p, cx + 6, top - 3, 6, 6, (u, v, x, b) =>
    p.shade(x, b, moon, 0.7 - u * 0.4 - v * 0.3)
  )
  for (let b = top - r; b <= y - 8; b++) p.set(cx, b, c.wall[2])
  rect(p, cx - r, top + 1, r * 2 + 1, 1, c.wall[2])
  rect(p, cx - r - 4, y - 7, r * 2 + 9, 2, c.wall[3])
}

const mod = (a, b) => ((a % b) + b) % b

function room(c, name, scene) {
  // The wall, with its lights on, from the next floor down
  const p = new Canvas(W, WALL)
  const ceiling = WALL - H
  const workshop = scene === 'electrical'
  for (let y = 0; y < WALL; y++) {
    const row = y - WALL + 2
    for (let x = 0; x < W; x++) {
      const joint = (x + (mod(row, 10) < 5 ? 0 : 5)) % 10 === 0
      p.set(x, y, c.room[joint || mod(row, 5) === 0 ? 0 : 1])
    }
  }
  for (const x of LAMPS)
    if (workshop) bulb(p, c, x, ceiling + 4, 4)
    else {
      rect(p, x, 0, 1, ceiling + 2, c.line)
      lamp(p, c, x, ceiling + 2, 1.3)
    }

  above[scene]?.(p, c, name, ceiling)
  if (higher[scene]) {
    if (higher[scene].window) sky(p, c, name, ceiling)
    higher[scene](pixels(moved(p, 0, ceiling)), {
      ...pixelStuff(c),
      pixel: true
    })
  }

  // And what is in it
  const inside = new Canvas(W, H)
  p.data.copy(inside.data, 0, ceiling * W * 4)
  if (jobs[scene])
    jobs[scene](pixels(inside), { ...pixelStuff(c), pixel: true })
  else draw[scene](inside, c, name)
  if (!workshop) {
    rect(inside, 0, FLOOR, W, 2, c.wall[1])
    rect(inside, 0, FLOOR, W, 1, c.wall[2])
  }
  inside.data.copy(p.data, ceiling * W * 4)
  rect(p, CABLE - 2, 0, 5, WALL, c.line)
  rect(p, CABLE - 1, 0, 2, WALL, c.cable)
  return p
}

/** Every room, one under the other, for one palette. */
export function study(palette, name) {
  const p = new Canvas(W, WALL * ROOMS.length)
  ROOMS.forEach((scene, i) =>
    room(LOOK[name], name, scene).data.copy(p.data, i * W * WALL * 4)
  )
  return p
}
