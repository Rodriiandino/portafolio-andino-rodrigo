// The wide scenes of the Skills section, one under the other in the order of
// src/data/tower.js, and the bird that goes over the first one. What matters is
// between 20 and 180: on a phone the rest is out.
import { STAGE, STAGES } from '../../src/data/tower.js'
import {
  BLUE,
  CLAY,
  GREEN,
  MINT,
  ORANGE,
  PINK,
  PURPLE,
  RED,
  YELLOW,
  crate,
  flame,
  flat,
  flatStuff,
  letter,
  pixelStuff,
  pixels,
  robot,
  tick,
  up
} from './brush.mjs'
import { Canvas, bayer, hash } from './canvas.mjs'
import { LOOK as FLAT } from './flat.mjs'
import { rect } from './paint.mjs'
import { LIGHT, LOOK } from './props.mjs'

const { width: W, height: H, frames: FRAMES } = STAGE
const FLOOR = H - 2

// A tower with its battlements
function keep(b, m, x, y, w, windows = []) {
  b.box(x, y, w, FLOOR - y, m.stone)
  for (let a = 0; a < w; a += 4) b.box(x + a, y - 2, 2, 2, m.stone[2])
  b.box(x, y + 2, w, 1, m.stone[0])
  for (const [a, c] of windows) b.box(x + a, c, 2, 4, LIGHT, 1)
}

function flag(b, x, y, color, f) {
  b.box(x, y, 1, 9, '#8d99b8')
  b.poly(
    [
      [x + 1, y],
      [x + 9, y + 1 + (f % 2)],
      [x + 6, y + 2.5],
      [x + 9, y + 4 + (f % 2)],
      [x + 1, y + 5]
    ],
    color
  )
}

