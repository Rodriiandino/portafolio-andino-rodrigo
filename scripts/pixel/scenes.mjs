// The landscapes of the site. Every size is in drawn pixels: the CSS shows each
// one at 3 or 4 screen pixels.
import { Canvas, bayer, clamp, clouds, hash, noise } from './canvas.mjs'
import { K, KNIGHT, WATCHER } from './sprites.mjs'

const STEEL = ['#3d4356', '#626a82', '#8f98b0', '#c3cad9']
const FIRE = [
  '#3a0d12',
  '#7d1a1c',
  '#c2341f',
  '#ef6a24',
  '#ffa53a',
  '#ffd76a',
  '#fff6c9'
]
const WINDOW = '#ffcf6b'

// `horizon`: rows from the top where the sky is brightest. `calm`: rows at the
// top that stay in the first color, so it can go on as a flat background.
// `clear`: where a text goes, without stars
export function sky(
  p,
  { sky: ramp, stars },
  horizon,
  { calm = 0, glow = 0.5, clear = () => false } = {}
) {
  const depth = Math.min(horizon, 150)
  for (let y = 0; y < p.height; y++)
    for (let x = 0; x < p.width; x++) {
      const t = clamp((y - horizon + depth) / depth)
      const near = 1 - Math.min(1, Math.abs(x / p.width - glow) * 1.1)
      const wave = clouds(x / 46 + 3, y / 17) - 0.47
      const detail = clouds(x / 22 + 40, y / 9 + 8) - 0.5
      const quiet = calm ? clamp(y / calm) : 1
      p.shade(
        x,
        y,
        ramp,
        (t ** 1.5 * 0.86 * (0.7 + near * 0.35) + wave * 0.8 + detail * 0.24) *
          quiet
      )
    }
  const count = ((p.width * horizon) / 110) * stars
  for (let i = 0; i < count; i++) {
    const x = Math.floor(hash(i, 1) * p.width)
    const y = Math.floor(hash(i, 2) ** 1.2 * horizon * 0.92)
    if (clear(x, y)) continue
    const size = hash(i, 3)
    p.set(x, y, size > 0.8 ? '#ffffff' : ramp[5])
    if (size > 0.965)
      for (const [a, b] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ])
        p.set(x + a, y + b, ramp[4])
  }
}

function halo(p, { sky: ramp, halo: tone }, cx, cy, r) {
  if (!tone) return
  p.disc(cx, cy, Math.round(r * 1.7), (x, y, u, v) => {
    const far = Math.hypot(u, v) * 1.7
    if (far > 1 && (1.7 - far) * 0.55 > bayer(x, y)) p.set(x, y, ramp[tone])
  })
}

export function moon(p, palette, cx, cy, r) {
  halo(p, palette, cx, cy, r)
  p.disc(cx, cy, r, (x, y, u, v) => {
    const edge = Math.max(0, Math.hypot(u, v) - 0.72) * 0.7
    const spots =
      clouds((u + 3) / 0.42 + 7, (v + 3) / 0.42) - (palette.stars ? 0.5 : 0.42)
    p.shade(x, y, palette.moon, 0.78 - u * 0.42 - v * 0.3 - edge + spots * 1.1)
  })
}

// "That's no moon"
function station(p, palette, cx, cy, r) {
  halo(p, palette, cx, cy, r)
  p.disc(cx, cy, r, (x, y, u, v) => {
    const edge = Math.max(0, Math.hypot(u, v) - 0.72) * 0.7
    const plate = hash(Math.floor((x - cx + 90) / 3), Math.floor((y - cy) / 2))
    p.shade(
      x,
      y,
      STEEL,
      0.78 - u * 0.42 - v * 0.3 - edge + (plate - 0.5) * 0.22,
      1.6
    )
    if (Math.abs(v) < 0.045) p.set(x, y, '#232838')
    const dish = Math.hypot(u + 0.3, v + 0.42)
    if (dish < 0.27)
      p.shade(x, y, STEEL, 0.3 + (u + v + 0.72) * 1.3 + dish * 0.8)
    if (dish < 0.06) p.set(x, y, '#7dff9a')
  })
}

