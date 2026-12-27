// Conversor de Unidades: the scale of an alchemist, coins for time
import {
  clouds,
  curve,
  ellipse,
  figure,
  glow,
  hash,
  line,
  poly,
  ramp,
  rect,
  text,
  tint
} from '../paint.mjs'

const CAVE = ['#04100f', '#08201d', '#0f3a33', '#186152', '#2a9a7d']
const MINT = ['#0b4a3b', '#14826a', '#25c49b', '#6df5d0', '#dcfff4']
const BRASS = ['#4a2a0c', '#8f5a1a', '#d0932f', '#f7cc62', '#fff2b8']
const WOOD = ['#1a0f0e', '#33201a', '#573628', '#7f5238', '#ab7750']

export default p => {
  rect(
    p,
    0,
    0,
    240,
    240,
    ramp(
      p,
      CAVE,
      (x, y) =>
        0.72 -
        Math.hypot((x - 120) / 170, (y - 92) / 130) * 0.8 +
        (clouds(x / 12, y / 12) - 0.5) * 0.4
    )
  )
  // Stones of the wall
  for (let y = 0; y < 184; y += 15)
    for (let x = -10 + ((y / 15) % 2) * 14; x < 240; x += 28) {
      for (let i = 0; i < 28; i++) tint(p, x + i, y, '#04100f', 0.6)
      for (let i = 0; i < 15; i++) tint(p, x, y + i, '#04100f', 0.6)
    }
  glow(p, 120, 90, 118, 96, '#3df5c4', 0.42)
  // Shelves with its units
  for (const [x, y] of [
    [6, 62],
    [188, 62],
    [6, 108],
    [188, 108]
  ]) {
    rect(
      p,
      x,
      y,
      46,
      4,
      ramp(p, WOOD, (a, b) => 0.8 - (b - y) / 6)
    )
  }
  const flask = (x, y, r, c, l) =>
    figure(
      p,
      q => {
        ellipse(q, x, y - r, r, r, (u, v) =>
          v < -0.15 ? '#1f6b5c' : u < -0.4 ? l : c
        )
        rect(q, x - 2, y - r * 2 - 6, 5, 8, '#1f6b5c')
        rect(q, x - 3, y - r * 2 - 7, 7, 2, '#ab7750')
      },
      '#04100f'
    )
  flask(17, 61, 7, '#ff8f3c', '#ffd0a0')
  flask(38, 61, 6, '#b794f6', '#efe2ff')
  flask(202, 107, 7, '#4c86f5', '#bcd6ff')
  flask(222, 107, 6, '#ff6a80', '#ffd0d8')
  // Hourglass, thermometer, ruler
  figure(
    p,
    q => {
      rect(q, 196, 36, 18, 3, BRASS[2])
      rect(q, 196, 59, 18, 3, BRASS[2])
      poly(
        q,
        [
          [198, 39],
          [212, 39],
          [206, 49],
          [212, 59],
          [198, 59],
          [204, 49]
        ],
        '#bdf5e6'
      )
      poly(
        q,
        [
          [200, 42],
          [210, 42],
          [205, 48]
        ],
        BRASS[3]
      )
      poly(
        q,
        [
          [199, 59],
          [211, 59],
          [205, 53]
        ],
        BRASS[3]
      )
    },
    '#04100f'
  )
  figure(
    p,
    q => {
      rect(q, 224, 32, 5, 24, '#e9fff8')
      ellipse(q, 226, 57, 5, 5, '#dd453e')
      rect(q, 226, 40, 1, 16, '#dd453e')
    },
    '#04100f'
  )
  figure(
    p,
    q => {
      rect(q, 10, 96, 38, 10, BRASS[3])
      for (let i = 0; i < 9; i++)
        rect(q, 13 + i * 4, 96, 1, i % 2 ? 3 : 5, BRASS[0])
    },
    '#04100f'
  )
  // The scale
  figure(
    p,
    q => {
      const brass = x0 => ramp(q, BRASS, x => 0.95 - Math.abs(x - x0) / 13)
      rect(q, 116, 48, 9, 112, brass(118))
      ellipse(q, 120, 42, 8, 8, (u, v, x, y) =>
        q.shade(x, y, MINT, 0.75 - u * 0.4 - v * 0.5)
      )
      poly(
        q,
        [
          [92, 170],
          [102, 158],
          [139, 158],
          [149, 170]
        ],
        brass(112)
      )
      rect(
        q,
        86,
        170,
        70,
        7,
        ramp(q, BRASS, (x, y) => 0.85 - (y - 170) / 9)
      )
      ellipse(q, 120, 100, 7, 7, (u, v, x, y) =>
        q.shade(x, y, BRASS, 0.8 - u * 0.4 - v * 0.4)
      )
      curve([56, 74], [120, 44], [184, 66], 90).forEach(([x, y]) =>
        rect(q, x, y, 3, 5, y > 62 ? BRASS[2] : BRASS[3])
      )
      for (const [x, y] of [
        [57, 74],
        [185, 66]
      ])
        ellipse(q, x, y + 2, 4, 4, BRASS[3])
    },
    '#1a0f0e'
  )
  glow(p, 120, 42, 26, 26, '#6df5d0', 0.7)
  const dish = (x, top, y) => {
    for (const s of [-1, 1])
      for (let i = 0; i <= y - top; i += 1)
        if (i % 3) p.set(x + s * (i / (y - top)) * 28, top + i, BRASS[3])
    figure(
      p,
      q => {
        ellipse(q, x, y, 31, 5, BRASS[1])
        for (let j = 0; j < 12; j++) {
          const w = 31 * Math.sqrt(1 - (j / 12) ** 2)
          for (let a = -w; a < w; a++)
            q.shade(x + a, y + j, BRASS, 0.92 - (a + 31) / 80 - j / 40)
        }
      },
      '#1a0f0e'
    )
  }
  dish(57, 78, 132)
  dish(185, 70, 118)
  // Coins on one side
  for (const [x, y] of [
    [38, 131],
    [38, 127],
    [38, 123],
    [57, 133],
    [57, 129],
    [57, 125],
    [57, 121],
    [57, 117],
    [76, 131],
    [76, 127]
  ])
    figure(
      p,
      q => {
        ellipse(q, x, y, 9, 3, BRASS[4])
        rect(q, x - 9, y, 19, 2, BRASS[2])
      },
      BRASS[0]
    )
  figure(
    p,
    q => {
      ellipse(q, 57, 101, 12, 12, (u, v, x, y) =>
        Math.hypot(u, v) > 0.8
          ? BRASS[4]
          : q.shade(x, y, BRASS, 0.7 - u * 0.25 - v * 0.3)
      )
    },
    BRASS[0]
  )
  text(p, '$', 55, 98, BRASS[0])
  // A clock on the other
  figure(
    p,
    q => {
      ellipse(q, 185, 96, 20, 20, (u, v, x, y) =>
        Math.hypot(u, v) > 0.8
          ? q.shade(x, y, MINT, 0.7 - u * 0.4 - v * 0.4)
          : '#f2fff9'
      )
      rect(q, 182, 71, 7, 6, MINT[2])
      for (const s of [-1, 1])
        line(
          q,
          [
            [185 + s * 11, 113],
            [185 + s * 15, 119]
          ],
          MINT[1],
          3
        )
    },
    '#04100f'
  )
  for (let i = 0; i < 12; i++)
    rect(
      p,
      184.5 + Math.cos(i * 0.5236) * 13,
      95.5 + Math.sin(i * 0.5236) * 13,
      i % 3 ? 1 : 2,
      i % 3 ? 1 : 2,
      '#0b4a3b'
    )
  line(
    p,
    [
      [185, 96],
      [185, 86]
    ],
    '#04100f',
    2
  )
  line(
    p,
    [
      [185, 96],
      [193, 100]
    ],
    '#04100f',
    2
  )
  rect(p, 184, 95, 3, 3, '#dd453e')
  // The two arrows of a conversion
  for (const [y, s, c] of [
    [116, 1, MINT[3]],
    [132, -1, BRASS[3]]
  ]) {
    const at = a => 120 + a * s
    figure(
      p,
      q => {
        poly(
          q,
          [
            [at(-14), y],
            [at(6), y],
            [at(6), y - 5],
            [at(17), y + 3],
            [at(6), y + 11],
            [at(6), y + 6],
            [at(-14), y + 6]
          ],
          c
        )
      },
      '#04100f'
    )
  }
  // Table and keys
  rect(
    p,
    0,
    178,
    240,
    62,
    ramp(
      p,
      WOOD,
      (x, y) =>
        (y < 181 ? 0.95 : 0.52) -
        (y - 178) / 150 +
        (clouds(x / 30, y / 2.4) - 0.5) * 0.6
    )
  )
  figure(
    p,
    q => {
      poly(
        q,
        [
          [58, 190],
          [182, 190],
          [194, 236],
          [46, 236]
        ],
        ramp(
          q,
          ['#0b1514', '#16262a', '#263d42'],
          (x, y) => 0.8 - (y - 190) / 70
        )
      )
    },
    '#04100f'
  )
  '1234567890'.split('').forEach((n, i) => {
    const row = Math.floor(i / 5)
    const x = 66 + (i % 5) * 23 - row * 2
    const y = 196 + row * 20
    figure(
      p,
      q => {
        rect(q, x, y, 19, 14, MINT[2])
        rect(q, x, y, 19, 2, MINT[4])
        rect(q, x, y + 12, 19, 2, MINT[1])
      },
      '#04100f'
    )
    text(p, n, x + 7, y + 4, '#04251d')
  })
  glow(p, 120, 210, 90, 34, '#3df5c4', 0.25)
  for (let i = 0; i < 30; i++)
    p.set(60 + hash(i, 1) * 120, 20 + hash(i, 2) * 130, '#dcfff4')
}
