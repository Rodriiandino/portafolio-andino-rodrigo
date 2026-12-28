// The classic style of the worlds of Experience: flat drawings, as SVG. Their
// colors, their pen and what they are furnished with, the same as in props.mjs.
import { hash } from './canvas.mjs'

// `ink` over `wall`; `leaf`, from dark to light. The names of the lanes go on
// `soil`, with the text colors of Layout.astro
export const LOOK = {
  light: {
    hills: ['#e4f3f8', '#d2e9f2'],
    lake: ['#b3dcee', '#e9f7fb'],
    wire: '#86a9bc',
    wall: ['#a6d1e6', '#8fc0d8'],
    ink: '#06283d',
    glass: '#f1fcfd',
    road: ['#b7d3e0', '#d5e6ee'],
    field: '#d6eedd',
    leaf: ['#23744a', '#3f9d68', '#84c79c'],
    petal: ['#f2a65a', '#ffffff', '#e87d7d'],
    pot: '#c9784d',
    soil: '#e3eff5',
    room: ['#06283d', '#0d3a56', '#1b5473'],
    line: '#a6d1e6',
    screen: '#5fe0b4',
    cable: '#0f7f62'
  },
  dark: {
    hills: ['#253244', '#2b3b50'],
    lake: ['#2f5a73', '#4b829e'],
    wire: '#6d8ba3',
    wall: ['#4c7188', '#3d5d73'],
    ink: '#a6d1e6',
    glass: '#ffe3a3',
    road: ['#46607a', '#31435a'],
    field: '#23403c',
    leaf: ['#2f8a62', '#48b382', '#86dcae'],
    petal: ['#ffc27a', '#f3f4f6', '#ff9a9a'],
    pot: '#c9784d',
    soil: '#18212d',
    room: ['#0e141d', '#1a2635', '#2b3f55'],
    line: '#a6d1e6',
    screen: '#5fe0b4',
    cable: '#48d4aa'
  }
}

export const n = value => +value.toFixed(1)
export const box = (x, y, w, h, r = 0) =>
  r
    ? `M${n(x + r)} ${n(y)}h${n(w - 2 * r)}q${r} 0 ${r} ${r}v${n(h - 2 * r)}q0 ${r} ${-r} ${r}h${n(2 * r - w)}q${-r} 0 ${-r} ${-r}v${n(2 * r - h)}q0 ${-r} ${r} ${-r}z`
    : `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`
export const oval = (x, y, rx, ry = rx) =>
  `M${n(x - rx)} ${n(y)}a${n(rx)} ${n(ry)} 0 1 1 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 1 ${n(-2 * rx)} 0z`

/** A drawing of `width` x `height`: what shares a color goes in one path. */
export function pen(width, height) {
  const out = []
  return {
    fill: (color, ...shapes) =>
      out.push(`<path fill="${color}" d="${shapes.flat().join('')}"/>`),
    stroke: (color, width, ...lines) =>
      out.push(
        `<path fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" d="${lines.flat().join('')}"/>`
      ),
    glass: (color, line, shape) =>
      out.push(
        `<path fill="${color}" fill-opacity=".45" stroke="${line}" stroke-opacity=".6" stroke-width=".7" d="${shape}"/>`
      ),
    body: () => out.join('').replace(/(\.\d)00\b/g, '$1'),
    svg() {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">${this.body()}</svg>\n`
    }
  }
}

/* Plants. They are gathered first and drawn by color, from back to front */

