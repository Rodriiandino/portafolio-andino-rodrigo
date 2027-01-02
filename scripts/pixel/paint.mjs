// What the project covers (covers/*.mjs) are drawn with, on top of Canvas:
// shapes, light, letters and the traveler who visits every place.
import { Canvas, bayer, clamp, clouds, hash } from './canvas.mjs'
import { WATCHER } from './sprites.mjs'

export { bayer, clamp, clouds, hash }

const rgb = color => {
  const n = parseInt(color.slice(1), 16)
  return [n >> 16, (n >> 8) & 255, n & 255]
}

// A color, or a function (x, y) that returns it or draws by itself
const put = (p, x, y, paint) => {
  const color = typeof paint === 'function' ? paint(x, y) : paint
  if (color) p.set(x, y, color)
}

/** Paint that picks from a ramp of colors, dithered. `value(x, y)`: 0 to 1. */
export const ramp = (p, colors, value, bands) => (x, y) =>
  p.shade(x, y, colors, value(x, y), bands)

export function rect(p, x, y, w, h, paint) {
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++)
      put(p, Math.round(x) + i, Math.round(y) + j, paint)
}

/** `paint(u, v, x, y)`, with `u` and `v` from -1 to 1. */
export function ellipse(p, cx, cy, rx, ry, paint) {
  for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
    for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
      const u = (x - cx) / (rx + 0.3)
      const v = (y - cy) / (ry + 0.3)
      if (u * u + v * v > 1) continue
      const color = typeof paint === 'function' ? paint(u, v, x, y) : paint
      if (color) p.set(x, y, color)
    }
}

export function poly(p, points, paint) {
  const ys = points.map(([, y]) => y)
  for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const cuts = []
    points.forEach(([x1, y1], i) => {
      const [x2, y2] = points[(i + 1) % points.length]
      if (y1 <= y !== y2 <= y)
        cuts.push(x1 + ((y - y1) / (y2 - y1)) * (x2 - x1))
    })
    cuts.sort((a, b) => a - b)
    for (let i = 0; i < cuts.length; i += 2)
      for (let x = Math.round(cuts[i]); x < Math.round(cuts[i + 1]); x++)
        put(p, x, y, paint)
  }
}

/** Through every point, `width` pixels thick. */
export function line(p, points, paint, width = 1) {
  for (let i = 1; i < points.length; i++) {
    const [x1, y1] = points[i - 1]
    const [x2, y2] = points[i]
    const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1), 1)
    for (let s = 0; s <= steps; s++) {
      const x = Math.round(x1 + ((x2 - x1) * s) / steps - (width - 1) / 2)
      const y = Math.round(y1 + ((y2 - y1) * s) / steps - (width - 1) / 2)
      for (let j = 0; j < width; j++)
        for (let i = 0; i < width; i++) put(p, x + i, y + j, paint)
    }
  }
}

/** Points of a quadratic curve, for `line`. */
export const curve = ([x1, y1], [cx, cy], [x2, y2], steps = 24) =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps
    const a = (1 - t) ** 2
    const b = 2 * t * (1 - t)
    return [a * x1 + b * cx + t * t * x2, a * y1 + b * cy + t * t * y2]
  })

/** Draws apart and puts it on `p` with an outline, so it reads on anything. */
export function figure(p, draw, outline) {
  const own = new Canvas(p.width, p.height)
  draw(own)
  const solid = (x, y) =>
    x >= 0 &&
    y >= 0 &&
    x < own.width &&
    y < own.height &&
    own.data[(y * own.width + x) * 4 + 3] > 0
  for (let y = 0; y < p.height; y++)
    for (let x = 0; x < p.width; x++) {
      const at = (y * p.width + x) * 4
      if (solid(x, y)) own.data.copy(p.data, at, at, at + 4)
      else if (
        outline &&
        (solid(x + 1, y) ||
          solid(x - 1, y) ||
          solid(x, y + 1) ||
          solid(x, y - 1))
      )
        p.set(x, y, outline)
    }
}

/** Mixes a color into what is already there, in steps: light, haze, shadow. */
export function tint(p, x, y, color, amount) {
  x = Math.floor(x)
  y = Math.floor(y)
  if (x < 0 || y < 0 || x >= p.width || y >= p.height || amount <= 0) return
  const level = Math.floor(clamp(amount) * 6 + bayer(x, y)) / 6
  if (!level) return
  const at = (y * p.width + x) * 4
  rgb(color).forEach((value, i) => {
    p.data[at + i] += (value - p.data[at + i]) * Math.min(1, level)
  })
}

