// A room for each area of the Skills section (src/components/Skills.astro), in
// the order of src/data/tower.js. Each is drawn once, with a brush that has two
// versions: pixels, with its frames side by side, and flat shapes for the
// classic style.
import { ROOM, ROOMS } from '../../src/data/tower.js'
import { Canvas, hash } from './canvas.mjs'
import { LOOK as FLAT, box, n, oval } from './flat.mjs'
import { ellipse, glow, line, poly, rect } from './paint.mjs'
import { LIGHT, LOOK } from './props.mjs'

const { width: W, height: H, frames: FRAMES } = ROOM
const FLOOR = H - 2

const GREEN = '#1fc25b'
const BLUE = '#3d8bff'
const PINK = '#f0508c'
const ORANGE = '#ff8f3c'
const YELLOW = '#ffc814'
const MINT = '#5fd39a'
const PURPLE = '#8b5cf6'
const RED = '#dd453e'
const CLAY = '#d97757'

// What everything is made of: ramps, from dark to light, and plain colors
const pixelStuff = c => ({
  stone: c.wall,
  metal: c.pale,
  wood: [...c.wood, '#b98546'],
  cloth: c.roof,
  dark: '#07140f',
  line: c.line,
  paper: '#f7f3e4',
  screen: c.screen,
  cable: c.cable
})
const flatStuff = {
  light: {
    stone: ['#6f9fb8', '#8fc0d8', '#a6d1e6', '#c9e4f0'],
    metal: ['#4f86a3', '#7db3cd', '#9ccbe0', '#c3e1ee'],
    wood: ['#8f5334', '#c9784d', '#dc9a6f'],
    cloth: ['#8c2f42', '#b8484a', '#e87d7d', '#ff9a9a'],
    dark: '#0d3a56',
    line: '#1b5473',
    paper: '#ffffff',
    screen: '#5fe0b4',
    cable: '#0f7f62'
  },
  dark: {
    stone: ['#2b3f55', '#35506a', '#4c7188', '#6d94ad'],
    metal: ['#3d5d73', '#5b86a1', '#7fabc4', '#a6d1e6'],
    wood: ['#7c4a30', '#c9784d', '#dc9a6f'],
    cloth: ['#8c2f42', '#b8484a', '#e87d7d', '#ff9a9a'],
    dark: '#0e141d',
    line: '#0e141d',
    paper: '#f3f4f6',
    screen: '#5fe0b4',
    cable: '#48d4aa'
  }
}

/* The two brushes. A color can be a ramp: pixels shade it, and flat shapes take
   the one in the middle */

const pixels = p => {
  const shaded = (colors, value) =>
    Array.isArray(colors) ? (...at) => p.shade(...value(...at)) : colors
  return {
    box: (x, y, w, h, color, r = 0) =>
      rect(p, x, y, w, h, (a, b) => {
        const corner =
          r >= 1 &&
          (a === Math.round(x) || a === Math.round(x) + w - 1) &&
          (b === Math.round(y) || b === Math.round(y) + h - 1)
        if (corner) return null
        if (!Array.isArray(color)) return color
        const light =
          0.62 - ((a - x) / w) * 0.35 - ((b - y) / h) * 0.25 + hash(a, b) * 0.06
        return p.shade(a, b, color, b === Math.round(y) ? 1 : light)
      }),
    oval: (x, y, rx, ry, color) =>
      ellipse(
        p,
        x,
        y,
        rx,
        ry,
        shaded(color, (u, v, a, b) => [a, b, color, 0.55 - u * 0.35 - v * 0.4])
      ),
    poly: (points, color) =>
      poly(p, points, Array.isArray(color) ? color[1] : color),
    line: (points, color, w = 1) => line(p, points, color, w),
    glow: (x, y, rx, ry, color, strength = 0.35) =>
      glow(p, x, y, rx, ry, color, strength)
  }
}