const draw = {
  // Someone writes, the castle answers, and the shops are next door
  trip(b, m, f) {
    for (const [x, rx, ry] of [
      [8, 34, 13],
      [66, 30, 9],
      [136, 30, 10],
      [192, 30, 14]
    ])
      b.oval(x, FLOOR + 2, rx, ry, m.hill)
    // The loft where the messages arrive, with a hole for each network
    b.poly(
      [
        [25, 15],
        [40, 4],
        [55, 15]
      ],
      m.cloth
    )
    b.box(28, 15, 24, 21, m.stone)
    b.box(26, 14, 28, 2, m.wood)
    for (const [x, y, color] of [
      [31, 18, GREEN],
      [42, 18, PINK],
      [31, 27, BLUE],
      [42, 27, PURPLE]
    ]) {
      b.box(x, y, 7, 7, m.dark, 2)
      b.oval(x + 3, y + 4, 2, 2, color)
      b.box(x + 4, y + 3, 1, 1, m.dark)
      b.box(x + 5, y + 4, 2, 1, LIGHT)
      b.box(x - 1, y + 7, 9, 1, m.wood[2])
    }
    for (const x of [31, 47]) b.box(x, 36, 2, 8, m.wood[0])
    b.line(
      [
        [32, 43],
        [48, 37]
      ],
      m.wood[0]
    )
    // The castle. In its heart, the one that thinks the answer
    keep(b, m, 74, 20, 11, [
      [4, 25],
      [4, 34]
    ])
    keep(b, m, 116, 20, 11, [
      [5, 25],
      [5, 34]
    ])
    b.box(83, 26, 34, 18, m.stone)
    for (let a = 0; a < 34; a += 4) b.box(83 + a, 24, 2, 2, m.stone[2])
    keep(b, m, 91, 9, 19)
    flag(b, 100, 0, RED, f)
    b.glow(100, 18, 14 + up[f] * 2, 13 + up[f] * 2, m.screen, 0.55)
    b.oval(100, 18, 6, 6, m.dark)
    b.oval(100, 18, 4.5, 4.5, MINT)
    b.poly(
      [
        [100.5, 13],
        [102, 17],
        [106, 18.5],
        [102, 20],
        [100.5, 24],
        [99, 20],
        [95, 18.5],
        [99, 17]
      ],
      m.paper
    )
    b.oval(100, 35, 5, 5, m.dark)
    b.box(95, 35, 11, 9, m.dark)
    for (const x of [97, 100, 103]) b.box(x, 32, 1, 12, m.wood[2])
    b.box(95, 37, 11, 1, m.wood[2])
    for (const x of [88, 111]) {
      b.box(x, 33, 1, 4, m.wood[1])
      flame(b, x, 33, 3, f)
    }
    // The shops, each with its colors
    for (const [i, [x, color]] of [
      [133, '#16b1f0'],
      [149, GREEN],
      [165, PURPLE]
    ].entries()) {
      b.box(x + 1, 24, 13, 20, m.wood)
      b.box(x + 2, 31, 11, 5, m.dark)
      b.box(x + 3, 32, 9, 4, i === f - 1 || !f ? LIGHT : m.wood[1])
      for (let a = 0; a < 3; a++) {
        const stripe = a % 2 ? m.paper : color
        b.box(x + a * 5, 23, 5, 6, stripe)
        b.oval(x + 2 + a * 5, 29, 2, 1.6, stripe)
      }
      b.box(x, 21, 15, 2, m.wood[2])
      b.box(x + 3, 14, 9, 7, color, 1)
      b.box(x + 6, 16, 3, 3, m.paper)
      b.box(x, 37, 15, 2, m.wood[2])
    }
    crate(b, m, 183, FLOOR, 9, 8)
    // What lights the road
    for (const x of [64, 129]) {
      b.box(x, 31, 1, 13, m.wood[0])
      b.glow(x, 29, 9, 9, LIGHT, 0.5)
      b.box(x - 1, 27, 3, 4, LIGHT, 1)
    }
  },

  // Pull requests come in by the belt, the owl reads them and they leave fixed
  review(b, m, f) {
    b.box(0, 36, W, 3, m.metal)
    for (let x = -8; x < W; x += 8) b.box(x + f * 2, 37, 4, 1, m.metal[0])
    for (let x = 6; x < W; x += 26) {
      b.box(x, 39, 3, 5, m.metal[0])
      b.oval(x + 1, 40, 2, 2, m.metal[1])
    }
    const sheet = (x, y, fine) => {
      b.box(x, y, 16, 20, m.paper, 1)
      const lines = [
        [2, 8, BLUE],
        [4, 6, PURPLE],
        [4, 8, fine ? GREEN : RED],
        [2, 5, BLUE]
      ]
      lines.forEach(([a, w, color], i) =>
        b.box(x + a, y + 3 + i * 3, w, 1, color)
      )
      if (fine) {
        b.oval(x + 11, y + 15, 3.4, 3.4, GREEN)
        b.line(
          [
            [x + 9, y + 15],
            [x + 11, y + 17],
            [x + 13, y + 13]
          ],
          m.paper
        )
      } else b.box(x + 2, y + 15, 4, 2, m.metal[1])
    }
    // 40 apart, and a step of 10: the last frame leads to the first
    for (const x of [-38, 2, 42]) sheet(x + f * 10, 16, false)
    for (const x of [124, 164]) sheet(x + f * 10, 16, true)
    // The booth where it reads, over its own sheet
    b.glow(100, 22, 44, 26, LIGHT, 0.4)
    b.box(70, 4, 56, 32, m.wood, 1)
    b.box(73, 7, 50, 26, m.dark)
    b.box(66, 1, 64, 4, m.cloth)
    b.box(70, 34, 56, 2, m.wood[2])
    const y = 11
    b.box(102, y, 18, 22, m.paper, 1)
    const rows = [
      [2, 12, BLUE],
      [4, 8, PURPLE],
      [4, 10, f === 3 || !f ? GREEN : RED],
      [4, 6, PURPLE],
      [2, 9, BLUE],
      [2, 5, BLUE]
    ]
    rows.forEach(([a, w, color], i) =>
      b.box(102 + a, y + 3 + i * 3, w, 1, color)
    )
    // The owl, its eyes on the line
    const look = f === 1 ? -1 : f === 2 ? 1 : 0
    b.poly(
      [
        [77, 6],
        [84, 10],
        [78, 15]
      ],
      m.wood[1]
    )
    b.poly(
      [
        [96, 6],
        [96, 15],
        [89, 10]
      ],
      m.wood[1]
    )
    b.oval(86, 22, 10, 12, m.wood)
    b.oval(86, 27, 6, 7, '#e8c48e')
    for (const [a, c] of [
      [83, 25],
      [87, 25],
      [85, 28],
      [89, 28],
      [83, 31],
      [87, 31]
    ])
      b.box(a, c, 2, 1, m.wood[1])
    for (const x of [82, 91]) {
      b.oval(x, 16, 4.4, 4.4, LIGHT)
      b.oval(x, 16, 3.2, 3.2, '#ffffff')
      b.oval(x + 1, 16 + look, 1.5, 1.5, '#120d18')
    }
    b.poly(
      [
        [85, 18],
        [89, 18],
        [87, 22]
      ],
      ORANGE
    )
    // Its lens goes down the code and stops where it hurts
    const [lx, ly] = [
      [110, 20],
      [108, 15],
      [111, 20],
      [109, 25]
    ][f]
    b.line(
      [
        [lx - 4, ly + 4],
        [lx - 11, ly + 10]
      ],
      m.wood[2],
      2
    )
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2
      b.box(lx + Math.cos(a) * 6, ly + Math.sin(a) * 6, 1.4, 1.4, YELLOW)
    }
    b.box(lx - 2, ly - 4, 3, 1, '#ffffff')
  },

  // More pods as there is more to do, and a board that tells it
  pods(b, m, f) {
    const on = f || 4
    b.line(
      [
        [40, 42],
        [176, 42]
      ],
      m.cable,
      2
    )
    // The board
    b.glow(43, 20, 34, 24, m.screen, 0.3)
    b.box(20, 4, 46, 32, m.metal, 1)
    b.box(22, 6, 42, 28, m.dark)
    for (let i = 0; i < 4; i++) {
      const tall = [6, 10, 15, 21][i]
      b.box(25 + i * 7, 32 - tall, 5, tall, i < on ? MINT : m.metal[0])
    }
    b.line(
      [
        [25, 24],
        [33, 20],
        [40, 16],
        [48, 9]
      ],
      ORANGE
    )
    b.oval(58, 11, 3, 3, f % 2 ? LIGHT : GREEN)
    for (const [i, w] of [5, 3, 5].entries()) b.box(56, 18 + i * 4, w, 1, BLUE)
    b.box(39, 36, 8, 8, m.metal[0])
    b.box(34, 42, 18, 2, m.metal[1])
    // The pods, each with a card inside and its fans
    for (let i = 0; i < 4; i++) {
      const x = 74 + i * 27
      const lit = i < on
      const glass = lit
        ? [
            ['#06382f', '#0b6a55', '#13a07c'],
            ['#26124f', '#47258f', '#6d3fd0'],
            ['#0c2a66', '#1c4bb0', '#3d8bff'],
            ['#5a2213', '#94432a', CLAY]
          ][i]
        : m.dark
      const core = [MINT, '#cdb5ff', '#9cc4ff', '#ffc3a6'][i]
      b.oval(x + 11, 9, 10, 6, m.metal)
      b.box(x, 9, 23, 31, m.metal)
      b.box(x + 2, 9, 19, 25, glass)
      b.oval(x + 11, 9, 8, 4, glass)
      if (lit) b.glow(x + 11, 21, 18, 20, core, 0.4)
      b.box(x + 5, 12, 13, 20, lit ? m.metal[0] : m.metal[0], 1)
      for (const [k, y] of [16, 26].entries()) {
        b.oval(x + 11, y, 4, 4, m.dark)
        const turn = lit ? ((f + k) % 2) * 0.785 : 0
        for (const a of [0, 1.571])
          b.line(
            [
              [x + 11 - Math.cos(a + turn) * 3, y - Math.sin(a + turn) * 3],
              [x + 11 + Math.cos(a + turn) * 3, y + Math.sin(a + turn) * 3]
            ],
            lit ? core : m.metal[1]
          )
      }
      b.box(x + 3, 11, 1, 20, lit ? m.paper : m.metal[0])
      b.box(x - 1, 36, 25, 4, m.metal)
      b.box(x + 2, 40, 4, 4, m.metal[0])
      b.box(x + 17, 40, 4, 4, m.metal[0])
      for (const a of [4, 8]) b.box(x + a, 37, 2, 2, lit ? GREEN : RED)
    }
    flame(b, 10, 20, 5, f)
    b.box(9, 20, 2, 9, m.wood[1])
  },

  // The workshop: the rules on the wall, the agent that writes, the helpers
  // that review and the gate nothing crosses without its check
  coding(b, m, f) {
    const body = ['#8a3b22', '#c2603f', CLAY, '#ffb091']
    // The rules
    b.box(20, 3, 28, 3, m.wood)
    b.box(22, 5, 24, 28, m.paper)
    b.box(20, 32, 28, 3, m.wood)
    b.box(25, 8, 13, 2, m.cloth[1])
    for (let i = 0; i < 4; i++) {
      const read = f ? i < f : true
      b.box(25, 13 + i * 5, 3, 3, read ? GREEN : m.metal[1])
      b.box(30, 14 + i * 5, [12, 9, 13, 7][i], 1, m.line)
    }
    // The agent, at its terminal
    b.glow(79, 17, 30, 24, m.screen, 0.35)
    b.box(63, 3, 36, 26, m.metal, 1)
    b.box(65, 5, 32, 22, m.dark)
    b.box(65, 5, 32, 3, m.metal[0])
    for (const [i, color] of [RED, YELLOW, GREEN].entries())
      b.box(67 + i * 3, 6, 1, 1, color)
    const lines = [
      [67, 12, ORANGE],
      [69, 17, BLUE],
      [69, 11, PURPLE],
      [67, 20, MINT]
    ]
    lines.forEach(([x, w, color], i) => {
      if (!f || i <= f) b.box(x, 11 + i * 4, w, 1, color)
    })
    b.box(79, 29, 4, 3, m.metal[0])
    b.box(54, 32, 49, 3, m.wood)
    for (const x of [56, 98]) b.box(x, 35, 3, 9, m.wood[0])
    b.box(74, 31, 16, 1, m.metal[2])
    robot(b, m, 54, 14 - (f % 2), body, LIGHT, 1)
    // What it makes goes along, from one helper to the next
    b.box(104, 40, 62, 2, m.metal)
    for (let x = 104; x < 164; x += 8) b.box(x + f * 2, 41, 4, 1, m.metal[0])
    for (const [i, [x, color]] of [
      [106, ['#1c3bb0', '#3d6df0', BLUE]],
      [123, ['#5b21b6', PURPLE, '#a78bfa']],
      [140, ['#0b5d46', '#12966b', MINT]]
    ].entries()) {
      robot(b, m, x, 14 - (f === i + 1 ? 2 : 0), color, LIGHT, i - 1)
      b.box(x + 1 + f * 4, 34, 7, 6, m.paper)
      b.box(x + 2 + f * 4, 36, 4, 1, color[1])
    }
    // The lens of the first, the bolt of the second, the eye of the third
    b.oval(119, 24, 2.6, 2.6, YELLOW)
    b.oval(119, 24, 1.4, 1.4, '#ffffff')
    b.poly(
      [
        [137, 20],
        [133, 26],
        [136, 26],
        [134, 31],
        [139, 24],
        [136, 24]
      ],
      YELLOW
    )
    // The gate
    b.box(157, 8, 24, 36, m.stone)
    for (let a = 0; a < 24; a += 6) b.box(157 + a, 5, 3, 3, m.stone[2])
    b.oval(168.5, 27, 7, 7, m.dark)
    b.box(162, 27, 14, 17, m.dark)
    for (const x of [164, 168, 172])
      b.box(x, 21, 1, [23, 14, 9, 6][f], m.wood[2])
    b.glow(168, 14, 11, 9, GREEN, 0.5)
    tick(b, m, 168, 14)
    flame(b, 189, 24, 5, f)
    b.box(188, 24, 2, 9, m.wood[1])
  }
}