export function glow(p, cx, cy, rx, ry, color, strength = 0.8) {
  for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
    for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
      const far = Math.hypot((x - cx) / rx, (y - cy) / ry)
      if (far < 1) tint(p, x, y, color, strength * (1 - far) ** 1.5)
    }
}

export function stars(p, count, bottom, color, bright = '#ffffff') {
  for (let i = 0; i < count; i++) {
    const x = Math.floor(hash(i, 11) * p.width)
    const y = Math.floor(hash(i, 12) ** 1.3 * bottom)
    p.set(x, y, hash(i, 13) > 0.75 ? bright : color)
    if (hash(i, 14) > 0.94)
      for (const [a, b] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ])
        p.set(x + a, y + b, color)
  }
}

/** Rows of land up to the bottom. `top(x)` is its outline. */
export function land(p, top, paint, rim) {
  for (let x = 0; x < p.width; x++) {
    const start = Math.round(top(x))
    for (let y = start; y < p.height; y++) put(p, x, y, paint)
    if (rim) put(p, x, start, rim)
  }
}

const FONT = {
  A: '0e11111f111111',
  B: '1e11111e11111e',
  C: '0e11101010110e',
  D: '1e11111111111e',
  E: '1f10101e10101f',
  F: '1f10101e101010',
  G: '0e11101713110f',
  H: '1111111f111111',
  I: '0e04040404040e',
  J: '0702020202120c',
  K: '11121418141211',
  L: '1010101010101f',
  M: '111b1515111111',
  N: '11191915131311',
  O: '0e11111111110e',
  P: '1e11111e101010',
  Q: '0e11111115120d',
  R: '1e11111e141211',
  S: '0f10100e01011e',
  T: '1f040404040404',
  U: '1111111111110e',
  V: '11111111110a04',
  W: '1111111515150a',
  X: '11110a040a1111',
  Y: '11110a04040404',
  Z: '1f01020408101f',
  0: '0e11131519110e',
  1: '040c040404040e',
  2: '0e11010204081f',
  3: '1f02040201110e',
  4: '02060a121f0202',
  5: '1f101e0101110e',
  6: '0608101e11110e',
  7: '1f010204080808',
  8: '0e11110e11110e',
  9: '0e11110f01020c',
  '?': '0e110102040004',
  '!': '04040404040004',
  $: '040f140e051e04',
  '.': '00000000000c0c',
  '/': '01020204080810',
  '+': '0004041f040400',
  '-': '0000001f000000',
  '♥': '00000a1f1f0e04',
  ア: '1f010506040408',
  イ: '02040c14040404',
  ウ: '041f1101020408',
  カ: '081f0909091112',
  サ: '0a1f0a0a020408',
  ナ: '04041f04040810',
  メ: '01010a04060910'
}

/** Letters of 5x7. `at(x, y)` moves each pixel, for slanted surfaces. */
export function text(p, words, x, y, paint, { scale = 1, at, gap = 1 } = {}) {
  ;[...words].forEach((letter, n) => {
    const rows = FONT[letter]
    if (!rows) return
    for (let j = 0; j < 7; j++) {
      const bits = parseInt(rows.slice(j * 2, j * 2 + 2), 16)
      for (let i = 0; i < 5; i++)
        if ((bits >> (4 - i)) & 1)
          for (let b = 0; b < scale; b++)
            for (let a = 0; a < scale; a++) {
              const dx = (n * (5 + gap) + i) * scale + a
              const dy = j * scale + b
              const [px, py] = at ? at(dx, dy) : [dx, dy]
              put(p, Math.round(x + px), Math.round(y + py), paint)
            }
    }
  })
}
export const textWidth = (words, scale = 1, gap = 1) =>
  ([...words].length * (5 + gap) - gap) * scale

/** The traveler of the landscapes. `x` is the middle, `y` the ground. */
export function traveler(
  p,
  x,
  y,
  { blade = '#6fb4ff', cloak = '#07060f', rim = '#3d63d8' } = {}
) {
  glow(p, x + 12, y - 20, 18, 22, blade, 0.45)
  p.sprite(WATCHER, x - 8, y - 23, {
    h: cloak,
    c: cloak,
    b: cloak,
    l: rim,
    g: '#b9c3d6'
  })
  rect(p, x + 6, y - 12, 3, 4, '#b9c3d6')
  for (let i = 0; i < 17; i++) {
    const lean = Math.floor(x + 7 + i * 0.35)
    rect(p, lean - 1, y - 13 - i, 4, 1, blade)
    rect(p, lean, y - 13 - i, 2, 1, '#ffffff')
  }
}