const flat = () => {
  const out = []
  // Shapes of the same color, one after the other, share a path
  const fill = (color, shape) => {
    const plain = Array.isArray(color)
      ? color[Math.floor(color.length / 2)]
      : color
    const last = out.at(-1)
    if (last?.color === plain) last.d += shape
    else out.push({ color: plain, d: shape })
  }
  return {
    box: (x, y, w, h, color, r = 0) =>
      fill(color, box(x, y, w, h, Math.min(r || 0.4, w / 2, h / 2))),
    oval: (x, y, rx, ry, color) =>
      fill(color, oval(x + 0.5, y + 0.5, rx + 0.3, ry + 0.3)),
    poly: (points, color) =>
      fill(color, `M${points.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}z`),
    line: (points, color, w = 1) =>
      out.push({
        stroke: color,
        w: w * 0.9,
        d: `M${points.map(([x, y]) => `${n(x + 0.5)} ${n(y + 0.5)}`).join('L')}`
      }),
    glow() {},
    body: () =>
      out
        .map(({ color, stroke, w, d }) =>
          stroke
            ? `<path fill="none" stroke="${stroke}" stroke-width="${n(w)}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`
            : `<path fill="${color}" d="${d}"/>`
        )
        .join('')
  }
}

/* What the rooms share */

const up = [0, 1, 2, 1]

function bird(b, m, x, y, color, flying) {
  b.poly(
    [
      [x - 7, y - 5],
      [x - 2, y - 4],
      [x - 2, y - 1]
    ],
    color
  )
  b.oval(x, y - 3, 3, 2.4, color)
  b.oval(x + 3, y - 6, 2, 2, color)
  b.box(x + 5, y - 6, 2, 1, LIGHT)
  b.box(x + 3, y - 7, 1, 1, m.dark)
  if (flying)
    b.poly(
      [
        [x - 3, y - 11],
        [x + 2, y - 4],
        [x - 2, y - 3]
      ],
      m.paper
    )
  else b.box(x - 2, y - 4, 4, 2, m.paper, 0.8)
}

function letter(b, m, x, y) {
  b.box(x, y, 9, 6, m.paper)
  b.line(
    [
      [x + 1, y + 1],
      [x + 4, y + 3],
      [x + 7, y + 1]
    ],
    m.metal[1]
  )
  b.box(x + 4, y + 3, 1, 1, RED)
}

function flame(b, x, y, size, f) {
  const sway = [0, 1, 0, -1][f]
  const tall = size + (f % 2)
  b.glow(x, y - size / 2, size * 2.6, size * 2.4, ORANGE, 0.5)
  b.poly(
    [
      [x - size / 2, y],
      [x - size / 2 - 0.5, y - size / 2],
      [x + sway, y - tall * 1.3],
      [x + size / 2 + 1, y - size / 2],
      [x + size / 2 + 1, y]
    ],
    ORANGE
  )
  b.poly(
    [
      [x - size / 4, y],
      [x - size / 4, y - size / 3],
      [x + sway / 2 + 0.5, y - tall * 0.8],
      [x + size / 4 + 1, y - size / 3],
      [x + size / 4 + 1, y]
    ],
    YELLOW
  )
}

// A wheel with teeth; `turn` from 0 to 1 is one tooth
function gear(b, m, x, y, r, teeth, turn, color) {
  for (let i = 0; i < teeth; i++) {
    const a = ((i + turn) / teeth) * Math.PI * 2
    b.box(x + Math.cos(a) * r - 0.5, y + Math.sin(a) * r - 0.5, 2, 2, color)
  }
  b.oval(x, y, r - 1, r - 1, color)
  b.oval(x, y, r / 3, r / 3, m.dark)
}

function cylinder(b, m, x, w, floors, f, seed) {
  for (let i = 0; i < floors; i++) {
    const y = FLOOR - i * 7
    b.box(x, y - 6, w, 6, m.metal)
    b.box(x + 1, y - 1, w - 2, 1, m.metal[0])
    b.oval(x + w / 2 - 0.5, y - 7, w / 2 - 0.7, 1, m.metal[3])
    const on = (i + f + seed) % 3
    b.box(x + w - 4, y - 4, 2, 2, on ? MINT : LIGHT)
    b.box(x + 3, y - 4, w - 9, 1, m.metal[0])
  }
}

