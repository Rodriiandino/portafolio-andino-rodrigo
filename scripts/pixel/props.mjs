// What the pixel worlds of Experience are furnished with (way.mjs, way-tall.mjs
// and study.mjs): their colors, plants, books, screens. Each one stands on `y`
// and starts at `x`; `c` is a palette of LOOK. The flat ones are in flat.mjs.
import { hash } from './canvas.mjs'
import { ellipse, glow, rect, tint } from './paint.mjs'

export const LIGHT = '#ffcf6b'
export const LOOK = {
  night: {
    wall: ['#1a2456', '#28367c', '#3c52a6', '#6f8ad8'],
    pale: ['#46579a', '#7588c4', '#a9bae2', '#e2ebfa'],
    roof: ['#3d1626', '#61213a', '#8c2f42', '#b8484a'],
    line: '#0a1030',
    wood: ['#54301c', '#94602f'],
    wire: '#4a5fae',
    hills: ['#101a52', '#0e1646'],
    lake: ['#16308c', '#2f57c4', '#a6d1e6'],
    road: ['#26326e', '#34438c'],
    field: ['#0c2536', '#123646', '#1a4a50'],
    soil: ['#0d1238', '#121847', '#1a2258'],
    name: '#111742',
    room: ['#0a0e2c', '#101844', '#18245e'],
    screen: '#7ff0c0',
    cable: '#48d4aa'
  },
  dawn: {
    wall: ['#a87458', '#c9966e', '#e0b685', '#f3d8a6'],
    pale: ['#b99c86', '#d6bd9f', '#eedcbd', '#fff8e6'],
    roof: ['#6b2430', '#8c2f38', '#b5452a', '#dc6a38'],
    line: '#3a1c33',
    wood: ['#54301c', '#94602f'],
    wire: '#8d6257',
    hills: ['#efd9a4', '#e5c78f'],
    lake: ['#8fbfb0', '#b2d6c0', '#f7f3e4'],
    road: ['#e9cf9c', '#d9b880'],
    field: ['#8f9a55', '#a9b066', '#c3c47c'],
    soil: ['#b98a5e', '#cda274', '#dcb888'],
    name: '#eed6a6',
    room: ['#4a2a3c', '#5d3746', '#74484f'],
    screen: '#9ff5c9',
    cable: '#ffd27a'
  },
  blood: {
    wall: ['#341020', '#51182b', '#762438', '#a8424a'],
    pale: ['#6b3a48', '#96606a', '#c4918e', '#f3d3c4'],
    roof: ['#250b19', '#4d1222', '#8c1f2b', '#cf3d34'],
    line: '#0d0409',
    wood: ['#3d1c18', '#7a4530'],
    wire: '#7d3a44',
    hills: ['#3d1424', '#341020'],
    lake: ['#641b2c', '#8c2a35', '#ff9460'],
    road: ['#421a28', '#5a2533'],
    field: ['#1d1a1c', '#2a2a22', '#3a3a28'],
    soil: ['#1a0912', '#260e1a', '#371624'],
    name: '#240d18',
    room: ['#0f050b', '#1c0a14', '#2c101d'],
    screen: '#ffb585',
    cable: '#ff8e66'
  }
}

export const GREEN = {
  night: ['#1b5e46', '#2f9a5a', '#6fd67f'],
  dawn: ['#1f6b43', '#2f9a5a', '#74cf74'],
  blood: ['#24563c', '#3c8a55', '#8cc873']
}
export const PETALS = ['#ff76a4', '#ff8f3c', '#f7f3e4', '#ffd84a', '#b78bff']

export const block = (p, colors, x, y, w, h, light = 0.45) =>
  rect(p, x, y, w, h, (a, b) =>
    p.shade(
      a,
      b,
      colors,
      light + ((a - x) / w - 0.5) * 0.7 + (hash(a, b) - 0.5) * 0.08
    )
  )

export const pane = (p, x, y, w = 3, h = 4) => rect(p, x, y, w, h, LIGHT)

export const merlons = (p, x, y, w, color) => {
  for (let i = 0; i < w; i += 4) rect(p, x + i, y, 2, 2, color)
}

/* Plants. `green`: from dark to light */

export function leafy(p, [dark, mid, bright], x, y, tall) {
  rect(p, x, y - tall, 1, tall, dark)
  for (let j = 1; j < tall - 1; j += 2) {
    const reach = Math.max(1, Math.round((tall - j) * 0.42))
    rect(p, x - reach, y - j - 2, reach, 1, mid)
    rect(p, x + 1, y - j - 2, reach, 1, bright)
  }
}

