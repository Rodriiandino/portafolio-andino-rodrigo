// Redraws a photo as pixel art. Shrinking a photo is not enough: it keeps too
// many tones and loses the features. This flattens the light, chooses a few
// colors for the whole picture, dithers only between neighbor tones, cleans
// the loose pixels and draws the outline.
import sharp from 'sharp'
import { Canvas, bayer, clamp } from './canvas.mjs'

const toLinear = v =>
  (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
const toByte = v =>
  Math.round(
    255 * clamp(v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055)
  )

// OKLab: distances between colors match what the eye sees
function toLab([r, g, b]) {
  r = toLinear(r)
  g = toLinear(g)
  b = toLinear(b)
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  ]
}

function toHex([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  return (
    '#' +
    [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s
    ]
      .map(v => toByte(v).toString(16).padStart(2, '0'))
      .join('')
  )
}

const distance = (p, q) =>
  (p[0] - q[0]) ** 2 + 2.2 * ((p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2)

const nearest = (color, palette) => {
  let best = 0
  let second = 0
  let d1 = Infinity
  let d2 = Infinity
  palette.forEach((tone, i) => {
    const d = distance(color, tone)
    if (d < d1) {
      second = best
      d2 = d1
      best = i
      d1 = d
    } else if (d < d2) {
      second = i
      d2 = d
    }
  })
  return { best, second, d1, d2 }
}

// k-means without chance: the same photo always gives the same colors
function choosePalette(colors, size) {
  const sorted = [...colors].sort((p, q) => p[0] - q[0])
  // It starts from colors as far from each other as possible: a few pixels of
  // blue light or lips would vanish inside a crowd of blacks
  let palette = [sorted[Math.floor(sorted.length / 2)]]
  while (palette.length < size) {
    let far = colors[0]
    let max = -1
    for (const color of colors) {
      const d = nearest(color, palette).d1
      if (d > max) {
        max = d
        far = color
      }
    }
    palette.push(far)
  }
  for (let round = 0; round < 24; round++) {
    const sums = palette.map(() => [0, 0, 0, 0])
    for (const color of colors) {
      const sum = sums[nearest(color, palette).best]
      color.forEach((v, i) => (sum[i] += v))
      sum[3]++
    }
    palette = palette.map((tone, i) =>
      sums[i][3] ? sums[i].slice(0, 3).map(v => v / sums[i][3]) : tone
    )
  }
  return palette
}

export async function portrait(
  file,
  {
    width,
    height,
    crop,
    colors,
    face,
    tone = c => c,
    outline,
    dither = 0.5,
    sharp: edge = 1.4
  }
) {
  // Flat areas first, or every pore turns into noise. In its own pass: in the
  // same one sharp would do it after shrinking and erase the features
  const smooth = await sharp(file).extract(crop).median(5).png().toBuffer()
  const data = await sharp(smooth)
    .resize(width, height, { kernel: 'lanczos3', fit: 'fill' })
    .sharpen({ sigma: 0.7, m1: edge, m2: edge * 2 })
    .ensureAlpha()
    .raw()
    .toBuffer()

  const inside = (x, y) =>
    x >= 0 &&
    y >= 0 &&
    x < width &&
    y < height &&
    data[(y * width + x) * 4 + 3] > 140
  const lab = []
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const at = (y * width + x) * 4
      lab.push(
        inside(x, y)
          ? tone(toLab([data[at], data[at + 1], data[at + 2]]), x, y)
          : null
      )
    }
  // Most of the colors go to the face, which is a small part of the picture
  const inFace = i =>
    Math.hypot(
      ((i % width) / width - face.x) / face.rx,
      (Math.floor(i / width) / height - face.y) / face.ry
    ) < 1
  const palette = [
    ...choosePalette(
      lab.filter((color, i) => color && inFace(i)),
      face.colors
    ),
    ...choosePalette(
      lab.filter((color, i) => color && !inFace(i)),
      colors
    )
  ]

  let picked = lab.map((color, i) => {
    if (!color) return -1
    const { best, second, d1, d2 } = nearest(color, palette)
    const x = i % width
    const y = (i - x) / width
    const near = distance(palette[best], palette[second]) < 0.012
    const mix = Math.sqrt(d1) / (Math.sqrt(d1) + Math.sqrt(d2))
    return near && mix > 0.5 - dither * 0.25 && bayer(x, y) < mix
      ? second
      : best
  })

  // A pixel alone between equals reads as dirt
  picked = picked.map((own, i) => {
    if (own < 0) return own
    const x = i % width
    const around = [
      x > 0 ? picked[i - 1] : own,
      x < width - 1 ? picked[i + 1] : own,
      picked[i - width] ?? own,
      picked[i + width] ?? own
    ]
    const [first] = around
    return around.every(tone => tone === first) && first >= 0 ? first : own
  })

  const p = new Canvas(width, height)
  picked.forEach((tone, i) => {
    if (tone < 0) return
    const x = i % width
    const y = (i - x) / width
    const border =
      outline &&
      ((x > 0 && !inside(x - 1, y)) ||
        (x < width - 1 && !inside(x + 1, y)) ||
        (y > 0 && !inside(x, y - 1)))
    p.set(x, y, border ? outline : toHex(palette[tone]))
  })
  return p
}
