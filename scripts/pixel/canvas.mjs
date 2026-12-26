// A tiny pixel canvas for Node: no dependencies, everything ordered-dithered so
// a handful of colors is enough for a whole sky.
const hex = color => {
  const n = parseInt(color.slice(1), 16)
  return [n >> 16, (n >> 8) & 255, n & 255]
}

const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36,
  14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41,
  51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23,
  61, 29, 53, 21
]
export const bayer = (x, y) => (BAYER[(y & 7) * 8 + (x & 7)] + 0.5) / 64

export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))

// Same input, same output: running the script again changes no image
export const hash = (x, y) => {
  let n = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263)) | 0
  n = Math.imul(n ^ (n >>> 13), 1274126177)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}

const smooth = t => t * t * (3 - 2 * t)

export const noise = (x, y) => {
  const i = Math.floor(x)
  const j = Math.floor(y)
  const u = smooth(x - i)
  const v = smooth(y - j)
  return (
    (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) +
    (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v
  )
}

export const clouds = (x, y) =>
  noise(x, y) * 0.5 +
  noise(x * 2.1 + 9, y * 2.1) * 0.27 +
  noise(x * 4.3, y * 4.3 + 5) * 0.15 +
  noise(x * 8.7 + 3, y * 8.7) * 0.08

export class Canvas {
  constructor(width, height) {
    this.width = width
    this.height = height
    this.data = Buffer.alloc(width * height * 4)
  }

  set(x, y, color) {
    x = Math.floor(x)
    y = Math.floor(y)
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) return
    const at = (y * this.width + x) * 4
    this.data.set(hex(color), at)
    this.data[at + 3] = 255
  }

  // `v` (0 to 1) picks a color of the ramp; `bands` above 1 keeps flat areas
  // and leaves the dither only at the edges
  shade(x, y, ramp, v, bands = 2) {
    const f = clamp(v) * (ramp.length - 1)
    let i = Math.floor(f)
    if ((f - i - 0.5) * bands + 0.5 > bayer(Math.floor(x), Math.floor(y))) i++
    this.set(x, y, ramp[Math.min(i, ramp.length - 1)])
  }

  rect(x, y, w, h, color) {
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) this.set(x + i, y + j, color)
  }

  disc(cx, cy, r, paint) {
    for (let y = -r; y <= r; y++)
      for (let x = -r; x <= r; x++)
        if (x * x + y * y <= r * r + r * 0.6)
          paint(cx + x, cy + y, x / r, y / r)
  }

  sprite(rows, x, y, colors) {
    rows.forEach((row, j) =>
      [...row].forEach((key, i) => {
        if (colors[key]) this.set(x + i, y + j, colors[key])
      })
    )
  }

  // Dissolves the first rows, so a scene has no hard edge on the page
  fadeTop(rows) {
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < this.width; x++)
        if (y / rows < bayer(x, y)) this.data[(y * this.width + x) * 4 + 3] = 0
  }
}
