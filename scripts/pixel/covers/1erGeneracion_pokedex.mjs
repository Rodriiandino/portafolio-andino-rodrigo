// Pokedex: the red device left open on the grass, and someone behind it
import {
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
  text,
  tint
} from '../paint.mjs'

const SKY = ['#2b7fd6', '#4aa3ee', '#7cc6fa', '#b4e3ff', '#e8f8ff']
const GRASS = ['#0f4a2c', '#1d7038', '#3a9c42', '#6cc653', '#aee66f']
const RED = ['#5c0f16', '#9c1c20', '#d8362f', '#f55a45', '#ff937a']
const INK = '#1f0d12'

export default p => {
  rect(
    p,
    0,
    0,
    240,
    240,
    ramp(p, SKY, (x, y) => y / 170)
  )
  for (let y = 0; y < 150; y++)
    for (let x = 0; x < 240; x++) {
      const c = clouds(x / 40 + 2, y / 15)
      if (c > 0.56) p.shade(x, y, ['#b4e3ff', '#ffffff'], (c - 0.56) * 9)
    }
  ellipse(p, 206, 30, 17, 17, '#fff3b0')
  glow(p, 206, 30, 50, 50, '#fff3b0', 0.7)
  land(
    p,
    x => 142 - clouds(x / 30, 8) * 34,
    ramp(p, ['#4d9fb8', '#6cbdb8', '#8fd6bd'], (x, y) => 0.9 - (y - 112) / 40)
  )
  land(
    p,
    x => 158 - clouds(x / 40, 3) * 14,
    ramp(
      p,
      GRASS,
      (x, y) => 0.95 - (y - 146) / 90 + (clouds(x / 6, y / 3) - 0.5) * 0.6
    ),
    '#d8f59a'
  )
  for (const [x, y, r] of [
    [18, 146, 17],
    [224, 142, 20],
    [2, 150, 14]
  ]) {
    rect(p, x - 2, y, 5, 20, '#6a4028')
    figure(
      p,
      q =>
        ellipse(q, x, y - 8, r, r, (u, v, a, b) =>
          q.shade(
            a,
            b,
            GRASS,
            0.6 - u * 0.3 - v * 0.45 + (hash(a >> 1, b >> 1) - 0.5) * 0.4
          )
        ),
      GRASS[0]
    )
  }
  // Shadow
  ellipse(p, 122, 202, 100, 12, (u, v, x, y) => {
    tint(p, x, y, '#0a2a1c', 0.75)
  })
  // The device: two halves and the hinge
  figure(
    p,
    q => {
      const red = (from, k = 0) =>
        ramp(q, RED, (x, y) => 0.82 + k - (x - from) / 190 - (y - 50) / 300)
      poly(
        q,
        [
          [24, 58],
          [30, 52],
          [120, 52],
          [120, 200],
          [30, 200],
          [24, 194]
        ],
        red(24)
      )
      poly(
        q,
        [
          [132, 88],
          [160, 88],
          [168, 76],
          [212, 76],
          [218, 82],
          [218, 194],
          [212, 200],
          [132, 200]
        ],
        red(110)
      )
      rect(
        q,
        118,
        52,
        16,
        148,
        ramp(q, RED, x => 0.75 - Math.abs(x - 124) / 12)
      )
      for (const y of [70, 180]) rect(q, 118, y, 16, 3, RED[0])
      line(
        q,
        [
          [24, 84],
          [72, 84],
          [82, 74],
          [118, 74]
        ],
        RED[0],
        2
      )
    },
    INK
  )
  // Lens and lights
  figure(
    p,
    q => {
      ellipse(q, 44, 68, 12, 12, '#f7f3e4')
      ellipse(q, 44, 68, 9, 9, (u, v, x, y) =>
        q.shade(
          x,
          y,
          ['#123a8c', '#2f7fe0', '#7cd0ff', '#ffffff'],
          0.55 - u * 0.4 - v * 0.45
        )
      )
    },
    INK
  )
  for (const [x, c] of [
    [66, '#ff6a50'],
    [77, '#ffcf4a'],
    [88, '#6fe07a']
  ])
    figure(
      p,
      q => {
        ellipse(q, x, 62, 3, 3, c)
        rect(q, x - 1, 60, 1, 1, '#ffffff')
      },
      INK
    )
  // Screen
  figure(
    p,
    q => {
      poly(
        q,
        [
          [34, 92],
          [110, 92],
          [110, 158],
          [44, 158],
          [34, 148]
        ],
        ramp(
          q,
          ['#a9a294', '#d8d2c2', '#f7f3e4'],
          (x, y) => 0.95 - (y - 92) / 110
        )
      )
    },
    INK
  )
  rect(p, 40, 98, 64, 48, INK)
  rect(
    p,
    41,
    99,
    62,
    46,
    ramp(p, ['#6fbf9a', '#a4e0b0', '#d9f7c8'], (x, y) => 0.95 - (y - 99) / 60)
  )
  rect(
    p,
    41,
    131,
    62,
    14,
    ramp(p, GRASS, (x, y) => 0.8 - (y - 131) / 30)
  )
  ellipse(p, 72, 137, 24, 5, '#aee66f')
  // Who is that? A shape, for the visitor to find out
  figure(
    p,
    q => {
      const c = '#1d5a55'
      ellipse(q, 72, 125, 14, 10, c)
      ellipse(q, 62, 118, 9, 8, c)
      poly(
        q,
        [
          [54, 114],
          [55, 104],
          [62, 111]
        ],
        c
      )
      poly(
        q,
        [
          [63, 111],
          [70, 104],
          [70, 114]
        ],
        c
      )
      ellipse(q, 80, 113, 8, 7, c)
      poly(
        q,
        [
          [74, 112],
          [83, 99],
          [90, 113]
        ],
        c
      )
      for (const x of [61, 69, 77, 83]) rect(q, x, 131, 5, 6, c)
    },
    '#0d3230'
  )
  rect(p, 58, 117, 3, 3, '#ffffff')
  rect(p, 65, 117, 3, 3, '#ffffff')
  text(p, '?', 93, 102, '#1d5a55')
  for (const x of [50, 56]) rect(p, x, 150, 3, 3, '#d8362f')
  for (let i = 0; i < 4; i++) rect(p, 86, 149 + i * 2, 16, 1, '#8a8376')
  // Controls on the left
  figure(
    p,
    q =>
      ellipse(q, 40, 172, 7, 7, (u, v) => (v < -0.2 ? '#4a4f63' : '#262a38')),
    INK
  )
  rect(p, 54, 166, 16, 4, INK)
  rect(p, 55, 167, 14, 2, '#6fe07a')
  rect(p, 74, 166, 16, 4, INK)
  rect(p, 75, 167, 14, 2, '#ffcf4a')
  figure(
    p,
    q => {
      rect(
        q,
        54,
        176,
        34,
        16,
        ramp(
          q,
          ['#1d7038', '#3a9c42', '#6cc653'],
          (x, y) => 0.9 - (y - 176) / 24
        )
      )
    },
    INK
  )
  text(p, '0.7', 62, 181, '#eaffd6')
  figure(
    p,
    q => {
      rect(q, 99, 168, 7, 21, '#262a38')
      rect(q, 92, 175, 21, 7, '#262a38')
      rect(q, 99, 168, 7, 1, '#6d7a96')
      rect(q, 92, 175, 7, 1, '#6d7a96')
    },
    INK
  )
  // Data on the right
  figure(
    p,
    q => {
      rect(q, 142, 100, 66, 32, '#14232b')
    },
    INK
  )
  rect(p, 144, 102, 62, 28, '#1c3a3f')
  text(p, 'N.001', 148, 105, '#8ff3c8')
  for (const [y, w] of [
    [116, 50],
    [120, 42],
    [124, 46]
  ])
    rect(p, 148, y, w, 1, '#4fb89a')
  for (let i = 0; i < 10; i++) {
    const x = 142 + (i % 5) * 13.4
    const y = 139 + Math.floor(i / 5) * 11
    figure(p, q => rect(q, x, y, 11, 8, i === 3 ? '#7cd0ff' : '#f7f3e4'), INK)
  }
  figure(
    p,
    q => {
      rect(q, 142, 166, 22, 9, '#1d7038')
      rect(q, 168, 166, 22, 9, '#6b46c1')
    },
    INK
  )
  rect(p, 145, 169, 16, 2, '#aee66f')
  rect(p, 171, 169, 16, 2, '#d9c4ff')
  figure(
    p,
    q =>
      ellipse(q, 202, 171, 5, 5, (u, v) =>
        u + v < -0.3 ? '#fff6c9' : '#ffcf4a'
      ),
    INK
  )
  figure(
    p,
    q => {
      rect(q, 142, 182, 30, 11, '#262a38')
      rect(q, 178, 182, 30, 11, '#262a38')
    },
    INK
  )
  text(p, '0.7', 149, 184, '#8ff3c8')
  text(p, '6.9', 185, 184, '#8ff3c8')
  // Tall grass in front
  for (let i = 0; i < 230; i++) {
    const x = (i / 230) * 244 - 2
    const h = 12 + hash(i, 6) * 20 * (0.5 + Math.abs(x - 120) / 130)
    const b = 240 - hash(i, 7) * 22
    line(
      p,
      [
        [x, b + 6],
        [x + (hash(i, 8) - 0.5) * 6, b - h * 0.6],
        [x + (hash(i, 9) - 0.5) * 14, b - h]
      ],
      GRASS[Math.floor(hash(i, 5) * 4)],
      2
    )
  }
  for (let i = 0; i < 12; i++) {
    const x = hash(i, 91) * 240
    const y = 212 + hash(i, 92) * 20
    rect(p, x - 1, y, 5, 3, '#ffffff')
    rect(p, x, y - 1, 3, 5, '#ffffff')
    rect(p, x, y, 3, 3, '#ffcf4a')
  }
}
