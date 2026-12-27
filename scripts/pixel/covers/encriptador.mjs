// Encriptador: a message locked under seal, on the desk of a scribe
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

const DARK = ['#0a0d0b', '#141a16', '#1f2a23', '#2f4035', '#486350']
const PAPER = ['#8a7446', '#c2a867', '#e8d79f', '#f7edc6', '#fffbe6']
const GREEN = ['#0f2f22', '#1d5840', '#34805e', '#5bb488', '#b0eccb']
const BRASS = ['#4a2f10', '#8f6420', '#cf9a38', '#f5cf6c', '#fff4c0']

export default p => {
  rect(
    p,
    0,
    0,
    240,
    240,
    ramp(
      p,
      DARK,
      (x, y) =>
        0.68 -
        Math.hypot((x - 120) / 180, (y - 100) / 150) * 0.75 +
        (clouds(x / 14, y / 14) - 0.5) * 0.35
    )
  )
  // Shelves with rolled messages
  for (let r = 0; r < 5; r++)
    for (let c = 0; c < 10; c++) {
      const x = c * 25 - 6
      const y = 4 + r * 32
      rect(p, x, y, 23, 29, '#0a0d0b')
      rect(p, x, y + 29, 25, 3, '#33291a')
      rect(p, x, y + 29, 25, 1, '#594629')
      rect(p, x + 23, y, 2, 29, '#33291a')
      const n = Math.floor(hash(r, c) * 4)
      for (let i = 0; i < n; i++) {
        const a = x + 6 + (i % 2) * 11
        const b = y + 23 - Math.floor(i / 2) * 11
        ellipse(p, a, b, 5, 5, (u, v) =>
          Math.hypot(u, v) < 0.35
            ? '#33291a'
            : u + v < 0
              ? '#a08c56'
              : '#75623a'
        )
      }
      for (let j = 0; j < 32; j++)
        for (let i = 0; i < 25; i++)
          tint(
            p,
            x + i,
            y + j,
            '#0a0d0b',
            0.3 + Math.hypot((x - 110) / 200, (y - 60) / 200) * 0.6
          )
    }
  glow(p, 120, 100, 120, 100, '#f5cf6c', 0.42)
  // Table
  rect(
    p,
    0,
    170,
    240,
    70,
    ramp(
      p,
      ['#1a110b', '#33221a', '#54392a', '#7a553b', '#a67a52'],
      (x, y) =>
        (y < 173 ? 0.95 : 0.55) -
        (y - 170) / 160 +
        (clouds(x / 32, y / 2.4) - 0.5) * 0.6
    )
  )
  // The scroll
  figure(
    p,
    q => {
      for (let y = 34; y < 188; y++) {
        const w = 66 + Math.round((clouds(y / 5, 2) - 0.5) * 4)
        for (let x = 120 - w; x < 120 + w; x++)
          q.shade(
            x,
            y,
            PAPER,
            0.86 -
              Math.max(0, Math.abs(x - 120) - 44) / 50 +
              (clouds(x / 9, y / 9) - 0.5) * 0.35 -
              (y - 34) / 700
          )
      }
      for (const y of [28, 184]) {
        rect(
          q,
          48,
          y,
          145,
          12,
          ramp(q, PAPER, (x, b) => 0.95 - Math.abs(b - y - 4) / 11)
        )
        for (const x of [40, 192]) {
          rect(
            q,
            x,
            y - 1,
            9,
            14,
            ramp(q, GREEN, (a, b) => 0.8 - (b - y) / 18)
          )
          rect(q, x === 40 ? 36 : 201, y + 3, 4, 6, BRASS[2])
        }
      }
    },
    '#1a110b'
  )
  // The message, plain on top; what comes out, below
  const ink = '#3a2a18'
  text(p, 'HOLA', 73, 50, ink, { scale: 2 })
  for (const [y, w] of [
    [69, 92],
    [74, 78]
  ])
    rect(p, 73, y, w, 1, '#8a7446')
  const rune = (x, y, n) => {
    const c = '#1d5840'
    rect(p, x + 3, y, 2, 13, c)
    const k = Math.floor(hash(n, 7) * 5)
    if (k === 0)
      line(
        p,
        [
          [x + 4, y],
          [x + 9, y + 5],
          [x + 4, y + 8]
        ],
        c,
        2
      )
    if (k === 1) {
      line(
        p,
        [
          [x, y + 5],
          [x + 4, y],
          [x + 8, y + 5]
        ],
        c,
        2
      )
    }
    if (k === 2) {
      line(
        p,
        [
          [x + 4, y + 2],
          [x + 9, y + 6]
        ],
        c,
        2
      )
      line(
        p,
        [
          [x + 4, y + 7],
          [x + 9, y + 11]
        ],
        c,
        2
      )
    }
    if (k === 3) {
      line(
        p,
        [
          [x, y + 9],
          [x + 8, y + 3]
        ],
        c,
        2
      )
    }
    if (k === 4) {
      rect(p, x + 8, y, 2, 13, c)
      line(
        p,
        [
          [x + 4, y + 4],
          [x + 8, y + 9]
        ],
        c,
        2
      )
    }
  }
  for (let r = 0; r < 2; r++)
    for (let i = 0; i < 7; i++) rune(68 + i * 15.5, 146 + r * 19, i + r * 9)
  // The padlock
  glow(p, 120, 110, 58, 46, '#5bb488', 0.55)
  figure(
    p,
    q => {
      ellipse(q, 120, 95, 17, 18, (u, v, x, y) =>
        Math.hypot(u, v) > 0.62 && v < 0.5
          ? q.shade(
              x,
              y,
              ['#59636b', '#97a4ab', '#dbe5e8', '#ffffff'],
              0.75 - u * 0.5 - v * 0.2
            )
          : null
      )
      rect(
        q,
        94,
        100,
        53,
        38,
        ramp(q, BRASS, (x, y) => 0.92 - (x - 94) / 90 - (y - 100) / 90)
      )
      rect(q, 94, 100, 53, 2, BRASS[4])
      rect(q, 94, 134, 53, 4, BRASS[1])
      for (const [x, y] of [
        [97, 104],
        [141, 104],
        [97, 129],
        [141, 129]
      ])
        rect(q, x, y, 3, 3, BRASS[4])
    },
    '#2a1a08'
  )
  ellipse(p, 120, 114, 5, 5, '#2a1a08')
  poly(
    p,
    [
      [118, 116],
      [123, 116],
      [126, 128],
      [115, 128]
    ],
    '#2a1a08'
  )
  glow(p, 120, 118, 12, 14, '#b0eccb', 0.45)
  // The key, a seal and two candles
  figure(
    p,
    q => {
      ellipse(q, 176, 208, 9, 7, (u, v) =>
        Math.hypot(u, v) > 0.5 ? BRASS[3] : null
      )
      line(
        q,
        [
          [184, 206],
          [222, 198]
        ],
        BRASS[3],
        4
      )
      rect(q, 212, 202, 4, 8, BRASS[2])
      rect(q, 219, 201, 4, 9, BRASS[2])
      line(
        q,
        [
          [184, 205],
          [222, 197]
        ],
        BRASS[4]
      )
    },
    '#1a110b'
  )
  figure(
    p,
    q => {
      ellipse(q, 160, 176, 11, 11, (u, v, x, y) =>
        q.shade(
          x,
          y,
          ['#5a0f16', '#9c2023', '#d8463a', '#ff8f7a'],
          0.65 - u * 0.35 - v * 0.4
        )
      )
      text(q, 'R', 158, 173, '#5a0f16')
    },
    '#3a0a10'
  )
  for (const [x, h] of [
    [22, 44],
    [216, 34]
  ]) {
    figure(
      p,
      q => {
        ellipse(q, x, 194, 14, 4, BRASS[2])
        rect(
          q,
          x - 5,
          194 - h,
          11,
          h,
          ramp(q, PAPER, a => 0.98 - (a - x + 5) / 16)
        )
      },
      '#1a110b'
    )
    ellipse(p, x, 186 - h, 3, 7, (u, v) => (v > 0 ? '#fff6c9' : '#ffb04a'))
    glow(p, x, 186 - h, 56, 56, '#ffcf6b', 0.6)
  }
}
