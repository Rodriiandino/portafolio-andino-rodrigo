// Note Creation: a desk at night, with an open notebook and two sticky notes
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

const WALL = ['#0a0d1c', '#121a33', '#1c2a4c', '#2b3f69', '#41608c']
const SKY = ['#081226', '#10274a', '#1b4a78', '#2f7ca3', '#7cc5d6']
const WOOD = ['#22110d', '#43241a', '#6a3b26', '#955a36', '#c4854f']
const PAPER = ['#8f8674', '#cdc2a8', '#f0e7cd', '#fffbea']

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
        0.55 -
        Math.hypot((x - 120) / 220, (y - 90) / 200) * 0.6 +
        (clouds(x / 14, y / 14) - 0.5) * 0.3
    )
  )
  // Window
  rect(p, 66, 14, 108, 104, '#22110d')
  rect(
    p,
    71,
    19,
    98,
    94,
    ramp(p, SKY, (x, y) => (y - 19) / 100 + (clouds(x / 26, y / 8) - 0.5) * 0.7)
  )
  for (let i = 0; i < 34; i++)
    p.set(
      72 + hash(i, 1) * 95,
      20 + hash(i, 2) * 66,
      i % 3 ? '#7cc5d6' : '#ffffff'
    )
  glow(p, 142, 44, 30, 30, '#cdeef2', 0.6)
  ellipse(p, 142, 44, 13, 13, (u, v, x, y) =>
    p.shade(
      x,
      y,
      ['#9db7c4', '#dbe9e4', '#fffbea'],
      0.8 - u * 0.4 - v * 0.3 + (clouds(x / 5, y / 5) - 0.5) * 0.9
    )
  )
  for (let x = 71; x < 169; x++) {
    const top = 102 - clouds(x / 12, 5) * 22
    rect(p, x, top, 1, 113 - top, '#0a1730')
  }
  // The castle, far away
  for (const [x, w, h] of [
    [86, 7, 22],
    [94, 9, 32],
    [104, 6, 18]
  ]) {
    rect(p, x, 104 - h, w, h, '#0a1730')
    poly(
      p,
      [
        [x - 1, 104 - h],
        [x + w / 2, 94 - h],
        [x + w + 1, 104 - h]
      ],
      '#0a1730'
    )
    p.set(x + (w >> 1), 110 - h, '#ffcf6b')
  }
  rect(p, 118, 19, 4, 94, '#43241a')
  rect(p, 71, 64, 98, 4, '#43241a')
  rect(
    p,
    60,
    116,
    120,
    7,
    ramp(p, WOOD, (x, y) => 0.85 - (y - 116) / 9)
  )
  // Shelf with books, and the shelf of things done
  for (const [x, y] of [
    [8, 72],
    [186, 72],
    [8, 110],
    [186, 110]
  ]) {
    rect(
      p,
      x,
      y,
      46,
      4,
      ramp(p, WOOD, (a, b) => 0.8 - (b - y) / 6)
    )
    let at = x + 3
    for (let i = 0; at < x + 40; i++) {
      const w = 4 + Math.floor(hash(i, x + y) * 4)
      const h = 16 + Math.floor(hash(x, i + y) * 12)
      const c = ['#7d1f2b', '#2348ac', '#2b8a52', '#a86f28', '#6b46c1'][
        Math.floor(hash(i + x, y) * 5)
      ]
      rect(p, at, y - h, w, h, c)
      rect(p, at, y - h, 1, h, '#d9c9a0')
      rect(p, at, y - h + 4, w, 1, '#f5c651')
      at += w + 1
    }
  }
  // Sticky notes on the wall
  const note = (x, y, tilt, ink, ramp_, words) =>
    figure(
      p,
      q => {
        for (let b = 0; b < 40; b++)
          for (let a = 0; a < 40; a++)
            q.shade(
              x + a,
              y + b + Math.round(a * tilt),
              ramp_,
              0.9 - b / 58 - (a + b > 70 ? 0.3 : 0)
            )
        words.forEach((w, i) =>
          text(q, w, x + 6, y + 9 + i * 12, ink, {
            at: (dx, dy) => [dx, dy + dx * tilt]
          })
        )
        rect(q, x + 18, y - 1 + Math.round(18 * tilt), 5, 5, '#dd453e')
        q.set(x + 19, y + Math.round(18 * tilt), '#ffd0c8')
      },
      '#0a0d1c'
    )
  note(
    46,
    82,
    -0.16,
    '#6b1238',
    ['#a82a66', '#ea4f94', '#ff86b8', '#ffb8d6'],
    ['READY', 'GO!']
  )
  note(
    158,
    78,
    0.16,
    '#0d4a5c',
    ['#1f8fa3', '#4fd6e2', '#8ff3f6', '#d2ffff'],
    ['NEW', 'IDEA']
  )
  // Desk
  rect(p, 0, 158, 240, 82, (x, y) =>
    (y - 158) % 21 === 20
      ? WOOD[0]
      : p.shade(
          x,
          y,
          WOOD,
          (y < 161 ? 0.95 : 0.5) -
            (y - 158) / 190 +
            (clouds(x / 34 + Math.floor((y - 158) / 21) * 5, y / 2.4) - 0.5) *
              0.6
        )
  )
  // Notebook
  for (let y = 0; y < 8; y++)
    for (let x = 56; x < 196; x++) tint(p, x + y, 206 + y, '#120908', 0.6)
  figure(
    p,
    q => {
      poly(
        q,
        [
          [62, 158],
          [178, 158],
          [196, 208],
          [44, 208]
        ],
        '#7d1f2b'
      )
      for (const s of [-1, 1]) {
        const near = 120 + s * 70
        const far = 120 + s * 54
        poly(
          q,
          s < 0
            ? [
                [far, 156],
                [120, 160],
                [120, 206],
                [near, 202]
              ]
            : [
                [120, 160],
                [far, 156],
                [near, 202],
                [120, 206]
              ],
          ramp(
            q,
            PAPER,
            x =>
              0.98 -
              (1 - Math.min(1, Math.abs(x - 120) / 18)) * 0.6 -
              (s > 0 ? 0 : 0.05)
          )
        )
      }
    },
    '#22110d'
  )
  for (let i = 0; i < 7; i++) {
    const y = 165 + i * 5
    const reach = 48 + ((i * 5) / 46) * 14
    line(
      p,
      [
        [120 - reach, y - 2],
        [114, y + 1]
      ],
      '#7fb2c9'
    )
    line(
      p,
      [
        [126, y + 1],
        [120 + reach, y - 2]
      ],
      '#7fb2c9'
    )
    if (i < 6) {
      line(
        p,
        [
          [122 - reach + 2, y - 4],
          [98 + hash(i, 3) * 12, y - 2]
        ],
        '#2b3f69',
        1
      )
      if (i < 3)
        line(
          p,
          [
            [130, y - 1],
            [150 + hash(i, 5) * 16, y - 3]
          ],
          '#2b3f69',
          1
        )
    }
  }
  for (const [y, c] of [
    [180, '#74e085'],
    [186, '#74e085'],
    [192, '#ff8fc7']
  ]) {
    rect(p, 131, y, 5, 5, '#2b3f69')
    rect(p, 132, y + 1, 3, 3, c)
    rect(p, 140, y + 1, 22, 1, '#2b3f69')
  }
  // Quill and ink
  figure(
    p,
    q => {
      const shaft = curve([158, 184], [178, 160], [208, 128], 60)
      for (const [i, [x, y]] of shaft.entries()) {
        if (i < 16) continue
        const wide = Math.sin(((i - 16) / 46) ** 0.7 * Math.PI) * 9
        for (let k = -wide; k < wide; k += 0.5)
          if (Math.abs((i + Math.abs(k)) % 17) > 1.2)
            q.shade(
              x + k * 0.72,
              y + k * 0.7,
              ['#8fa3cf', '#c9d6f2', '#ffffff'],
              k < 0 ? 0.95 : 0.35
            )
      }
      line(q, shaft, '#6d7a96')
      line(q, shaft.slice(0, 7), '#22110d', 2)
    },
    '#1c2a4c'
  )
  figure(
    p,
    q => {
      ellipse(q, 214, 190, 14, 12, (u, v, x, y) =>
        q.shade(
          x,
          y,
          ['#0a1730', '#1b4a78', '#2f7ca3', '#cdeef2'],
          0.6 - u * 0.4 - v * 0.4
        )
      )
      rect(q, 208, 174, 13, 7, '#1b4a78')
      rect(q, 206, 172, 17, 3, '#7cc5d6')
    },
    '#081226'
  )
  // Candle
  figure(
    p,
    q => {
      ellipse(q, 28, 196, 18, 5, '#a86f28')
      ellipse(q, 28, 194, 18, 4, '#f5c651')
      rect(
        q,
        22,
        162,
        13,
        32,
        ramp(q, PAPER, x => 1 - (x - 22) / 15)
      )
      rect(q, 21, 166, 3, 12, '#fffbea')
      rect(q, 33, 165, 3, 8, '#cdc2a8')
    },
    '#22110d'
  )
  rect(p, 28, 158, 1, 4, '#22110d')
  ellipse(p, 28, 151, 4, 8, (u, v) =>
    Math.hypot(u, v - 0.4) < 0.5 ? '#fff6c9' : v < -0.4 ? '#ff8f3c' : '#ffcf6b'
  )
  glow(p, 28, 152, 92, 84, '#ffb04a', 0.6)
}