export function ridge(p, base, height, width, seed, color, rim) {
  for (let x = 0; x < p.width; x++) {
    const top = Math.floor(base - clouds(x / width + seed, seed) * height)
    p.rect(x, top, 1, p.height - top, color)
    if (rim && noise(x / 5, seed) > 0.45) p.set(x, top, rim)
  }
}

export function pine(p, x, y, height, color) {
  for (let j = 0; j < height; j++) {
    const half = Math.floor((j % 5) * 0.55 + j * 0.27)
    p.rect(x - half, y - height + j, half * 2 + 1, 1, color)
  }
  p.rect(x, y - 1, 1, 3, color)
}

function tower(p, x, y, w, h, { color, rim, spire = 0, windows = [] }) {
  const middle = x + (w >> 1)
  p.rect(x, y - h, w, h, color)
  for (let j = 0; j < h * 0.8; j++)
    if (j < h * 0.45 || j % 3) p.set(x + w - 1, y - h + j, rim)
  for (let j = 0; j < spire; j++) {
    const half = Math.round(((w / 2 + 1) * j) / spire)
    p.rect(middle - half, y - h - spire + j, half * 2 + (w & 1), 1, color)
    if (half) p.set(middle + half - 1, y - h - spire + j, rim)
  }
  if (spire) p.rect(middle, y - h - spire - 3, 1, 3, color)
  else {
    p.rect(x - 1, y - h - 2, w + 2, 2, color)
    for (let i = -1; i < w + 1; i += 4) p.rect(x + i, y - h - 4, 2, 2, color)
  }
  for (const [a, b] of windows) p.rect(x + a, y - h + b, 1 + (w > 9), 3, WINDOW)
}

export function castle(p, { rim }, color, x, y, k) {
  const z = n => Math.round(n * k)
  const build = (dx, w, h, spire, ...windows) =>
    tower(p, x + z(dx), y, z(w), z(h), {
      color,
      rim,
      spire: z(spire),
      windows: windows.map(([a, b]) => [z(a), z(b)])
    })
  build(-30, 9, 24, 17, [4, 6])
  build(-20, 16, 32, 0, [3, 8], [9, 16])
  build(12, 18, 28, 0, [6, 9])
  build(27, 8, 38, 15, [3, 8])
  build(-7, 14, 56, 26, [3, 8], [8, 18], [5, 32])
  build(-12, 5, 44, 14)
  build(9, 5, 38, 13)
}

function watcher(p, palette, x, y) {
  p.sprite(WATCHER, x - 8, y - 23, {
    h: palette.cloak,
    c: palette.cloak,
    b: palette.cloak,
    l: palette.stars ? palette.sky[4] : palette.sky[3],
    g: '#b9c3d6'
  })
  const hand = x + 7
  p.rect(hand - 1, y - 12, 3, 4, '#b9c3d6')
  p.rect(hand - 1, y - 11, 3, 1, '#39415f')
  for (let i = 0; i < 17; i++) {
    const lean = Math.floor(hand + i * 0.35)
    p.rect(lean - 1, y - 13 - i, 4, 1, palette.blade)
    p.rect(lean, y - 13 - i, 2, 1, '#ffffff')
  }
}

// End of the first screen: the bento floats in this sky
export function horizon(palette, { width, height, small }) {
  const p = new Canvas(width, height)
  const mid = width >> 1
  sky(p, palette, height - 18, { calm: 40, glow: 0.55 })
  if (small) {
    if (palette.stars) moon(p, palette, mid + 34, height - 52, 15)
    else {
      moon(p, palette, mid + 30, height - 45, 14)
      moon(p, palette, mid + 8, height - 53, 7)
    }
  } else if (palette.stars) moon(p, palette, mid + 96, height - 50, 21)
  else {
    moon(p, palette, mid + 92, height - 47, 20)
    moon(p, palette, mid + 56, height - 57, 10)
  }
  ridge(p, height - 6, 34, small ? 26 : 44, 5, palette.far, palette.rim)
  castle(
    p,
    palette,
    palette.stars ? palette.mid : palette.tree,
    small ? mid + 34 : mid + 98,
    height - 11,
    small ? 0.46 : 0.62
  )
  ridge(p, height - 3, 16, 30, 14, palette.mid)
  const spot = small ? mid - 34 : mid - 96
  for (let x = 0; x < width; x++) {
    const away = Math.abs(x - spot) / (small ? 34 : 70)
    const top = Math.floor(
      height - 9 + Math.min(7, away * away * 7) - noise(x / 7, 2) * 2
    )
    p.rect(x, top, 1, height - top, palette.ground)
  }
  watcher(p, palette, spot, height - 8)
  return p
}

