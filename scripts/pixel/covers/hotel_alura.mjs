// Hotel Alura: the hotel, with someone awake on every floor
import {
  clouds,
  ellipse,
  figure,
  glow,
  hash,
  poly,
  ramp,
  rect,
  text,
  tint,
  traveler
} from '../paint.mjs'

const SKY = ['#1b2130', '#3a3142', '#7a4a4c', '#c97a5e', '#f3b184', '#fbe3bb']
const STONE = ['#6d5f56', '#a08e78', '#d1be9c', '#f2e5c6', '#fffbea']
const GREEN = ['#0c241c', '#16402f', '#24664a', '#3d8f6a', '#79c79c']

export default p => {
  rect(
    p,
    0,
    0,
    240,
    240,
    ramp(
      p,
      SKY,
      (x, y) => (y / 170) ** 1.2 * 0.95 + (clouds(x / 48, y / 12) - 0.5) * 0.6
    )
  )
  for (let i = 0; i < 40; i++)
    p.set(hash(i, 1) * 240, hash(i, 2) * 60, '#fbe3bb')
  for (let x = 0; x < 240; x++) {
    const top = 156 - clouds(x / 18, 3) * 40
    rect(p, x, top, 1, 180 - top, '#4a3a48')
  }
  figure(
    p,
    q => {
      // Wings and tower
      const face = ramp(
        q,
        STONE,
        (x, y) =>
          0.92 -
          Math.max(0, x - 60) / 260 -
          (y - 40) / 420 +
          (clouds(x / 7, y / 7) - 0.5) * 0.18
      )
      rect(q, 40, 92, 160, 90, face)
      rect(q, 82, 46, 76, 136, face)
      for (const [x, y, w] of [
        [36, 88, 168],
        [78, 42, 84]
      ]) {
        rect(q, x, y, w, 6, GREEN[2])
        rect(q, x, y, w, 1, GREEN[4])
      }
      poly(
        q,
        [
          [78, 42],
          [92, 26],
          [148, 26],
          [162, 42]
        ],
        ramp(q, GREEN, (x, y) => 0.75 - (y - 26) / 30)
      )
      for (const x of [82, 154]) rect(q, x, 48, 4, 134, STONE[1])
    },
    '#1b1518'
  )
  // Windows
  for (let y = 100; y < 150; y += 25)
    for (const x of [48, 64, 163, 180]) pane(p, x, y)
  for (let y = 78; y < 150; y += 24)
    for (const x of [92, 114, 136]) pane(p, x, y)
  function pane(p, x, y) {
    const lit = hash(x, y) > 0.34
    rect(p, x - 1, y - 1, 14, 18, '#3a3142')
    rect(p, x, y, 12, 16, lit ? '#ffd98a' : '#33475c')
    if (lit) {
      rect(p, x, y, 12, 5, '#fff3c9')
      if (hash(y, x) > 0.6) {
        ellipse(p, x + 6, y + 9, 2, 2, '#7a4a4c')
        rect(p, x + 3, y + 11, 7, 5, '#7a4a4c')
      } else {
        rect(p, x, y, 3, 16, '#e2895e')
        rect(p, x + 9, y, 3, 16, '#e2895e')
      }
    } else rect(p, x + 2, y + 2, 2, 6, '#6b8aa0')
    rect(p, x + 5, y, 1, 16, '#3a3142')
    rect(p, x - 2, y + 16, 16, 2, '#fffbea')
    if (hash(x, y + 3) > 0.45)
      for (let i = 0; i < 14; i++)
        rect(
          p,
          x - 1 + i,
          y + 13 + hash(i, x) * 2,
          1,
          4,
          i % 4 === 1 ? '#ff8f8f' : GREEN[3]
        )
    if (lit) glow(p, x + 6, y + 8, 14, 15, '#ffd98a', 0.25)
  }
  // Sign
  figure(
    p,
    q => {
      rect(q, 84, 50, 72, 20, '#17191f')
      rect(q, 86, 52, 68, 16, '#22262e')
    },
    '#0c0d10'
  )
  text(p, 'HOTEL', 91, 53, '#ffe9b8', { scale: 2 })
  glow(p, 120, 60, 58, 26, '#ffcf6b', 0.45)
  rect(p, 119, 8, 2, 18, '#1b1518')
  poly(
    p,
    [
      [121, 8],
      [140, 12],
      [121, 17]
    ],
    '#e2654f'
  )
  // Door, marquee and carpet
  figure(
    p,
    q => {
      rect(q, 100, 146, 40, 36, '#3a2418')
      for (const x of [103, 121]) {
        rect(q, x, 150, 16, 32, '#ffd98a')
        rect(q, x, 150, 16, 8, '#fff3c9')
        rect(q, x + 7, 150, 1, 32, '#3a2418')
      }
      poly(
        q,
        [
          [92, 140],
          [148, 140],
          [154, 150],
          [86, 150]
        ],
        (x, y) =>
          Math.floor((x + (120 - x) * (150 - y) * 0.012) / 8) % 2
            ? '#fffbea'
            : GREEN[2]
      )
    },
    '#1b1518'
  )
  // Garden
  rect(
    p,
    0,
    182,
    240,
    58,
    ramp(
      p,
      GREEN,
      (x, y) => 0.55 - (y - 182) / 100 + (clouds(x / 6, y / 3) - 0.5) * 0.7
    )
  )
  for (let y = 182; y < 240; y++) {
    const w = 13 + (y - 182) * 0.62
    for (let x = 120 - w; x < 120 + w; x++)
      p.shade(
        x,
        y,
        STONE,
        0.7 - (y - 182) / 120 + (clouds(x / 5, y / 2) - 0.5) * 0.4
      )
    for (let x = 120 - w * 0.6; x < 120 + w * 0.6; x++)
      p.set(
        x,
        y,
        Math.abs(x - 120) > w * 0.5 ? '#ffcf6b' : y % 9 ? '#b8382f' : '#96261f'
      )
  }
  for (const [x, r] of [
    [20, 17],
    [52, 12],
    [78, 9],
    [162, 9],
    [188, 12],
    [220, 17]
  ])
    figure(
      p,
      q =>
        ellipse(q, x, 186 - r * 0.4, r, r, (u, v, a, b) =>
          q.shade(
            a,
            b,
            GREEN,
            0.62 - u * 0.3 - v * 0.45 + (hash(a >> 1, b >> 1) - 0.5) * 0.4
          )
        ),
      GREEN[0]
    )
  for (const x of [88, 152]) {
    rect(p, x, 170, 2, 28, '#17191f')
    rect(p, x - 2, 163, 6, 7, '#fff3c9')
    glow(p, x + 1, 166, 24, 24, '#ffcf6b', 0.7)
  }
  for (let y = 184; y < 230; y++)
    for (let x = 90; x < 150; x++)
      tint(
        p,
        x,
        y,
        '#ffd98a',
        0.42 * (1 - (y - 184) / 46) * (1 - Math.abs(x - 120) / 32)
      )
  traveler(p, 144, 216, { blade: '#79c79c', cloak: '#0c0d14', rim: '#ffb184' })
}
