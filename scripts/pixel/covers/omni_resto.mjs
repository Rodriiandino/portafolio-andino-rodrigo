// Omni Resto: a tavern at dinner time, with the orders on the rail
import {
  clouds,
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

const WOOD = ['#1c0f0c', '#341b12', '#54301c', '#7d4a28', '#a86f3c']
const PLASTER = ['#1f1a1a', '#332a26', '#4b3d33', '#665343']
const FIRE = ['#7d1a1c', '#c2341f', '#ef6a24', '#ffa53a', '#ffd76a', '#fff6c9']
const GREEN = ['#0f3d25', '#17603a', '#239150', '#4fc47b']

export default p => {
  rect(
    p,
    0,
    0,
    240,
    240,
    ramp(
      p,
      PLASTER,
      (x, y) =>
        0.62 -
        Math.hypot((x - 120) / 190, (y - 100) / 150) * 0.7 +
        (clouds(x / 9, y / 9) - 0.5) * 0.35
    )
  )
  const planks = (x, y, w, h, k = 0.5) =>
    rect(p, x, y, w, h, (a, b) => {
      const board = Math.floor((b - y) / 8)
      if ((b - y) % 8 === 0) return WOOD[0]
      p.shade(a, b, WOOD, k + (clouds(a / 26 + board * 7, b / 3) - 0.5) * 0.7)
    })
  // Beams
  planks(0, 0, 240, 16, 0.35)
  rect(p, 0, 16, 240, 3, '#1c0f0c')
  for (const x of [8, 218]) {
    rect(
      p,
      x,
      19,
      14,
      160,
      ramp(
        p,
        WOOD,
        (a, b) => 0.75 - (a - x) / 20 + (clouds(a / 3, b / 20) - 0.5) * 0.5
      )
    )
    poly(
      p,
      [
        [x < 100 ? x + 14 : x, 19],
        [x < 100 ? x + 38 : x - 24, 19],
        [x < 100 ? x + 14 : x, 46]
      ],
      '#341b12'
    )
  }
  // The kitchen, behind the pass
  rect(p, 56, 58, 128, 78, WOOD[0])
  rect(
    p,
    60,
    62,
    120,
    70,
    ramp(
      p,
      ['#2a0f0c', '#5a1f14', '#a8431d', '#ef8a34', '#ffc45c'],
      (x, y) => 0.95 - Math.hypot((x - 120) / 76, (y - 122) / 62)
    )
  )
  // Oven with its fire
  ellipse(p, 120, 132, 34, 40, (u, v) =>
    v < 0
      ? Math.hypot(u, v) > 0.8
        ? hash(Math.floor(Math.atan2(v, u) * 7), 1) > 0.5
          ? '#6d3a26'
          : '#8a4a2e'
        : '#1c0808'
      : null
  )
  for (let x = 97; x < 144; x++) {
    const tall =
      (1 - Math.abs(x - 120) / 26) * 24 * (0.55 + clouds(x / 5, 2) * 0.9)
    for (let y = 0; y < tall; y++)
      p.shade(x, 131 - y, FIRE, 1 - y / (tall + 1) - Math.abs(x - 120) / 70)
  }
  glow(p, 120, 116, 74, 56, '#ffb04a', 0.55)
  // Pans
  for (const [x, r] of [
    [72, 6],
    [86, 5],
    [156, 5],
    [170, 6]
  ]) {
    rect(p, x, 62, 1, 12, '#120908')
    ellipse(p, x, 78, r, r, u => (u < -0.3 ? '#8a5a3a' : '#120908'))
  }
  // Rail of orders
  rect(p, 52, 50, 136, 4, '#c3cad9')
  rect(p, 52, 53, 136, 1, '#626a82')
  ;[
    [62, 27, 0],
    [84, 33, 1],
    [107, 25, 2],
    [128, 31, 0],
    [150, 26, 1],
    [170, 30, 2]
  ].forEach(([x, h, mark]) => {
    rect(p, x - 1, 51, 16, h + 1, '#241510')
    rect(p, x, 52, 14, h, '#fff8e2')
    rect(p, x, 52, 14, 2, '#dfe36a')
    for (let y = 57; y < 50 + h - 5; y += 3)
      rect(p, x + 2, y, 5 + Math.floor(hash(x, y) * 5), 1, '#8f7a5c')
    rect(p, x + 2, 48 + h, 5, 2, ['#239150', '#ef6a24', '#4c86f5'][mark])
    for (let i = 0; i < 14; i += 2) p.set(x + i, 52 + h, '#fff8e2')
  })
  // The sign
  figure(
    p,
    q => {
      rect(
        q,
        66,
        24,
        108,
        20,
        ramp(q, GREEN, (x, y) => 0.62 - (y - 24) / 50)
      )
      rect(q, 66, 24, 108, 1, '#4fc47b')
    },
    '#0b1f14'
  )
  text(p, 'OMNI RESTO', 91, 31, '#fff8e2')
  for (const x of [70, 164]) {
    rect(p, x, 28, 1, 12, '#dfe36a')
    rect(p, x + 5, 28, 1, 12, '#dfe36a')
    rect(p, x - 1, 28, 3, 4, '#dfe36a')
    rect(p, x + 5, 28, 2, 6, '#dfe36a')
  }
  for (const x of [80, 160]) rect(p, x, 16, 1, 8, '#c3cad9')
  // Shelves
  for (const [x, y] of [
    [24, 74],
    [24, 106],
    [188, 74],
    [188, 106]
  ]) {
    rect(p, x, y, 28, 3, WOOD[3])
    rect(p, x, y + 3, 28, 1, WOOD[0])
    for (let i = 0; i < 4; i++) {
      const c = ['#4fc47b', '#dd453e', '#f5c651', '#93ecff', '#b794f6'][
        Math.floor(hash(x + i, y) * 5)
      ]
      const h = 9 + Math.floor(hash(i, x + y) * 8)
      rect(p, x + 2 + i * 7, y - h, 5, h, c)
      rect(p, x + 2 + i * 7, y - h, 1, h, '#ffffff')
      rect(p, x + 3 + i * 7, y - h - 4, 3, 4, c)
    }
  }
  // The counter
  planks(0, 136, 240, 9, 0.85)
  rect(p, 0, 136, 240, 1, '#e0a35e')
  planks(0, 146, 240, 36, 0.42)
  for (let x = 0; x < 240; x += 40) rect(p, x, 146, 3, 36, WOOD[0])
  // Dishes on it
  const steam = (x, y) => {
    for (let i = 0; i < 22; i++)
      tint(p, x + Math.sin(i / 3) * 3, y - i, '#ffffff', 0.7 - i / 32)
  }
  figure(
    p,
    q => {
      ellipse(q, 86, 133, 21, 4, '#e9e2d4')
      ellipse(q, 86, 127, 16, 11, (u, v, x, y) =>
        q.shade(
          x,
          y,
          ['#7a3416', '#b5622a', '#e59a4b', '#ffd28a'],
          0.7 - u * 0.4 - v * 0.6
        )
      )
      ellipse(q, 72, 131, 5, 3, '#4fc47b')
      ellipse(q, 100, 131, 5, 3, '#dd453e')
    },
    '#1c0f0c'
  )
  steam(80, 112)
  steam(92, 110)
  figure(
    p,
    q => {
      rect(
        q,
        128,
        116,
        16,
        20,
        ramp(
          q,
          ['#a86410', '#e39a22', '#ffc84a', '#ffe79a'],
          x => 1 - (x - 128) / 18
        )
      )
      rect(q, 144, 120, 5, 2, '#d8dfec')
      rect(q, 147, 120, 2, 11, '#d8dfec')
      rect(q, 144, 130, 5, 2, '#d8dfec')
      ellipse(q, 136, 115, 9, 4, '#ffffff')
      rect(q, 128, 116, 3, 6, '#ffffff')
    },
    '#1c0f0c'
  )
  // The screen with the tables
  figure(
    p,
    q => {
      rect(q, 158, 108, 40, 27, '#1a1d2b')
      rect(q, 160, 110, 36, 22, '#f7f3e4')
      rect(q, 160, 110, 8, 22, '#239150')
      ;[
        '#4fc47b',
        '#ffa53a',
        '#93ecff',
        '#b794f6',
        '#dd453e',
        '#4fc47b'
      ].forEach((c, i) =>
        rect(q, 171 + (i % 3) * 8, 113 + Math.floor(i / 3) * 9, 6, 7, c)
      )
      rect(q, 172, 135, 12, 2, '#1a1d2b')
    },
    '#0b0a12'
  )
  // Floor, stools, and the light of the lamps
  rect(p, 0, 182, 240, 58, (x, y) => {
    const d = 1 + (y - 182) / 34
    const n = Math.floor((x - 120) / (15 * d))
    if (Math.abs(((x - 120) / (15 * d)) % 1) < 0.07 || y === 182) return WOOD[0]
    p.shade(
      x,
      y,
      WOOD,
      0.4 + (clouds(n * 9 + x / 30, y / 5) - 0.5) * 0.6 - (y - 182) / 180
    )
  })
  for (const x of [48, 120, 192]) {
    figure(
      p,
      q => {
        for (const s of [-1, 1])
          line(
            q,
            [
              [x + s * 8, 178],
              [x + s * 12, 208]
            ],
            WOOD[1],
            3
          )
        rect(q, x - 9, 192, 19, 2, WOOD[2])
        ellipse(q, x, 176, 14, 5, (u, v, a, b) =>
          q.shade(a, b, GREEN, 0.75 - u * 0.4 + v * -0.3)
        )
      },
      '#120908'
    )
  }
  for (const x of [40, 200]) {
    rect(p, x, 16, 1, 22, '#120908')
    poly(
      p,
      [
        [x - 3, 36],
        [x + 4, 36],
        [x + 11, 47],
        [x - 10, 47]
      ],
      '#239150'
    )
    rect(p, x - 5, 47, 11, 3, '#fff6c9')
    glow(p, x, 54, 46, 58, '#ffcf6b', 0.7)
  }
  glow(p, 120, 170, 130, 50, '#ffa53a', 0.25)
}