/** One under the other, with their frames side by side. The first is outdoors:
    it has no wall, and melts into its card. */
export function stage(name) {
  const c = LOOK[name]
  const all = new Canvas(W * FRAMES, H * STAGES.length)
  STAGES.forEach((scene, i) => {
    for (let f = 0; f < FRAMES; f++) {
      const p = new Canvas(W, H)
      if (i)
        for (let y = 0; y < H; y++)
          for (let x = 0; x < W; x++) {
            const joint = (x + (y % 10 < 5 ? 0 : 5)) % 10 === 0
            p.set(x, y, c.room[joint || y % 5 === 0 ? 0 : 1])
          }
      else if (name !== 'dawn')
        for (let k = 0; k < 34; k++)
          p.set(hash(k, 3) * W, hash(k, 4) * 26, k % 4 ? c.pale[1] : '#ffffff')
      draw[scene](pixels(p), { ...pixelStuff(c), hill: c.hills[0] }, f)
      rect(p, 0, FLOOR, W, 2, c.wall[1])
      rect(p, 0, FLOOR, W, 1, c.wall[2])
      for (let y = 0; y < H; y++)
        p.data.copy(
          all.data,
          ((i * H + y) * all.width + f * W) * 4,
          y * W * 4,
          (y + 1) * W * 4
        )
    }
  })
  return all
}

