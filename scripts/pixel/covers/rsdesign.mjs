// RSDesign: the black cube of the studio, floating in its own gallery
import {
  bayer,
  clouds,
  ellipse,
  figure,
  glow,
  hash,
  land,
  line,
  poly,
  ramp,
  rect,
  tint,
  traveler
} from '../paint.mjs'

const AIR = ['#0d1020', '#18203a', '#2a3a5c', '#486a8c', '#7fa9bd', '#c4dbe0']
const STONE = ['#10121e', '#1d2133', '#2e344c', '#4a5270', '#7580a0']
const BLUE = ['#0a0a52', '#1a1ad0', '#3a4bff', '#6f9bff', '#c6e4ff', '#ffffff']
const DARK = ['#05060c', '#10121c', '#1e2130', '#343a50']

// Bolder than the ones of paint.mjs: they go on a slanted side
const LETTERS = [
  'xxxxx...xxxxx',
  'xx..xx.xx....',
  'xx..xx.xx....',
  'xxxxx...xxxx.',
  'xxxx.......xx',
  'xx.xx......xx',
  'xx..xx.....xx',
  'xx..xx.xxxxx.'
]

export default p => {
  // Light comes in from above
  rect(
    p,
    0,
    0,
    240,
    240,
    ramp(
      p,
      AIR,
      (x, y) =>
        0.92 -
        Math.hypot((x - 120) / 150, (y - 74) / 150) +
        (clouds(x / 40, y / 40) - 0.5) * 0.35
    )
  )
  // Columns
  for (const [x, w] of [
    [4, 24],
    [44, 15],
    [181, 15],
    [212, 24]
  ]) {
    rect(
      p,
      x,
      0,
      w,
      190,
      ramp(p, STONE, a => 0.85 - ((a - x) / w) * 0.85)
    )
    for (let i = 3; i < w - 1; i += 4) rect(p, x + i, 14, 1, 170, '#181b2b')
    rect(p, x - 3, 10, w + 6, 5, '#4a5270')
    rect(p, x - 3, 10, w + 6, 1, '#a9b6cc')
  }
  // Beam
  for (let y = 0; y < 190; y++)
    for (let x = 0; x < 240; x++) {
      const half = 24 + y * 0.36
      const off = Math.abs(x - 120) / half
      if (off < 1) tint(p, x, y, '#e9f6ff', (1 - off) * 0.5 * (1 - y / 260))
    }
  land(
    p,
    x => 184 - Math.sqrt(Math.max(0, 1 - ((x - 120) / 170) ** 2)) * 8,
    ramp(
      p,
      STONE,
      (x, y) =>
        0.75 -
        (y - 176) / 90 -
        Math.abs(x - 120) / 260 +
        (hash(
          Math.floor((x - 120) / (6 + (y - 170) * 0.5)),
          Math.floor(Math.sqrt(Math.max(0, y - 172)) * 1.4)
        ) -
          0.5) *
          0.28
    ),
    '#a9b6cc'
  )
  // Shadow, and pedestal
  ellipse(p, 120, 190, 50, 9, (u, v, x, y) =>
    1 - Math.hypot(u, v) > bayer(x, y) * 0.7 ? '#0d1020' : null
  )
  figure(
    p,
    q => {
      ellipse(
        q,
        120,
        186,
        34,
        8,
        ramp(q, STONE, () => 0.35)
      )
      rect(
        q,
        86,
        176,
        69,
        10,
        ramp(q, STONE, x => 0.9 - (x - 86) / 80)
      )
      ellipse(q, 120, 176, 34, 8, (u, v, x, y) =>
        Math.hypot(u, v) > 0.86
          ? '#dfeaf4'
          : q.shade(x, y, STONE, 0.95 - u * 0.4)
      )
    },
    '#0d1020'
  )
  glow(p, 120, 174, 36, 12, '#6f9bff', 0.8)
  // Glass rings and crystals
  const ring = (cx, cy, rx, ry, thick, turn) =>
    figure(
      p,
      q =>
        ellipse(q, cx, cy, rx, ry, (u, v, x, y) => {
          const far = Math.hypot(u, v)
          if (far < 1 - thick) return null
          const across = (far - (1 - thick)) / thick
          q.shade(
            x,
            y,
            BLUE,
            0.42 +
              Math.sin(Math.atan2(v, u) * 2 + turn) * 0.32 +
              Math.cos(across * Math.PI * 2) * -0.28
          )
        }),
      '#07083a'
    )
  ring(196, 66, 25, 20, 0.45, 1)
  ring(38, 128, 18, 21, 0.45, 2.4)
  const crystal = (cx, cy, w, h) =>
    figure(
      p,
      q => {
        poly(
          q,
          [
            [cx, cy - h],
            [cx - w, cy - h * 0.2],
            [cx, cy + h]
          ],
          ramp(q, BLUE, (x, y) => 0.62 - ((y - cy) / h) * 0.3)
        )
        poly(
          q,
          [
            [cx, cy - h],
            [cx + w, cy - h * 0.2],
            [cx, cy + h]
          ],
          ramp(q, BLUE, (x, y) => 0.3 - ((y - cy) / h) * 0.2)
        )
        poly(
          q,
          [
            [cx - w, cy - h * 0.2],
            [cx, cy],
            [cx + w, cy - h * 0.2],
            [cx, cy - h]
          ],
          ramp(q, BLUE, x => 0.95 - ((x - cx + w) / w) * 0.25)
        )
      },
      '#07083a'
    )
  crystal(50, 62, 14, 20)
  crystal(202, 138, 15, 22)
  crystal(72, 32, 6, 9)
  crystal(166, 34, 5, 8)
  // The cube
  const [cx, top, side, half] = [120, 58, 46, 23]
  glow(p, cx, top + 46, 82, 76, '#a9d4ff', 0.6)
  figure(
    p,
    q => {
      poly(
        q,
        [
          [cx, top - half],
          [cx + side, top],
          [cx, top + half],
          [cx - side, top]
        ],
        ramp(
          q,
          ['#343a50', '#626d8c', '#aebdd2', '#f2f8ff'],
          (x, y) => 0.95 - Math.hypot(x - cx + 14, (y - top + 4) * 2) / 62
        )
      )
      poly(
        q,
        [
          [cx - side, top],
          [cx, top + half],
          [cx, top + half + 54],
          [cx - side, top + 54]
        ],
        ramp(q, DARK, (x, y) => 0.75 - (y - top) / 90 - (x - cx + side) / 120)
      )
      poly(
        q,
        [
          [cx, top + half],
          [cx + side, top],
          [cx + side, top + 54],
          [cx, top + half + 54]
        ],
        ramp(q, DARK, (x, y) => 0.36 - (y - top) / 120)
      )
    },
    '#05060c'
  )
  line(
    p,
    [
      [cx - side + 1, top + 1],
      [cx, top + half]
    ],
    '#dff0ff'
  )
  line(
    p,
    [
      [cx, top + half],
      [cx + side - 1, top + 1]
    ],
    '#7f93b8'
  )
  line(
    p,
    [
      [cx, top + half],
      [cx, top + half + 52]
    ],
    '#59668a'
  )
  LETTERS.forEach((row, j) =>
    [...row].forEach((bit, i) => {
      if (bit === 'x')
        for (let a = 0; a < 3; a++)
          rect(
            p,
            cx - side + 4 + i * 3 + a,
            top + 15 + j * 3 + Math.floor((i * 3 + a) / 2),
            1,
            3,
            '#ffffff'
          )
    })
  )
  for (let i = 0; i < 26; i++)
    p.set(cx - 60 + hash(i, 5) * 120, 40 + hash(i, 6) * 130, '#e9f6ff')
  traveler(p, 64, 200, { rim: '#6f9bff' })
}