export function garden({ fill, stroke, glass }, c) {
  const [dark, mid, bright, pots, trunks] = [[], [], [], [], []]
  const petals = [[], [], []]
  const own = {
    leafy(x, y, tall) {
      const w = tall * 0.36
      dark.push(
        `M${n(x)} ${n(y - tall)}L${n(x + w)} ${n(y - tall * 0.45)}h${n(-w * 2)}zM${n(x)} ${n(y - tall * 0.7)}L${n(x + w * 1.2)} ${n(y - 1)}h${n(-w * 2.4)}z`
      )
      trunks.push(`M${n(x)} ${n(y - 1)}v1`)
    },
    potted(x, y, tall) {
      own.leafy(x, y - 3, tall)
      pots.push(`M${n(x - 3)} ${y - 4}h6l-1 4h-4z`)
    },
    flower(x, y, tall, i) {
      trunks.push(
        `M${n(x)} ${n(y)}V${n(y - tall)}M${n(x)} ${n(y - 1.5)}l2 -1.500M${n(x)} ${n(y - 1.5)}l-2 -1.500`
      )
      petals[i % 3].push(oval(x, y - tall - 0.8, 1.6))
    },
    bush(x, y, r, i) {
      ;(i % 2 ? mid : bright).push(
        `M${n(x - r)} ${n(y)}q${n(-r * 0.4)} ${n(-r)} ${n(r * 0.5)} ${n(-r)}q${n(r * 0.5)} ${n(-r)} ${n(r)} 0q${n(r * 0.9)} 0 ${n(r * 0.5)} ${n(r)}z`
      )
      petals[i % 3].push(
        oval(x - r * 0.3, y - r * 0.6, 0.6),
        oval(x + r * 0.5, y - r * 0.8, 0.6)
      )
    },
    tree(x, y, tall) {
      trunks.push(`M${n(x)} ${n(y)}V${n(y - tall * 0.5)}`)
      mid.push(oval(x, y - tall * 0.68, tall * 0.36, tall * 0.34))
    },
    /** `houses`: the greenhouses, as [x, y, width]. */
    draw(houses) {
      stroke(c.leaf[0], 0.8, trunks)
      fill(c.leaf[1], mid)
      for (const [x, y, w] of houses) {
        glass(c.wall[0], c.ink, `M${x} ${y}v-5q0 -8 ${w / 2} -8t${w / 2} 8v5z`)
        stroke(
          c.leaf[1],
          1,
          Array.from(
            { length: Math.floor((w - 6) / 4) },
            (_, i) => `M${x + 4 + i * 4} ${y - 0.6}v-${2 + (i % 2)}`
          )
        )
        fill(c.ink, box(x + w / 2 - 2, y - 7, 4, 7, 0.6))
      }
      fill(c.leaf[2], bright)
      fill(c.leaf[0], dark)
      fill(c.pot, pots)
      petals.forEach((shapes, i) => fill(c.petal[i], shapes))
    }
  }
  return own
}

/* Where one studies. Everything stands on `y` and starts at `x` */

export function shelf({ fill }, c, x, y, w, floors) {
  fill(c.room[2], box(x, y - floors * 6 - 1, w, floors * 6 + 1, 0.6))
  const colors = [[], [], []]
  for (let i = 0; i < floors; i++)
    for (let a = 1; a < w - 1.5; a += 1.5) {
      const tall = 3 + hash(x + a * 2, i) * 1.8
      colors[Math.floor(hash(a * 2, i + x) * 3)].push(
        box(x + a, y - i * 6 - tall - 0.4, 1.1, tall)
      )
    }
  ;[c.line, c.screen, c.petal[0]].forEach((color, i) => fill(color, colors[i]))
}

export const desk = ({ stroke }, c, x, y, w) =>
  stroke(
    c.line,
    0.9,
    `M${x} ${y - 7}h${w}M${x + 2} ${y - 7}v7M${x + w - 2} ${y - 7}v7`
  )

/** On a desk that stands on `y`. `code`: lines of [column, row, length, color]. */
export function screen({ fill, stroke }, c, x, y, w, h, code) {
  const b = y - 9 - h
  fill(c.room[2], box(x, b, w, h, 1), box(x + w / 2 - 1, b + h, 2, 2))
  fill(c.room[0], box(x + 1, b + 1, w - 2, h - 2, 0.4))
  code.forEach(([a, row, long, color = c.screen]) =>
    stroke(color, 0.8, `M${x + 2.6 + a} ${b + 2.8 + row * 2}h${long}`)
  )
}