function crate(b, m, x, y, w, h) {
  b.box(x, y - h, w, h, m.wood)
  b.line(
    [
      [x + 1, y - h + 1],
      [x + w - 2, y - 2]
    ],
    m.wood[0]
  )
  b.box(x, y - h, w, 1, m.wood[2])
  b.box(x, y - 1, w, 1, m.wood[0])
}

const draw = {
  // Messages come in: the birds bring them and the phone shows them
  channels(b, m, f) {
    b.box(56, 11, 2, 23, m.wood[0])
    b.box(53, 18, 35, 2, m.wood)
    bird(b, m, 61, 18 - (f === 1 ? 2 : 0), GREEN, f === 1)
    bird(b, m, 72, 18 - (f === 2 ? 2 : 0), PINK, f === 2)
    bird(b, m, 83, 18 - (f === 3 ? 2 : 0), BLUE, f === 3)
    for (const [i, x] of [60, 75].entries()) {
      b.line(
        [
          [x + 4, 20],
          [x + 4, 23]
        ],
        m.metal[1]
      )
      letter(b, m, x, 23 + ((f + i) % 2))
    }
    b.glow(104, 18, 18, 18, m.screen, 0.25)
    b.box(95, 4, 19, 30, m.metal, 2)
    b.box(97, 7, 15, 23, m.dark, 1)
    b.box(103, 31, 3, 1, m.metal[0])
    // One by one, and all of them at rest
    const shown = f || 4
    if (shown > 0) b.box(98, 9, 9, 4, GREEN, 1)
    if (shown > 1) b.box(103, 15, 8, 4, BLUE, 1)
    if (shown > 2) b.box(98, 21, 11, 4, PINK, 1)
  },

  // The stall of the market
  stores(b, m, f) {
    for (const x of [55, 96]) b.box(x, 10, 2, 24, m.wood[0])
    for (let i = 0; i < 8; i++) {
      const color = i % 2 ? m.paper : RED
      b.box(52 + i * 6, 4, 6, 7, color)
      b.oval(54.5 + i * 6, 11, 2.5, 2, color)
    }
    b.box(52, 3, 48, 2, m.wood)
    // A bag, some fruit and a jar
    b.line(
      [
        [62, 18],
        [62, 15],
        [66, 15],
        [66, 18]
      ],
      m.paper
    )
    b.box(59, 17, 11, 9, GREEN, 1)
    b.box(63, 20, 3, 3, m.paper)
    for (const [x, y, color] of [
      [75, 23, ORANGE],
      [80, 23, RED],
      [85, 23, ORANGE],
      [77.5, 19, YELLOW],
      [82.5, 19, RED]
    ])
      b.oval(x, y, 2, 2, color)
    b.box(90, 18, 6, 8, PURPLE, 1)
    b.box(91, 17, 4, 1, m.paper)
    b.box(53, 26, 46, 8, m.wood)
    for (const x of [60, 68, 76, 84, 92]) b.box(x, 27, 1, 7, m.wood[0])
    crate(b, m, 103, FLOOR, 13, 11)
    // What is sold
    const wide = [4, 3, 1, 3][f]
    const y = 14 - up[f]
    b.glow(109, y, 11, 11, LIGHT, 0.45)
    b.oval(109, y, wide, 4, YELLOW)
    if (wide > 1) b.oval(109, y, wide - 1.6, 2.4, ORANGE)
  },

  // Three oracles to ask
  providers(b, m, f) {
    for (const [i, [x, orb]] of [
      [64, ['#0b5d46', '#12966b', '#3ad29a', '#c5ffe6']],
      [86, ['#1c3bb0', '#3d6df0', '#7fa8ff', '#e2ebff']],
      [108, ['#8a3b22', '#c2603f', '#ee9a72', '#ffe3d2']]
    ].entries()) {
      const on = f === 0 || f === i + 1
      b.glow(x, 15, on ? 17 : 11, on ? 17 : 11, orb[2], on ? 0.55 : 0.25)
      b.box(x - 4, 27, 9, 7, m.stone)
      b.box(x - 6, 24, 13, 3, m.stone)
      b.box(x - 7, 33, 15, 1, m.stone[1])
      b.oval(x, 15, 8, 8, orb)
      b.oval(x - 3, 11, 1.6, 1.2, '#ffffff')
      if (!i) {
        // A knot, a star and a burst
        b.oval(x, 16, 3.4, 3.4, m.paper)
        b.oval(x, 16, 1.4, 1.4, orb[1])
      } else if (i === 1)
        b.poly(
          [
            [x + 0.5, 10],
            [x + 2, 15],
            [x + 6, 16.5],
            [x + 2, 18],
            [x + 0.5, 23],
            [x - 1, 18],
            [x - 5, 16.5],
            [x - 1, 15]
          ],
          m.paper
        )
      else
        for (const [dx, dy] of [
          [4, 0],
          [0, 4],
          [3, 3],
          [3, -3]
        ])
          b.line(
            [
              [x - dx, 16 - dy],
              [x + dx, 16 + dy]
            ],
            m.paper
          )
    }
  },

  // The models, in their tanks, and the machine that feeds them
  pods(b, m, f) {
    b.line(
      [
        [62, 33],
        [62, 31],
        [104, 31],
        [104, 28]
      ],
      m.cable,
      2
    )
    for (const [i, [x, liquid, core]] of [
      [53, ['#06382f', '#0b6a55', '#13a07c'], MINT],
      [74, ['#26124f', '#47258f', '#6d3fd0'], '#cdb5ff']
    ].entries()) {
      b.box(x, 29, 18, 5, m.metal)
      b.box(x + 1, 3, 16, 4, m.metal, 1)
      b.box(x + 2, 7, 14, 22, liquid)
      b.glow(x + 9, 18, 15, 17, core, 0.35 + (f % 2) * 0.15)
      // It thinks
      const y = 18 - ((f + i * 2) % 4 > 1 ? 1 : 0)
      b.oval(x + 6.5, y, 3, 4, core)
      b.oval(x + 10.5, y, 3, 4, core)
      b.box(x + 8, y - 3, 1, 8, liquid[1])
      for (const [k, dx] of [3, 13, 11].entries())
        b.box(x + dx, 26 - ((f * 4 + k * 7 + i * 3) % 18), 1, 1, m.paper)
      b.box(x + 3, 8, 1, 19, m.paper)
      b.box(x + 4, 31, 2, 1, f % 2 ? LIGHT : MINT)
    }
    b.box(96, 4, 20, 30, m.metal, 1)
    b.box(98, 6, 16, 10, m.dark)
    b.line(
      [5, 2, 4, 1, 3, 0].map((v, i) => [99 + i * 2.8, 9 + ((v + f * 2) % 6)]),
      ORANGE
    )
    for (let i = 0; i < 4; i++) {
      b.box(98, 18 + i * 4, 16, 3, m.dark)
      for (let k = 0; k < 4; k++)
        b.box(
          100 + k * 3,
          19 + i * 4,
          1,
          1,
          hash(k + f * 5, i + 3) > 0.45 ? m.screen : ORANGE
        )
    }
  },

  // The vault
  security(b, m, f) {
    b.box(57, 20, 2, 9, m.wood)
    b.box(55, 18, 6, 3, m.metal[0])
    flame(b, 57.5, 18, 6, f)
    b.box(68, 2, 34, 32, m.stone, 2)
    b.oval(84.5, 18, 14, 14, m.metal[0])
    b.oval(84.5, 18, 12.5, 12.5, m.metal)
    b.oval(84.5, 18, 9, 9, m.metal[1])
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.39
      b.box(84.5 + Math.cos(a) * 11, 18 + Math.sin(a) * 11, 1, 1, m.line)
    }
    // The wheel turns
    for (let i = 0; i < 3; i++) {
      const a = ((i + f / 4) / 3) * Math.PI
      const [dx, dy] = [Math.cos(a) * 7, Math.sin(a) * 7]
      b.line(
        [
          [84.5 - dx, 18 - dy],
          [84.5 + dx, 18 + dy]
        ],
        YELLOW,
        2
      )
    }
    b.oval(84.5, 18, 2.6, 2.6, ORANGE)
    // The shield on the wall
    b.poly(
      [
        [104, 7],
        [117, 7],
        [117, 17],
        [110.5, 25],
        [104, 17]
      ],
      m.metal[3]
    )
    b.poly(
      [
        [105.5, 9],
        [115.5, 9],
        [115.5, 16.5],
        [110.5, 22.5],
        [105.5, 16.5]
      ],
      BLUE
    )
    b.line(
      [
        [107, 14],
        [109.5, 17],
        [113, 11]
      ],
      m.paper,
      2
    )
  },

  // Two that work together
  aiAgents(b, m, f) {
    const look = [0, 1, 1, 0][f]
    for (const [i, [x, body]] of [
      [63, m.metal],
      [100, ['#8a3b22', '#c2603f', CLAY, '#ffb091']]
    ].entries()) {
      const y = i === f % 2 && f ? -1 : 0
      b.line(
        [
          [x + 7, 7 + y],
          [x + 7, 4 + y]
        ],
        body[1]
      )
      b.oval(x + 7, 3 + y, 1.2, 1.2, f % 2 === i ? LIGHT : ORANGE)
      b.box(x, 7 + y, 15, 11, body, 2)
      b.box(x + 2, 10 + y, 11, 5, m.dark, 1)
      for (const a of [3, 8])
        b.box(x + a + (i ? 1 - look : look), 11 + y, 2, 3, m.screen)
      b.box(x + 2, 19, 11, 9, body, 1)
      b.oval(x + 7, 23, 1.8, 1.8, i ? LIGHT : MINT)
      b.box(x - 1, 20, 2, 7, body[1], 1)
      b.box(x + 14, 20, 2, 7, body[1], 1)
      for (const a of [3, 9]) b.box(x + a, 28, 3, 6, body[0])
    }
    // What they tell each other
    const at = [0, 0, 5, 10][f]
    b.line(
      [
        [81, 24],
        [97, 24]
      ],
      m.cable
    )
    b.box(81 + (f ? at : 7), 22, 4, 4, LIGHT, 1)
    b.box(80, 4, 18, 11, m.paper, 2)
    b.poly(
      [
        [82, 14],
        [86, 14],
        [81, 18]
      ],
      m.paper
    )
    for (let i = 0; i < 3; i++)
      b.box(83 + i * 5, 9 - (f === i + 1 ? 1 : 0), 2, 2, [PINK, BLUE, GREEN][i])
  },

  // The easel, with a page on it
  frontEnd(b, m, f) {
    for (const [x, end] of [
      [64, 58],
      [85, 91]
    ])
      b.line(
        [
          [x, 24],
          [end, 33]
        ],
        m.wood[1],
        2
      )
    b.box(74, 0, 2, 4, m.wood)
    b.box(54, 3, 42, 24, m.wood)
    b.box(56, 5, 38, 20, m.paper)
    b.box(56, 5, 38, 4, m.metal[1])
    for (const [i, color] of [RED, YELLOW, GREEN].entries())
      b.box(58 + i * 3, 6, 2, 2, color)
    // It gets painted
    const done = f || 4
    b.box(58, 11, 20, 6, BLUE)
    if (done > 1) {
      b.box(60, 12, 9, 1, m.paper)
      b.box(60, 14, 6, 1, m.paper)
      b.box(80, 11, 12, 6, PURPLE)
    }
    if (done > 2) {
      b.box(58, 19, 10, 4, MINT)
      b.box(70, 19, 10, 4, ORANGE)
      b.box(82, 19, 10, 4, PINK)
    }
    const [x, y] = [
      [101, 6],
      [80, 12],
      [93, 12],
      [93, 18]
    ][f]
    b.line(
      [
        [x + 3, y + 3],
        [x + 10, y + 10]
      ],
      m.wood[2],
      2
    )
    b.box(x, y, 4, 4, PINK, 1)
    for (const [i, [a, color]] of [
      [99, BLUE],
      [108, YELLOW]
    ].entries()) {
      b.box(a, 27, 8, 7, m.metal)
      b.box(a, 25, 8, 2, color)
      b.box(a + 1 + i * 4, 27, 2, 3, color)
    }
  },

  // The forge
  backEnd(b, m, f) {
    b.box(59, 0, 12, 6, m.stone)
    b.box(53, 6, 24, 28, m.stone, 1)
    for (const [x, y] of [
      [53, 12],
      [69, 9],
      [71, 20],
      [54, 24]
    ])
      b.box(x, y, 6, 1, m.stone[0])
    b.oval(64.5, 20, 7, 7, m.dark)
    b.box(57, 20, 16, 12, m.dark)
    flame(b, 64.5, 32, 9, f)
    b.box(56, 32, 18, 2, m.stone[0])
    // The anvil, and the hammer that falls
    const hit = f === 2
    b.box(88, 29, 11, 5, m.wood)
    b.box(91, 25, 5, 4, m.metal[0])
    b.box(85, 21, 18, 4, m.metal)
    b.box(82, 21, 3, 2, m.metal[1])
    b.box(90, 20, 8, 1, ORANGE)
    const y = [6, 4, 14, 8][f]
    b.line(
      [
        [95, y + 3],
        [105, y + (hit ? 3 : -1)]
      ],
      m.wood[2],
      2
    )
    b.box(91, y, 5, 6, m.metal[3])
    if (hit)
      for (const [a, c] of [
        [84, 15],
        [87, 11],
        [101, 14],
        [103, 18],
        [82, 18]
      ])
        b.box(a, c, 1, 1, LIGHT)
    gear(b, m, 111, 9, 6, 8, f / 4, m.metal[2])
    gear(b, m, 110, 22, 5, 7, 0.5 - f / 4, CLAY)
  },

  // The cellar
  databases(b, m, f) {
    cylinder(b, m, 53, 17, 4, f, 0)
    cylinder(b, m, 73, 17, 3, f, 1)
    b.line(
      [
        [92, 15],
        [92, 20],
        [96, 20]
      ],
      m.cable
    )
    // The barrel, on its side, and what comes out of it
    b.box(98, 30, 4, 4, m.wood[0])
    b.box(111, 30, 4, 4, m.wood[0])
    b.oval(106.5, 21, 10, 10, m.wood)
    b.oval(106.5, 21, 8, 8, m.wood[2])
    for (const x of [102, 106, 110]) b.box(x, 14, 1, 15, m.wood[1])
    b.box(105, 22, 4, 2, YELLOW)
    b.box(106, 24, 2, 2, YELLOW)
    b.box(106, 27 + f, 2, 2, '#16b1f0')
    b.box(103, 32, 8, 2, '#16b1f0')
    // The torch over the lower pile
    b.box(81, 9, 2, 3, m.wood[1])
    flame(b, 81.5, 8, 4, f)
  },

  // The dock, with its crane
  infrastructure(b, m, f) {
    for (const [x, y, rx, ry] of [
      [64, 9, 5, 3],
      [70, 7, 5, 5],
      [76, 9, 5, 3]
    ])
      b.oval(x + up[f], y, rx, ry, m.paper)
    b.box(106, 2, 4, 32, m.metal)
    for (let y = 5; y < 32; y += 5) b.box(106, y, 4, 1, m.metal[0])
    b.box(80, 3, 36, 3, YELLOW)
    b.box(111, 6, 5, 5, m.metal[0])
    b.box(107, 0, 2, 2, f % 2 ? RED : m.cloth[1])
    b.box(103, 8, 9, 6, m.metal[1])
    b.box(104, 9, 4, 3, LIGHT)
    const container = (x, y, color) => {
      b.box(x, y, 17, 8, color)
      for (let a = 2; a < 16; a += 3) b.box(x + a, y + 1, 1, 6, m.line)
    }
    const y = 11 + up[f]
    b.line(
      [
        [92, 6],
        [92, y - 2]
      ],
      m.metal[1]
    )
    b.line(
      [
        [86, y],
        [92, y - 3],
        [98, y]
      ],
      m.metal[1]
    )
    container(84, y, ORANGE)
    container(53, 26, BLUE)
    container(71, 26, MINT)
    container(60, 18, PURPLE)
    b.box(89, 31, 14, 3, m.wood)
  },

  // The bench, with everything at hand
  else(b, m, f) {
    b.box(54, 2, 44, 17, m.wood)
    b.box(55, 3, 42, 15, m.wood[2])
    // A hammer, a wrench, a screwdriver and a saw
    b.box(59, 7, 2, 10, m.wood[0])
    b.box(56, 5, 8, 3, m.metal[1])
    b.box(68, 8, 2, 9, m.metal[1])
    b.oval(68.5, 6, 2.6, 2.4, m.metal[1])
    b.box(68, 3, 2, 3, m.wood[2])
    b.box(75, 4, 3, 6, RED, 1)
    b.box(76, 10, 1, 7, m.metal[0])
    b.poly(
      [
        [81, 6],
        [92, 4],
        [92, 9],
        [81, 8]
      ],
      m.metal[3]
    )
    for (const x of [82, 84, 86, 88, 90]) b.box(x, 8, 1, 2, m.metal[3])
    b.box(91, 4, 5, 7, BLUE, 1)
    b.box(93, 6, 1, 3, m.wood[2])
    b.box(52, 26, 48, 2, m.wood)
    for (const x of [55, 95]) b.box(x, 28, 3, 6, m.wood[0])
    // The toolbox, and what he writes on
    b.box(58, 21, 12, 5, RED)
    b.box(62, 20, 4, 1, m.metal[0])
    b.box(63, 23, 2, 1, LIGHT)
    b.glow(83, 20, 14, 10, m.screen, 0.3)
    b.box(75, 14, 17, 11, m.metal[0], 1)
    b.box(76, 15, 15, 9, m.dark)
    b.box(73, 25, 21, 1, m.metal[2])
    b.box(78, 17, 7, 1, m.screen)
    b.box(78, 19, 4, 1, ORANGE)
    if (f % 2 === 0) b.box(84, 19, 2, 1, m.paper)
    b.box(78, 21, 9, 1, BLUE)
    // It swings a little
    const dx = [0, 1, 0, -1][f]
    b.line(
      [
        [108, 0],
        [108 + dx, 7]
      ],
      m.metal[0]
    )
    b.poly(
      [
        [107 + dx, 6],
        [110 + dx, 6],
        [114 + dx, 12],
        [103 + dx, 12]
      ],
      YELLOW
    )
    b.glow(108 + dx, 17, 15, 15, LIGHT, 0.45)
    crate(b, m, 102, FLOOR, 13, 10)
  }
}

/** Every room, one under the other, with its frames side by side. */
export function tower(name) {
  const c = LOOK[name]
  const all = new Canvas(W * FRAMES, H * ROOMS.length)
  ROOMS.forEach((scene, i) => {
    for (let f = 0; f < FRAMES; f++) {
      const p = new Canvas(W, H)
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
          const joint = (x + (y % 10 < 5 ? 0 : 5)) % 10 === 0
          p.set(x, y, c.room[joint || y % 5 === 0 ? 0 : 1])
        }
      draw[scene](pixels(p), pixelStuff(c), f)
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

/** The same, still and flat. The wall is not in it: it is a color in the CSS. */
export function towerClassic(theme) {
  const rooms = ROOMS.map((scene, i) => {
    const b = flat()
    draw[scene](b, flatStuff[theme], 0)
    b.box(0, FLOOR, W, 2, FLAT[theme].wall[1])
    return `<svg y="${i * H}" width="${W}" height="${H}">${b.body()}</svg>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H * ROOMS.length}">${rooms.join('')}</svg>\n`
}