// Skills: a rest by the fire. The flames are a strip apart (see `flames`)
export function camp(palette, { width, height, small }) {
  const p = new Canvas(width, height)
  const floor = height - 9
  const fire = (width >> 1) + (small ? 6 : 78)
  sky(p, palette, height - 14, {
    glow: fire / width,
    clear: small ? undefined : x => Math.abs(x - fire + 158) < 82
  })
  p.fadeTop(small ? 20 : 13)
  ridge(p, height - 6, 40, 34, 2, palette.far, palette.rim)
  ridge(p, height - 4, 26, 26, 11, palette.mid)
  for (let i = 0; i < width / 7; i++) {
    const x = i * 7 + hash(i, 5) * 6
    // A clearing around the fire
    const open = clamp(Math.abs(x - fire) / 60)
    pine(
      p,
      Math.floor(x),
      Math.floor(floor + 2 - hash(i, 8) * 3),
      Math.floor(9 + hash(i, 6) * 14 + open * 14),
      palette.tree
    )
  }
  for (let x = 0; x < width; x++) {
    const top = Math.floor(floor - noise(x / 9, 3) * 3)
    p.rect(x, top, 1, height - top, palette.ground)
    if (hash(x, 9) > 0.6) p.rect(x, top - 1, 1, 2, palette.ground)
  }
  const warm = ['#4a1f1c', '#8a3a1e', '#cf6a28', '#f5a04a']
  for (let y = floor - 2; y < height; y++)
    for (let x = fire - 60; x < fire + 60; x++) {
      const near = 1 - Math.hypot((x - fire) / 58, (y - floor) / 9)
      if (near > 0 && near * 0.85 > bayer(x, y))
        p.shade(x, y, warm, palette.stars ? near * 0.9 : 0.5 + near / 2)
    }
  p.sprite(KNIGHT, fire - 38, floor - 20, {
    r: '#dd453e',
    s: '#6f7893',
    l: '#ffb45e',
    k: '#120d18',
    w: '#c9b9a4',
    c: palette.cape,
    d: '#3d4560',
    t: '#7a4a2a',
    T: '#4a2a1c'
  })
  p.rect(fire + 1, floor - 25, 1, 24, K.s)
  p.rect(fire + 2, floor - 25, 1, 24, K.d)
  p.rect(fire - 3, floor - 26, 10, 2, K.G)
  p.rect(fire + 1, floor - 32, 2, 6, K.T)
  p.rect(fire + 1, floor - 33, 2, 1, K.g)
  p.rect(fire - 7, floor + 1, 17, 2, K.T)
  p.rect(fire - 5, floor, 13, 1, K.t)
  return p
}

// Frames of the fire, side by side
export function flames({ width, height, frames }) {
  const p = new Canvas(width * frames, height)
  const heat = new Uint8Array(width * height)
  let seed = 0
  const random = () => hash(++seed, 77)
  const step = () => {
    for (let x = 0; x < width; x++) {
      const side = Math.abs(x - (width - 1) / 2) / (width / 2)
      heat[(height - 1) * width + x] = side < 0.82 ? 24 - side * 8 : 0
    }
    for (let y = 0; y < height - 1; y++)
      for (let x = 0; x < width; x++) {
        const to = clamp(x + Math.floor(random() * 3) - 1, 0, width - 1)
        heat[y * width + to] = Math.max(
          0,
          heat[(y + 1) * width + x] - Math.floor(random() * 3.1)
        )
      }
  }
  for (let i = 0; i < 30; i++) step()
  for (let frame = 0; frame < frames; frame++) {
    step()
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++) {
        const v = heat[y * width + x]
        if (v > 4)
          p.set(
            frame * width + x,
            y,
            FIRE[Math.min(6, Math.floor((v - 4) / 3))]
          )
      }
  }
  return p
}