export function flower(p, [, mid, bright], x, y, tall, color) {
  rect(p, x, y - tall, 1, tall, mid)
  p.set(x - 1, y - 2, bright)
  p.set(x + 1, y - 3, bright)
  rect(p, x - 1, y - tall - 1, 3, 1, color)
  rect(p, x, y - tall - 2, 1, 3, color)
  p.set(x, y - tall - 1, '#f5c651')
}

const crown = (p, green, x, y, rx, ry, seed, fruit) =>
  ellipse(p, x, y, rx, ry, (u, v, a, b) => {
    if (fruit && hash(a + seed, b) > 0.93) return fruit
    p.shade(a, b, green, 0.5 + u * 0.3 - v * 0.42 + (hash(a, b) - 0.5) * 0.35)
  })

export const bush = (p, green, x, y, r, fruit) =>
  crown(p, green, x, y - r + 1, r + 1, r, x, fruit)

export function tree(p, c, green, x, y, tall, fruit) {
  rect(p, x, y - tall * 0.5, 2, tall * 0.5, c.wood[1])
  rect(p, x, y - tall * 0.5, 1, tall * 0.5, c.wood[0])
  crown(p, green, x + 0.5, y - tall * 0.66, tall * 0.42, tall * 0.36, x, fruit)
}

export function pot(p, x, y, w = 5) {
  rect(p, x, y - 4, w, 1, '#e08a4c')
  rect(p, x + 1, y - 3, w - 2, 3, '#b5602f')
}

/** A tunnel with its rows of seedlings inside. */
export function greenhouse(p, c, [, mid, bright], x, y, w, h) {
  glow(p, x + w / 2, y - h / 2, w * 0.7, h, LIGHT, 0.35)
  for (let a = 0; a <= w; a++) {
    const u = (a / w) * 2 - 1
    const top = Math.round(h * Math.sqrt(1 - Math.abs(u) ** 3.2))
    for (let b = 0; b < top; b++) {
      const rib = a % 7 === 0 || b === top - 1
      const color = rib ? c.pale[3] : (a + b) % 9 < 2 ? c.pale[2] : null
      if (color) p.set(x + a, y - 1 - b, color)
      else tint(p, x + a, y - 1 - b, c.pale[2], 0.35)
    }
    if (a > 1 && a < w - 1 && a % 7)
      for (const b of [1, 5])
        rect(p, x + a, y - b - (a % 2), 1, 1 + (a % 2), a % 2 ? bright : mid)
  }
  const door = x + Math.round(w / 2) - 2
  rect(p, door, y - 8, 5, 8, c.wood[0])
  rect(p, door + 1, y - 7, 3, 7, LIGHT)
}

/* Where one studies */

export function books(p, c, x, y, w, h) {
  rect(p, x, y - h, w, h, c.wood[0])
  for (let b = y - h + 1; b < y - 2; b += 6) {
    rect(p, x + 1, b, w - 2, 5, c.line)
    for (let a = 1; a < w - 1; a++) {
      const tall = 3 + Math.floor(hash(x + a, b) * 3)
      const colors = [c.roof[3], '#6fb4ff', LIGHT, '#5fd39a', c.pale[2]]
      if (hash(a + x, b + 9) > 0.12)
        rect(
          p,
          x + a,
          b + 5 - tall,
          1,
          tall,
          colors[Math.floor(hash(a, b + x) * 5)]
        )
    }
    rect(p, x, b + 5, w, 1, c.wood[1])
  }
}

/** `y` is its top. `code`: lines of [column, row, length, color]. */
export function screen(p, c, x, y, w, h, code) {
  rect(p, x, y, w, h, c.pale[1])
  rect(p, x + 1, y + 1, w - 2, h - 2, '#07140f')
  code.forEach(([a, row, long, color = c.screen]) =>
    rect(p, x + 2 + a, y + 2 + row * 2, long, 1, color)
  )
  rect(p, x + w / 2 - 2, y + h, 4, 1, c.pale[0])
  glow(p, x + w / 2, y + h / 2, w, h, c.screen, 0.22)
}

export function desk(p, c, x, y, w) {
  rect(p, x, y - 7, w, 1, c.wood[1])
  rect(p, x, y - 6, w, 1, c.wood[0])
  for (const a of [1, w - 2]) rect(p, x + a, y - 5, 1, 5, c.wood[0])
}

export const keys = (p, c, x, y) => rect(p, x, y - 8, 6, 1, c.pale[3])

export function rack(p, c, x, y, seed, floors = 5) {
  const h = floors * 4
  rect(p, x, y - h, 12, h, c.pale[0])
  rect(p, x + 1, y - h + 1, 10, h - 2, c.line)
  for (let b = 0; b < floors; b++) {
    const top = y - h + 2 + b * 3.5
    rect(p, x + 2, top, 8, 2, c.wall[1])
    for (const a of [3, 5, 8])
      p.set(
        x + a,
        top,
        hash(seed + a, b) > 0.45
          ? c.screen
          : hash(a, seed) > 0.5
            ? '#ff8f3c'
            : c.line
      )
  }
}