/** Boxes and arrows. `y` is its top. */
export function board({ fill, stroke }, c, x, y) {
  fill(c.line, box(x, y, 24, 13, 1))
  fill(
    c.room[0],
    box(x + 3, y + 2.5, 5, 3, 0.5),
    box(x + 15, y + 2.5, 5, 3, 0.5),
    box(x + 9, y + 8, 5, 3, 0.5)
  )
  stroke(c.room[0], 0.6, `M${x + 8} ${y + 4}h7M${x + 11.5} ${y + 4}v4`)
}

export function database({ fill }, c, x, y, floors) {
  for (let i = 0; i < floors; i++) {
    const b = y - i * 5
    fill(
      i % 2 ? c.wall[1] : c.wall[0],
      `M${x} ${b - 4}v2.500q0 1.500 5.500 1.500t5.500 -1.500v-2.500z`
    )
    fill(c.line, oval(x + 5.5, b - 4, 5.5, 1.3))
  }
}

export function rack({ fill }, c, x, y, i, floors = 5) {
  const top = y - floors * 4
  const rows = Array.from({ length: floors }, (_, b) => b)
  fill(c.room[2], box(x, top, 12, floors * 4, 1))
  fill(
    c.room[0],
    rows.map(b => box(x + 1.5, top + 1.6 + b * 3.6, 9, 2.2, 0.5))
  )
  fill(
    c.screen,
    rows.map(b => oval(x + 3 + ((b * 2 + i) % 3) * 2, top + 2.7 + b * 3.6, 0.6))
  )
}

/** The diploma, with its cap on. `x` is its middle. */
export function diploma({ fill, stroke }, c, x, y, color = c.line) {
  fill(c.room[2], box(x - 5.5, y - 4, 11, 4, 0.6))
  fill(
    color,
    `M${x} ${y - 16}l7 3.200l-7 3.200l-7 -3.200zM${x - 4} ${y - 11.5}v3q4 2 8 0v-3l-4 1.900z`
  )
  stroke(c.petal[0], 0.7, `M${x + 5.5} ${y - 12.4}v5`)
}

/* The workshop of the technical school */

/** A panel with its breakers. */
export function breakers({ fill }, c, x, y, w, h) {
  fill(c.room[2], box(x, y, w, h, 1.2))
  fill(c.glass, box(x + 1.4, y + 1.4, w - 2.8, h - 2.8, 0.6))
  const on = []
  const off = []
  for (let b = y + 2.8; b < y + h - 4; b += 4.4)
    for (let a = x + 2.8; a < x + w - 3; a += 2.4)
      (hash(a, b) > 0.25 ? on : off).push(box(a, b, 1.4, 3, 0.3))
  fill(c.room[1], on)
  fill(c.petal[0], off)
}

/** `long`: its wire, from the ceiling. */
export function bulb({ fill, stroke }, c, x, y, long) {
  stroke(c.wire, 0.6, `M${x} ${y}v${long}`)
  fill(c.room[2], box(x - 1.2, y + long, 2.4, 1.6, 0.3))
  fill(c.petal[0], oval(x, y + long + 3.2, 2))
}

/** With a coil, a tester and its probe. */
export function workbench({ fill, stroke }, c, x, y, w) {
  stroke(
    c.line,
    1.2,
    `M${x} ${y - 8}h${w}M${x + 2} ${y - 8}v7.500M${x + w - 2} ${y - 8}v7.500`
  )
  stroke(
    c.pot,
    1.1,
    Array.from({ length: 5 }, (_, i) => `M${x + 3 + i * 1.8} ${y - 13}v4`)
  )
  const t = x + w - 7
  fill(c.petal[0], box(t, y - 15.5, 5, 7, 0.8))
  fill(c.room[0], box(t + 1, y - 14.5, 3, 2, 0.3), oval(t + 2.5, y - 10.5, 0.8))
  stroke(c.pot, 0.5, `M${t} ${y - 10}q-2 -2 -3 1.300`)
}