// Footer: the walls of the castle, far away
export function walls(palette, { width, height }) {
  const p = new Canvas(width, height)
  const mid = width >> 1
  const color = palette.stars ? palette.mid : palette.tree
  const { rim } = palette
  sky(p, palette, height - 6, { glow: 0.5 })
  p.fadeTop(24)
  ridge(p, height - 2, 26, 30, 21, palette.far, rim)
  const build = (dx, w, h, spire, ...windows) =>
    tower(p, mid + dx, height, w, h, { color, rim, spire, windows })
  build(-76, 11, 19, 0, [5, 6])
  build(-54, 7, 24, 11, [3, 6])
  build(-36, 22, 18, 0, [5, 6], [12, 6])
  build(-6, 12, 27, 15, [3, 7], [7, 14])
  build(18, 24, 17, 0, [6, 6], [14, 6])
  build(50, 8, 26, 12, [3, 7])
  build(66, 11, 16, 0, [5, 6])
  p.rect(mid - 82, height - 9, 164, 9, color)
  for (let i = 0; i < 164; i += 7)
    p.rect(mid - 82 + i, height - 11, 4, 2, color)
  for (let x = 0; x < width; x++) {
    const top = Math.floor(height - 2 - noise(x / 11, 6) * 4)
    p.rect(x, top, 1, height - top, palette.ground)
  }
  return p
}

// Card of the bento: a moon (or two suns) that hides something
export function orbit(palette, { width, height, secret }) {
  const p = new Canvas(width, height)
  const mid = width >> 1
  sky(p, palette, height + 14, { glow: 0.5 })
  if (secret) station(p, palette, mid, 32, 15)
  else if (palette.stars) moon(p, palette, mid, 32, 15)
  else {
    moon(p, palette, mid + 7, 34, 12)
    moon(p, palette, mid - 14, 25, 6)
  }
  ridge(p, height + 3, 18, 22, 9, palette.mid, palette.rim)
  ridge(p, height + 3, 9, 14, 3, palette.stars ? palette.ground : palette.far)
  return p
}

// Project page: the land under the picture of the project, which takes the
// place of the sky. Lower on the left, where the title goes
export function land(palette, { width, height, small }) {
  const p = new Canvas(width, height)
  const mid = width >> 1
  const rise = x => 0.3 + 0.7 * clamp((x - mid + (small ? 30 : 60)) / 70)
  const hills = (base, high, wide, seed, color, rim) => {
    for (let x = 0; x < width; x++) {
      const top = Math.floor(
        height - base - clouds(x / wide + seed, seed) * high * rise(x)
      )
      p.rect(x, top, 1, height - top, color)
      if (rim && noise(x / 5, seed) > 0.45) p.set(x, top, rim)
    }
  }
  hills(4, small ? 26 : 38, small ? 26 : 44, 5, palette.far, palette.rim)
  castle(
    p,
    palette,
    palette.stars ? palette.mid : palette.tree,
    small ? mid + 62 : mid + 104,
    height - 8,
    small ? 0.42 : 0.6
  )
  hills(2, 18, 30, 14, palette.mid)
  const spot = small ? mid + 26 : mid + 24
  for (let x = 0; x < width; x++) {
    const away = Math.abs(x - spot) / (small ? 30 : 60)
    const top = Math.floor(
      height - 8 + Math.min(7, away * away * 7) - noise(x / 7, 2) * 2
    )
    p.rect(x, top, 1, height - top, palette.ground)
  }
  watcher(p, palette, spot, height - 7)
  return p
}

// Bento: the sky behind the portrait, with the moon over a shoulder
export function backdrop(palette, { width, height }) {
  const p = new Canvas(width, height)
  sky(p, palette, height + 10, { glow: 0.3 })
  const [x, y, r] = [Math.round(width * 0.2), Math.round(height * 0.3), 13]
  if (palette.stars) moon(p, palette, x, y, r)
  else {
    moon(p, palette, x, y, r - 2)
    moon(p, palette, x + 15, y - 14, 6)
  }
  return p
}

// Not a picture but a mask: how a flat color breaks into pixels upwards
// `side`: the one that stays solid when it dissolves sideways
export function dissolve({ width, height, side }) {
  const p = new Canvas(width, height)
  p.rect(0, 0, width, height, '#000000')
  if (!side) p.fadeTop(height)
  else
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++) {
        const solid = (side === 'left' ? width - x : x + 1) / width
        if (solid < bayer(x, y)) p.data[(y * width + x) * 4 + 3] = 0
      }
  return p
}
