// The way of the Experience section (src/components/Way.astro): the places
// that stand on the line, the one who walks it, the land behind and the plants
// of the nursery, which grow all along.
import { Canvas, bayer, clamp, hash, noise } from './canvas.mjs'
import { curve, ellipse, line, poly, rect } from './paint.mjs'

const LIGHT = '#ffcf6b'
const LOOK = {
  night: {
    wall: ['#1a2456', '#28367c', '#3c52a6', '#6f8ad8'],
    pale: ['#46579a', '#7588c4', '#a9bae2', '#e2ebfa'],
    roof: ['#3d1626', '#61213a', '#8c2f42', '#b8484a'],
    line: '#0a1030',
    wood: ['#54301c', '#94602f'],
    wire: '#4a5fae'
  },
  dawn: {
    wall: ['#a87458', '#c9966e', '#e0b685', '#f3d8a6'],
    pale: ['#b99c86', '#d6bd9f', '#eedcbd', '#fff8e6'],
    roof: ['#6b2430', '#8c2f38', '#b5452a', '#dc6a38'],
    line: '#3a1c33',
    wood: ['#54301c', '#94602f'],
    wire: '#7a4c4a'
  },
  blood: {
    wall: ['#341020', '#51182b', '#762438', '#a8424a'],
    pale: ['#6b3a48', '#96606a', '#c4918e', '#f3d3c4'],
    roof: ['#250b19', '#4d1222', '#8c1f2b', '#cf3d34'],
    line: '#0d0409',
    wood: ['#3d1c18', '#7a4530'],
    wire: '#7d3a44'
  }
}

const HEIGHT = 46
// Where each drawing starts in the sheet and how wide it is. Way.astro has the
// same numbers
const CELLS = { school: [0, 36], plant: [36, 52], tower: [88, 36] }
const WALKER = [124, 18]

const cell = (p, [left, width], draw) => {
  const own = new Canvas(width, HEIGHT)
  draw(own, width)
  own.data.forEach((_, i) => {
    if (i % 4 || !own.data[i + 3]) return
    const n = i / 4
    const at = (Math.floor(n / width) * p.width + left + (n % width)) * 4
    own.data.copy(p.data, at, i, i + 4)
  })
}

const block = (p, colors, x, y, w, h, light = 0.45) =>
  rect(p, x, y, w, h, (a, b) =>
    p.shade(
      a,
      b,
      colors,
      light + ((a - x) / w - 0.5) * 0.7 + (hash(a, b) - 0.5) * 0.08
    )
  )

const pane = (p, x, y, w = 3, h = 4) => rect(p, x, y, w, h, LIGHT)

// The technical school: a workshop and its pole
function school(p, c) {
  const y = HEIGHT
  block(p, c.wall, 12, y - 18, 22, 18)
  poly(
    p,
    [
      [10, y - 17],
      [16, y - 27],
      [31, y - 27],
      [36, y - 17]
    ],
    (a, b) => p.shade(a, b, c.roof, 0.25 + (a - 10) / 34 - (b % 3 ? 0 : 0.25))
  )
  rect(p, 10, y - 17, 26, 1, c.line)
  rect(p, 25, y - 11, 6, 11, c.wood[0])
  rect(p, 26, y - 10, 4, 10, LIGHT)
  pane(p, 15, y - 13, 6, 5)
  rect(p, 18, y - 13, 1, 5, c.wood[1])
  // Pole, crossarm and the cable down to the roof
  for (const from of [1, 9])
    line(p, curve([from, y - 40], [15, y - 27], [20, y - 27]), c.wire)
  rect(p, 4, y - 44, 2, 44, c.wood[0])
  rect(p, 5, y - 43, 1, 43, c.wood[1])
  rect(p, 0, y - 39, 11, 1, c.wood[1])
  for (const x of [1, 9]) rect(p, x, y - 42, 1, 3, '#93ecff')
}