/** The same, still and flat. Its walls are a color in the CSS. */
export function stageClassic(theme) {
  const scenes = STAGES.map((scene, i) => {
    const b = flat()
    draw[scene](b, { ...flatStuff[theme], hill: FLAT[theme].hills[1] }, 0)
    b.box(0, FLOOR, W, 2, FLAT[theme].wall[1])
    return `<svg y="${i * H}" width="${W}" height="${H}">${b.body()}</svg>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H * STAGES.length}">${scenes.join('')}</svg>\n`
}

/* The messenger, with its two frames: wings up, wings down */
const BIRD = { width: 20, height: 18 }

function messenger(b, m, f) {
  b.poly(
    [
      [1, 6],
      [7, 7],
      [6, 11]
    ],
    ORANGE
  )
  b.oval(9, 8, 4.4, 3, ORANGE)
  b.oval(14, 5.5, 2.4, 2.4, ORANGE)
  b.box(17, 5, 3, 1, LIGHT)
  b.box(15, 4, 1, 1, '#120d18')
  b.poly(
    f
      ? [
          [5, 8],
          [11, 8],
          [5, 14]
        ]
      : [
          [3, 0],
          [11, 7],
          [6, 8]
        ],
    m.paper
  )
  letter(b, m, 7, 12)
}

export function courier() {
  const p = new Canvas(BIRD.width * 2, BIRD.height)
  for (const f of [0, 1]) {
    const own = new Canvas(BIRD.width, BIRD.height)
    messenger(pixels(own), pixelStuff(LOOK.night), f)
    for (let y = 0; y < BIRD.height; y++)
      own.data.copy(
        p.data,
        (y * p.width + f * BIRD.width) * 4,
        y * BIRD.width * 4,
        (y + 1) * BIRD.width * 4
      )
  }
  return p
}

export function courierClassic() {
  const frames = [0, 1].map(f => {
    const b = flat()
    messenger(b, flatStuff.light, f)
    return `<g transform="translate(${f * BIRD.width})">${b.body()}</g>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BIRD.width * 2} ${BIRD.height}">${frames.join('')}</svg>\n`
}

/** The wall behind the nine, to repeat: the one of the rooms. */
export function bricks(name) {
  const p = new Canvas(10, 10)
  for (let y = 0; y < 10; y++)
    for (let x = 0; x < 10; x++) {
      const joint = x === (y < 5 ? 0 : 5)
      p.set(x, y, LOOK[name].room[joint || y % 5 === 0 ? 0 : 1])
    }
  return p
}

/** The light behind the ones that are lit: three rings, the edge of each broken. */
export function halo() {
  const side = 36
  const p = new Canvas(side, side)
  for (let y = 0; y < side; y++)
    for (let x = 0; x < side; x++) {
      const far = Math.hypot(x - side / 2 + 0.5, y - side / 2 + 0.5) / 17
      const level = Math.floor((1 - far) * 3.2 + bayer(x, y) * 0.5)
      if (level < 1) continue
      p.set(x, y, LIGHT)
      p.data[(y * side + x) * 4 + 3] = [0, 26, 56, 92][Math.min(3, level)]
    }
  return p
}
