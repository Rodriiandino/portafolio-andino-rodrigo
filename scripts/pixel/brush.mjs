// What the scenes of the Skills section are drawn with (tower.mjs, stage.mjs):
// each is drawn once, with a brush that has two versions, pixels and the flat
// shapes of the classic style. And the things that are in more than one.
import { hash } from './canvas.mjs'
import { box, n, oval } from './flat.mjs'
import { ellipse, glow, line, poly, rect } from './paint.mjs'
import { LIGHT } from './props.mjs'

export const GREEN = '#1fc25b'
export const BLUE = '#3d8bff'
export const PINK = '#f0508c'
export const ORANGE = '#ff8f3c'
export const YELLOW = '#ffc814'
export const MINT = '#5fd39a'
export const PURPLE = '#8b5cf6'
export const RED = '#dd453e'
export const CLAY = '#d97757'

// What everything is made of: ramps, from dark to light, and plain colors
export const pixelStuff = c => ({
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
export const flatStuff = {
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

// The same canvas, with its 0 somewhere else
export const moved = (p, dx, dy) =>
  Object.create(p, {
    set: { value: (x, y, color) => p.set(x + dx, y + dy, color) },
    shade: {
      value: (x, y, ...rest) => p.shade(x + dx, y + dy, ...rest)
    }
  })

export const pixels = p => {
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

export const flat = () => {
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

export const up = [0, 1, 2, 1]

export function bird(b, m, x, y, color, flying) {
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

export function letter(b, m, x, y) {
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

export function flame(b, x, y, size, f) {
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
export function gear(b, m, x, y, r, teeth, turn, color) {
  for (let i = 0; i < teeth; i++) {
    const a = ((i + turn) / teeth) * Math.PI * 2
    b.box(x + Math.cos(a) * r - 0.5, y + Math.sin(a) * r - 0.5, 2, 2, color)
  }
  b.oval(x, y, r - 1, r - 1, color)
  b.oval(x, y, r / 3, r / 3, m.dark)
}

export function cylinder(b, m, x, floor, w, floors, f, seed) {
  for (let i = 0; i < floors; i++) {
    const y = floor - i * 7
    b.box(x, y - 6, w, 6, m.metal)
    b.box(x + 1, y - 1, w - 2, 1, m.metal[0])
    b.oval(x + w / 2 - 0.5, y - 7, w / 2 - 0.7, 1, m.metal[3])
    const on = (i + f + seed) % 3
    b.box(x + w - 4, y - 4, 2, 2, on ? MINT : LIGHT)
    b.box(x + 3, y - 4, w - 9, 1, m.metal[0])
  }
}

export function crate(b, m, x, y, w, h) {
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

// An agent: a head with a screen for a face, and its body. `look` moves its eyes
export function robot(b, m, x, y, body, lamp, look = 0) {
  b.box(x + 5, y - 3, 1, 3, m.metal[1])
  b.oval(x + 5, y - 4, 1.2, 1.2, lamp)
  b.box(x, y, 11, 8, body, 1)
  b.box(x + 1, y + 2, 9, 4, m.dark)
  for (const a of [3, 7]) b.box(x + a + look, y + 3, 1, 2, m.screen)
  b.box(x + 2, y + 9, 7, 6, body)
  b.box(x + 4, y + 11, 3, 2, lamp)
  for (const a of [2, 7]) b.box(x + a, y + 15, 2, 3, m.metal[0])
}

// The one that reviews the code. `look` moves its eyes up or down
export function owl(b, m, x, y, look = 0) {
  b.poly(
    [
      [x + 1, y],
      [x + 8, y + 4],
      [x + 2, y + 9]
    ],
    m.wood[1]
  )
  b.poly(
    [
      [x + 20, y],
      [x + 20, y + 9],
      [x + 13, y + 4]
    ],
    m.wood[1]
  )
  b.oval(x + 10, y + 16, 10, 12, m.wood)
  b.oval(x + 10, y + 21, 6, 7, '#e8c48e')
  for (const [a, c] of [
    [7, 19],
    [11, 19],
    [9, 22],
    [13, 22],
    [7, 25],
    [11, 25]
  ])
    b.box(x + a, y + c, 2, 1, m.wood[1])
  for (const a of [6, 15]) {
    b.oval(x + a, y + 10, 4.4, 4.4, LIGHT)
    b.oval(x + a, y + 10, 3.2, 3.2, '#ffffff')
    b.oval(x + a + 1, y + 10 + look, 1.5, 1.5, '#120d18')
  }
  b.poly(
    [
      [x + 9, y + 12],
      [x + 13, y + 12],
      [x + 11, y + 16]
    ],
    ORANGE
  )
}

// Something that is fine
export function tick(b, m, x, y) {
  b.oval(x, y, 3.4, 3.4, GREEN)
  b.line(
    [
      [x - 2, y],
      [x, y + 2],
      [x + 2, y - 2]
    ],
    m.paper
  )
}