export function database(p, c, x, y, w, floors) {
  for (let b = 0; b < floors; b++) {
    const base = y - 1 - b * 5
    rect(p, x, base - 4, w, 4, (a, q) =>
      p.shade(a, q, c.pale, 0.2 + ((a - x) / w) * 0.6)
    )
    rect(p, x + 1, base, w - 2, 1, c.pale[0])
    rect(p, x + 1, base - 5, w - 2, 1, c.pale[3])
    p.set(x + w - 3, base - 2, c.screen)
  }
}

/** Boxes and arrows. `y` is its top. */
export function board(p, c, x, y, w) {
  rect(p, x, y, w, 13, c.wood[1])
  rect(p, x + 1, y + 1, w - 2, 11, '#f7f3e4')
  const ink = c.line
  for (const [a, b, color] of [
    [3, 2, '#6fb4ff'],
    [12, 2, '#ff8f3c'],
    [12, 7, '#5fd39a']
  ])
    rect(p, x + a, y + 1 + b, 5, 3, color)
  rect(p, x + 8, y + 4, 4, 1, ink)
  rect(p, x + 14, y + 6, 1, 2, ink)
  rect(p, x + 3, y + 9, 6, 1, ink)
  rect(p, x + 19, y + 4, 3, 1, ink)
  rect(p, x + 19, y + 9, 3, 1, ink)
}

/** The diploma, with its cap on. */
export function diploma(p, c, x, y, cap) {
  rect(p, x, y - 4, 11, 4, c.wall[2])
  rect(p, x - 1, y - 5, 13, 1, c.wall[3])
  glow(p, x + 5, y - 11, 13, 12, LIGHT, 0.4)
  rect(p, x + 1, y - 8, 9, 3, '#f7f3e4')
  rect(p, x + 4, y - 8, 2, 3, '#dd453e')
  for (const [a, b, w] of [
    [4, 15, 3],
    [2, 14, 7],
    [0, 13, 11],
    [2, 12, 7],
    [3, 11, 5],
    [3, 10, 5]
  ])
    rect(p, x + a, y - b, w, 1, b > 12 ? cap[1] : cap[0])
  rect(p, x + 10, y - 13, 1, 4, LIGHT)
}
export const capOf = name =>
  name === 'dawn' ? ['#2c1529', '#5b3557'] : ['#2a3a86', '#5f7ce0']

/** A lamp hanging from `y`. */
export function lamp(p, c, x, y, reach = 1) {
  rect(p, x, y, 1, 2, c.line)
  rect(p, x - 1, y + 2, 3, 1, '#fff1c2')
  glow(p, x, y + 6, 17 * reach, 15 * reach, LIGHT, 0.34)
}

/* The workshop of the technical school */

/** A panel with its breakers; some are on. */
export function breakers(p, c, x, y, w, h) {
  rect(p, x, y, w, h, c.pale[1])
  rect(p, x + 1, y + 1, w - 2, h - 2, c.pale[3])
  for (let b = y + 2; b < y + h - 3; b += 4)
    for (let a = x + 2; a < x + w - 2; a += 2)
      rect(p, a, b, 1, 3, hash(a, b) > 0.3 ? c.line : '#dd453e')
}

/** `long`: its wire, from the ceiling. */
export function bulb(p, c, x, y, long) {
  rect(p, x, y, 1, long, c.line)
  rect(p, x - 1, y + long, 3, 1, c.wood[0])
  rect(p, x - 1, y + long + 1, 3, 3, '#ffe08a')
  p.set(x, y + long + 2, '#ffffff')
  glow(p, x, y + long + 3, 17, 15, LIGHT, 0.45)
}

/** With a coil, a tester and its two probes. */
export function workbench(p, c, x, y, w) {
  rect(p, x, y - 9, w, 2, c.wood[1])
  rect(p, x, y - 7, w, 1, c.wood[0])
  for (const a of [1, w - 3]) rect(p, x + a, y - 6, 2, 6, c.wood[0])
  rect(p, x + 2, y - 14, 7, 5, a => (a % 2 ? '#d98a4a' : '#8a4c2c'))
  rect(p, x + 1, y - 13, 9, 3, a => (a % 2 ? '#d98a4a' : '#8a4c2c'))
  const t = x + w - 7
  rect(p, t, y - 16, 5, 7, '#f5a63c')
  rect(p, t + 1, y - 15, 3, 2, '#07140f')
  p.set(t + 2, y - 11, c.line)
  rect(p, t - 3, y - 10, 3, 1, '#dd453e')
}
