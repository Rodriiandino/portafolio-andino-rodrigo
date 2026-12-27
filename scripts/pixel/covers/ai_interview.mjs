// AI Interview Odyssey: a robot asks, a candidate answers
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
  tint
} from '../paint.mjs'

const WALL = ['#0c2f4a', '#14507a', '#2c7fae', '#6bb4d4', '#b9deeb', '#e8f6fa']
const STEEL = ['#2a3a52', '#566f8f', '#93aeca', '#d0e0ee', '#ffffff']
const ORANGE = ['#7a2416', '#b83d22', '#ef5f3c', '#ff8f63', '#ffc09a']
const BLUE = ['#062338', '#0d3f61', '#17659a', '#3d9bd0', '#8fd0ef']
const SKIN = ['#b0653f', '#dc9468', '#f7bd92', '#ffdcbc']

export default p => {
  rect(
    p,
    0,
    0,
    240,
    240,
    ramp(
      p,
      WALL,
      (x, y) =>
        0.72 -
        Math.hypot((x - 120) / 180, (y - 80) / 150) * 0.55 +
        (clouds(x / 40, y / 40) - 0.5) * 0.25
    )
  )
  // Big window over the city
  rect(p, 40, 24, 160, 112, '#0d3f61')
  rect(
    p,
    45,
    29,
    150,
    102,
    ramp(
      p,
      ['#2c7fae', '#6bb4d4', '#b9deeb', '#ffe3c9', '#ffc09a'],
      (x, y) => (y - 29) / 104 + (clouds(x / 24, y / 7) - 0.5) * 0.6
    )
  )
  for (let i = 0; i < 17; i++) {
    const x = 45 + i * 9
    const h = 16 + hash(i, 4) * 36
    const w = Math.min(9, 195 - x)
    rect(p, x, 131 - h, w, h, i % 2 ? '#3d86ad' : '#2c6f98')
    for (let y = 134 - h; y < 128; y += 5)
      for (const a of [2, 5])
        if (hash(x + a, y) > 0.45 && x + a < 194)
          rect(p, x + a, y, 2, 2, '#ffe3a8')
  }
  for (const x of [92, 146]) rect(p, x, 24, 4, 112, '#0d3f61')
  rect(p, 36, 134, 168, 5, '#17659a')
  rect(p, 36, 134, 168, 1, '#8fd0ef')
  // Lamp
  rect(p, 119, 0, 2, 16, '#062338')
  poly(
    p,
    [
      [112, 14],
      [128, 14],
      [140, 26],
      [100, 26]
    ],
    '#ef5f3c'
  )
  rect(p, 106, 26, 28, 3, '#fff3d0')
  glow(p, 120, 32, 70, 60, '#fff3d0', 0.55)
  // Floor and rug
  rect(
    p,
    0,
    178,
    240,
    62,
    ramp(
      p,
      ['#0a2a42', '#11405f', '#1c5d84', '#3580a8'],
      (x, y) => 0.7 - (y - 178) / 90 + (clouds(x / 30, y / 3) - 0.5) * 0.45
    )
  )
  rect(p, 0, 178, 240, 1, '#6bb4d4')
  ellipse(p, 120, 208, 104, 18, (u, v) => {
    const r = Math.hypot(u, v)
    return r > 0.94
      ? '#ffc09a'
      : r > 0.84
        ? '#b83d22'
        : r > 0.78
          ? '#ffc09a'
          : '#ef5f3c'
  })
  for (let y = 190; y < 228; y++)
    for (let x = 14; x < 226; x++)
      if (((x - 120) / 104) ** 2 + ((y - 208) / 18) ** 2 < 1)
        tint(p, x, y, '#7a2416', 0.35 + (clouds(x / 5, y / 2) - 0.5) * 0.6)
  const chair = (x, s, tones) =>
    figure(
      p,
      q => {
        const X = a => x + a * s
        const quad = (...points) =>
          poly(
            q,
            points.map(([a, y]) => [X(a), y]),
            ramp(
              q,
              tones,
              (i, y) => 0.8 - Math.abs(i - X(-30)) / 110 - (y - 110) / 220
            )
          )
        line(
          q,
          [
            [X(-22), 196],
            [X(-26), 210]
          ],
          '#2a1610',
          4
        )
        line(
          q,
          [
            [X(24), 196],
            [X(28), 210]
          ],
          '#2a1610',
          4
        )
        quad([-34, 116], [-18, 110], [-8, 118], [-8, 176], [-34, 176])
        quad([-34, 168], [30, 168], [32, 198], [-32, 198])
        quad([-30, 156], [24, 156], [30, 162], [30, 176], [-30, 176])
      },
      '#1f0d0c'
    )
  chair(58, 1, BLUE)
  chair(182, -1, ORANGE)
  // The robot
  figure(
    p,
    q => {
      const steel = (k = 0) =>
        ramp(q, STEEL, (x, y) => 0.92 + k - (x - 34) / 62 - (y - 78) / 260)
      rect(q, 58, 62, 2, 12, STEEL[1])
      ellipse(q, 59, 60, 4, 4, '#ef5f3c')
      rect(q, 36, 74, 46, 36, steel())
      rect(q, 34, 82, 3, 18, STEEL[1])
      rect(q, 82, 82, 4, 18, STEEL[1])
      rect(q, 41, 80, 37, 23, '#062338')
      rect(q, 52, 110, 16, 5, STEEL[1])
      poly(
        q,
        [
          [36, 115],
          [84, 115],
          [88, 124],
          [84, 166],
          [38, 166],
          [32, 124]
        ],
        steel()
      )
      rect(q, 46, 124, 28, 18, '#0d3f61')
      ;[6, 10, 5, 12, 8].forEach((h, i) =>
        rect(q, 49 + i * 5, 140 - h, 3, h, i === 3 ? '#ffc09a' : '#8fd0ef')
      )
      for (const x of [48, 56, 64])
        ellipse(
          q,
          x,
          151,
          2,
          2,
          ['#ef5f3c', '#ffcf6b', '#74e085'][(x - 48) / 8]
        )
      line(q, curve([84, 124], [104, 140], [102, 152], 20), STEEL[2], 6)
      ellipse(q, 104, 154, 6, 5, STEEL[3])
      rect(q, 46, 166, 40, 10, steel(-0.1))
      rect(q, 80, 172, 9, 32, steel(-0.1))
      rect(q, 66, 172, 9, 30, steel(-0.3))
      rect(q, 78, 202, 16, 6, STEEL[1])
      rect(q, 64, 201, 13, 5, STEEL[0])
    },
    '#062338'
  )
  for (const x of [50, 66]) {
    rect(p, x, 86, 6, 8, '#8ff3f6')
    rect(p, x + 1, 86, 2, 3, '#ffffff')
    glow(p, x + 3, 90, 9, 10, '#8ff3f6', 0.5)
  }
  rect(p, 55, 98, 12, 1, '#8ff3f6')
  // The candidate
  figure(
    p,
    q => {
      const coat = ramp(
        q,
        ['#93aeca', '#d0e0ee', '#ffffff'],
        (x, y) => 0.95 - (190 - x) / 60 - (y - 118) / 200
      )
      ellipse(q, 178, 92, 15, 17, (u, v, x, y) =>
        q.shade(x, y, SKIN, 0.55 + u * 0.35 - v * 0.15)
      )
      rect(q, 172, 106, 13, 12, SKIN[1])
      poly(
        q,
        [
          [160, 122],
          [172, 114],
          [186, 114],
          [200, 122],
          [204, 166],
          [158, 166]
        ],
        coat
      )
      poly(
        q,
        [
          [172, 114],
          [186, 114],
          [178, 130]
        ],
        '#17659a'
      )
      // Hair
      poly(
        q,
        [
          [162, 90],
          [160, 76],
          [168, 68],
          [186, 66],
          [196, 74],
          [197, 92],
          [191, 96],
          [189, 84],
          [174, 82]
        ],
        ramp(q, BLUE, (x, y) => 0.6 - (x - 160) / 90 - (y - 66) / 70)
      )
      line(q, curve([162, 126], [142, 142], [134, 150], 20), '#d0e0ee', 7)
      ellipse(q, 133, 151, 5, 4, SKIN[2])
      line(q, curve([198, 126], [204, 146], [176, 158], 20), '#93aeca', 7)
      ellipse(q, 174, 159, 5, 4, SKIN[1])
      rect(q, 154, 164, 42, 12, BLUE[1])
      rect(q, 152, 170, 10, 34, BLUE[1])
      rect(q, 166, 172, 9, 30, BLUE[0])
      rect(q, 146, 202, 16, 6, '#ef5f3c')
      rect(q, 162, 201, 13, 5, '#b83d22')
    },
    '#041a2b'
  )
  rect(p, 167, 91, 3, 4, '#062338')
  rect(p, 176, 91, 3, 4, '#062338')
  rect(p, 166, 87, 5, 1, '#062338')
  rect(p, 175, 87, 5, 1, '#062338')
  line(
    p,
    [
      [167, 101],
      [170, 103],
      [175, 102]
    ],
    '#8a3f2a'
  )
  // Table between them
  figure(
    p,
    q => {
      ellipse(q, 120, 180, 22, 5, '#e8f6fa')
      rect(q, 118, 184, 5, 26, '#93aeca')
      ellipse(q, 120, 211, 13, 3, '#566f8f')
      rect(q, 110, 170, 8, 9, '#ef5f3c')
      rect(q, 118, 172, 3, 4, '#ef5f3c')
      rect(q, 125, 176, 12, 2, '#17659a')
    },
    '#062338'
  )
  // Bubbles
  const bubble = (x, y, w, h, tail, tone, draw) => {
    figure(
      p,
      q => {
        rect(q, x + 2, y, w - 4, h, tone)
        rect(q, x, y + 2, w, h - 4, tone)
        rect(q, x + 1, y + 1, w - 2, h - 2, tone)
        poly(
          q,
          [
            [tail, y + h - 1],
            [tail + 9, y + h - 1],
            [tail + (tail < 110 ? -3 : 12), y + h + 9]
          ],
          tone
        )
      },
      '#062338'
    )
    draw(x, y)
  }
  bubble(74, 40, 38, 25, 82, '#ffffff', (x, y) => {
    for (const [i, w] of [
      [0, 26],
      [1, 20],
      [2, 14]
    ])
      rect(p, x + 6, y + 6 + i * 5, w, 2, i ? '#6bb4d4' : '#17659a')
  })
  bubble(128, 46, 36, 22, 146, '#ff8f63', (x, y) => {
    for (let i = 0; i < 3; i++)
      ellipse(p, x + 9 + i * 9, y + 10.5, 2.4, 2.4, '#ffffff')
  })
  // Plant
  figure(
    p,
    q => {
      for (let i = 0; i < 9; i++) {
        const a = -2.7 + i * 0.29
        line(
          q,
          curve(
            [218, 176],
            [218 + Math.cos(a) * 14, 150],
            [218 + Math.cos(a) * 26, 158 + Math.sin(a) * 40],
            14
          ),
          i % 2 ? '#2b8a52' : '#4fc47b',
          4
        )
      }
      rect(q, 210, 176, 17, 20, '#e8f6fa')
    },
    '#062338'
  )
}
