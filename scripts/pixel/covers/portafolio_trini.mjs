// Andino Trinidad: her heart with a pen nib rises over the hills, and her works
// float around it
import {
  bayer,
  clouds,
  curve,
  ellipse,
  figure,
  glow,
  hash,
  land,
  line,
  poly,
  ramp,
  rect,
  stars,
  traveler
} from '../paint.mjs'

const SKY = ['#241850', '#3b2a7c', '#5a43a8', '#8166c9', '#ab94e6', '#d9ccfa']
const HILL = ['#1c1240', '#2e1f63', '#4a3690', '#6f57ba']
const LIME = ['#5d7a12', '#8fae1c', '#c4dc34', '#e6f27a', '#fbffd0']

const heart = (u, v) => {
  const y = -v * 1.15 + 0.12
  return (u * u * 1.35 + y * y - 0.62) ** 3 - u * u * 1.35 * y ** 3 * 1.1
}

export default p => {
  rect(
    p,
    0,
    0,
    240,
    240,
    ramp(p, SKY, (x, y) => y / 210 + (clouds(x / 44, y / 13) - 0.5) * 0.75)
  )
  stars(p, 90, 130, '#d9ccfa')
  glow(p, 120, 88, 108, 92, '#e6d8ff', 0.85)
  // Her works, like cards in the air
  const card = (x, y, tilt, draw) =>
    figure(
      p,
      q => {
        const at = (a, b) => [x + a, y + b + Math.round(a * tilt)]
        for (let b = 0; b < 40; b++)
          for (let a = 0; a < 30; a++) {
            const [i, j] = at(a, b)
            const edge = a < 2 || b < 2 || a > 27 || b > 32
            q.set(i, j, edge ? '#fdfaff' : draw(a - 2, b - 2, i, j))
          }
        for (let a = 5; a < 20; a++) q.set(...at(a, 36), '#ab94e6')
      },
      '#241850'
    )
  card(16, 52, 0.18, (a, b) =>
    Math.hypot(a - 13, b - 13) < 8
      ? '#ff8fc7'
      : b > 20 + Math.sin(a / 3) * 3
        ? '#6f57ba'
        : '#ffd9ec'
  )
  card(194, 58, -0.18, (a, b) => ((a + b) % 12 < 6 ? '#c4dc34' : '#5a43a8'))
  card(32, 112, -0.12, (a, b) =>
    Math.abs(a - 13) + Math.abs(b - 15) < 11 ? '#ffb347' : '#b23a7a'
  )
  card(178, 116, 0.12, (a, b) =>
    b > 18 ? '#2e1f63' : Math.hypot(a - 18, b - 9) < 5 ? '#fbffd0' : '#8166c9'
  )
  // Dashed threads
  for (const points of [
    curve([30, 46], [70, 6], [112, 34], 60),
    curve([210, 52], [182, 8], [136, 32], 60),
    curve([62, 142], [84, 168], [104, 142], 50),
    curve([180, 146], [160, 170], [138, 142], 50)
  ])
    points.forEach(
      (_, i) => i % 6 < 3 && i && line(p, points.slice(i - 1, i + 1), '#fdfaff')
    )
  // The heart
  figure(
    p,
    q => {
      for (let y = 30; y < 150; y++)
        for (let x = 60; x < 180; x++) {
          const u = (x - 120) / 60
          const v = (y - 90) / 58
          if (heart(u, v) < 0) q.shade(x, y, LIME, 0.72 - u * 0.25 - v * 0.42)
        }
    },
    '#241850'
  )
  figure(p, q => {
    for (let y = 30; y < 150; y++)
      for (let x = 60; x < 180; x++) {
        const u = (x - 120) / 51
        const v = (y - 89) / 49
        if (heart(u, v) < 0)
          q.shade(
            x,
            y,
            ['#4a3690', '#6f57ba', '#8f78d8'],
            0.55 - v * 0.5 - u * 0.2
          )
      }
  })
  // The nib
  figure(
    p,
    q => {
      poly(
        q,
        [
          [120, 116],
          [105, 88],
          [112, 64],
          [128, 64],
          [135, 88]
        ],
        ramp(q, ['#b9b0d6', '#e4def4', '#ffffff'], x => 1.05 - (x - 104) / 34)
      )
      rect(
        q,
        110,
        55,
        21,
        8,
        ramp(q, LIME, x => 1 - (x - 110) / 24)
      )
    },
    '#241850'
  )
  ellipse(p, 120, 86, 4, 4, '#241850')
  line(
    p,
    [
      [120, 88],
      [120, 114]
    ],
    '#241850'
  )
  // Anchor points of a vector drawing
  for (const [x, y] of [
    [72, 78],
    [167, 78],
    [120, 140]
  ]) {
    rect(p, x - 2, y - 2, 6, 6, '#241850')
    rect(p, x - 1, y - 1, 4, 4, '#ffffff')
  }
  // Hills
  land(
    p,
    x => 178 - clouds(x / 40, 3) * 22,
    ramp(p, HILL, (x, y) => 1.05 - (y - 160) / 44),
    '#ab94e6'
  )
  land(
    p,
    x => 192 - clouds(x / 52 + 5, 8) * 18,
    ramp(p, HILL, (x, y) => 0.75 - (y - 178) / 60),
    '#6f57ba'
  )
  // The road is her ribbon
  const road = curve([206, 178], [60, 184], [112, 206], 90).concat(
    curve([112, 206], [160, 222], [74, 246], 70)
  )
  road.forEach(([x, y], i) => {
    const w = 3 + (i / road.length) * 17
    for (let k = -w; k < w; k++)
      p.shade(x + k, y, LIME, 0.72 - (k / w) * 0.22 - i / 500)
    for (let k = -w; k < w; k++)
      if (bayer(x + k, y) < 0.5)
        p.shade(x + k, y + 1, LIME, 0.6 - (k / w) * 0.22 - i / 500)
  })
  for (let i = 0; i < 26; i++) {
    const x = Math.floor(hash(i, 40) * 240)
    const y = 196 + Math.floor(hash(i, 41) * 40)
    p.set(x, y, hash(i, 42) > 0.5 ? '#ff8fc7' : '#fbffd0')
    p.set(x, y + 1, '#6f57ba')
  }
  traveler(p, 134, 208, { blade: '#c4dc34', cloak: '#150c33', rim: '#ab94e6' })
}