// The nuclear plant: reactor, turbine hall and chimney
function plant(p, c) {
  const y = HEIGHT
  const [cx, r] = [15, 14]
  block(p, c.wall, 26, y - 19, 24, 19)
  rect(p, 26, y - 19, 24, 1, c.wall[3])
  for (let i = 0; i < 4; i++) {
    pane(p, 31 + i * 5, y - 14, 2, 3)
    if (i !== 1) pane(p, 31 + i * 5, y - 7, 2, 3)
  }
  rect(p, 45, y - 34, 3, 16, c.pale[1])
  rect(p, 47, y - 34, 1, 16, c.pale[3])
  for (const b of [32, 27]) rect(p, 45, y - b, 3, 2, '#dd453e')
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

// Today: a tower with its banner, and someone talking
function tower(p, c) {
  const y = HEIGHT
  const top = y - 27
  block(p, c.wall, 2, y - 15, 28, 15, 0.35)
  for (let x = 2; x < 30; x += 4) rect(p, x, y - 17, 2, 2, c.wall[1])
  block(p, c.wall, 8, top, 16, 27, 0.55)
  rect(p, 7, top - 1, 18, 2, c.wall[3])
  for (let x = 7; x < 25; x += 4) rect(p, x, top - 3, 2, 2, c.wall[3])
  rect(p, 13, y - 9, 6, 9, c.wood[0])
  rect(p, 14, y - 8, 4, 8, LIGHT)
  pane(p, 11, top + 5, 2, 4)
  pane(p, 19, top + 5, 2, 4)
  pane(p, 4, y - 10, 2, 3)
  pane(p, 26, y - 10, 2, 3)
  // The bubble
  rect(p, 13, 1, 20, 11, c.line)
  rect(p, 12, 2, 22, 9, c.line)
  rect(p, 13, 2, 20, 9, '#f7f3e4')
  rect(p, 16, 11, 5, 2, c.line)
  rect(p, 17, 11, 3, 1, '#f7f3e4')
  rect(p, 16, 13, 3, 1, c.line)
  for (const x of [17, 22, 27]) rect(p, x, 5, 2, 2, c.roof[2])
}

function walker(p, palette) {
  const y = HEIGHT
  const { blade } = palette
  // Lighter than in the landscapes: here there is no sky behind
  const cloak = palette.stars ? palette.cape : palette.cloak
  const rim = palette.stars ? palette.sky[5] : palette.sky[1]
  rect(p, 4, y - 17, 4, 5, cloak)
  rect(p, 3, y - 16, 5, 3, cloak)
  rect(p, 3, y - 12, 7, 4, cloak)
  rect(p, 2, y - 8, 8, 6, cloak)
  rect(p, 3, y - 2, 2, 2, cloak)
  rect(p, 7, y - 2, 2, 2, cloak)
  for (const [a, b, h] of [
    [8, 16, 3],
    [9, 12, 3],
    [10, 8, 6]
  ])
    rect(p, a, y - b, 1, h, rim)
  rect(p, 11, y - 9, 1, 3, '#b9c3d6')
  for (let i = 0; i < 12; i++) {
    const x = 11 + Math.round(i * 0.3)
    rect(p, x, y - 10 - i, 2, 1, blade)
    if (palette.stars) rect(p, x, y - 10 - i, 1, 1, '#ffffff')
  }
}

export function way(palette, name) {
  const c = LOOK[name]
  const p = new Canvas(WALKER[0] + WALKER[1], HEIGHT)
  cell(p, CELLS.school, own => school(own, c))
  cell(p, CELLS.plant, own => plant(own, c))
  cell(p, CELLS.tower, own => tower(own, c))
  cell(p, WALKER, own => walker(own, palette))
  return p
}

// Pines far behind. Its two ends meet, to repeat it
export function wayLand(palette, { width, height }) {
  const p = new Canvas(width, height)
  const round = (x, seed) => {
    const t = x / width
    return noise(x / 13, seed) * (1 - t) + noise((x - width) / 13, seed) * t
  }
  for (let x = 0; x < width; x++) {
    const top = Math.floor(height - 2 - round(x, 4) * 7)
    rect(p, x, top, 1, height - top, palette.mid)
  }
  for (let i = 0; i < width / 9; i++) {
    const x = Math.floor(i * 9 + hash(i, 5) * 6)
    const tall = Math.floor(8 + hash(i, 6) * (height - 10))
    for (let j = 0; j < tall; j++) {
      const half = Math.floor((j % 4) * 0.5 + j * 0.2)
      for (let a = -half; a <= half; a++)
        p.set((x + a + width) % width, height - tall + j, palette.mid)
    }
  }
  // Lighter at the top: it is far away
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++)
      if (clamp(y / height + 0.45) < bayer(x, y))
        p.data[(y * width + x) * 4 + 3] = 0
  return p
}

// The nursery: a row of plants, to repeat
export function plants({ width, height }) {
  const p = new Canvas(width, height)
  const [dark, mid, bright] = ['#1f6b43', '#2f9a5a', '#6fd67f']
  const leafy = (x, tall) => {
    rect(p, x, height - tall, 1, tall, dark)
    for (let j = 1; j < tall - 1; j += 2) {
      const reach = Math.max(1, Math.round((tall - j) * 0.45))
      rect(p, x - reach, height - j - 2, reach, 1, mid)
      rect(p, x + 1, height - j - 2, reach, 1, bright)
    }
  }
  const flower = (x, tall, color) => {
    rect(p, x, height - tall, 1, tall, mid)
    rect(p, x - 1, height - 3, 1, 1, bright)
    rect(p, x + 1, height - 4, 1, 1, bright)
    rect(p, x - 1, height - tall - 1, 3, 1, color)
    rect(p, x, height - tall - 2, 1, 3, color)
    rect(p, x, height - tall - 1, 1, 1, '#f5c651')
  }
  const bush = (x, r) =>
    ellipse(p, x, height - r + 1, r + 1, r, (u, v, a, b) =>
      p.shade(a, b, [dark, mid, bright], 0.5 + u * 0.3 - v * 0.4)
    )
  leafy(5, 9)
  flower(13, 6, '#ff76a4')
  bush(22, 4)
  flower(31, 7, '#ff8f3c')
  leafy(39, 7)
  // One in its pot
  leafy(48, 11)
  rect(p, 46, height - 4, 5, 1, '#e08a4c')
  rect(p, 47, height - 3, 3, 3, '#b5602f')
  flower(56, 5, '#f7f3e4')
  bush(63, 3)
  flower(71, 7, '#ff76a4')
  return p
}
