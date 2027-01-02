// Vivero Irupé (back office): the same greenhouse at night, run from its console
import {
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
  text,
  traveler
} from '../paint.mjs'

const NIGHT = ['#040b12', '#081822', '#0d2a33', '#154245', '#27665a']
const LEAF = ['#06231a', '#0d402c', '#1b6b41', '#3aa35a', '#82dc74']
const GRASS = ['#040d10', '#08201c', '#0f362b', '#1c5a40']

export default p => {
  rect(
    p,
    0,
    0,
    240,
    240,
    ramp(
      p,
      NIGHT,
      (x, y) => (y / 190) ** 1.3 * 0.85 + (clouds(x / 46, y / 13) - 0.5) * 0.7
    )
  )
  stars(p, 110, 110, '#7fc7b0')
  ellipse(p, 206, 32, 13, 13, (u, v) =>
    Math.hypot(u - 0.5, v + 0.2) < 0.85 ? null : '#e9fbe6'
  )
  land(p, x => 158 - clouds(x / 26, 6) * 34, '#06181b', '#154245')
  land(
    p,
    x => 182 + Math.sin(x / 40) * 2,
    ramp(
      p,
      GRASS,
      (x, y) => 0.8 - (y - 182) / 70 + (clouds(x / 6, y / 3) - 0.5) * 0.8
    ),
    '#27665a'
  )
  glow(p, 120, 120, 118, 96, '#5fe39a', 0.6)
  // The glass house, lit from inside
  const shape = [
    [44, 184],
    [44, 102],
    [120, 48],
    [196, 102],
    [196, 184]
  ]
  poly(
    p,
    shape,
    ramp(
      p,
      ['#0f4a38', '#1c7a50', '#3dbb6e', '#8bec92', '#e4ffc6'],
      (x, y) => 0.98 - Math.hypot((x - 120) / 96, (y - 128) / 84)
    )
  )
  // Plants inside
  const inside = (x, y) => y < 183 && x > 47 && x < 193
  for (let i = 0; i < 24; i++) {
    const x = 52 + i * 6
    const h = 24 + hash(i, 9) * 48
    const tone = LEAF[Math.floor(hash(i, 8) * 3)]
    const lean = (hash(i, 7) - 0.5) * 26
    const stem = curve([x, 184], [x, 184 - h], [x + lean, 184 - h - 6], 18)
    line(p, stem, (a, b) => (inside(a, b) ? tone : null), 2)
    stem.forEach(([a, b], n) => {
      if (n < 5 || n % 3) return
      for (const s of [-1, 1])
        ellipse(p, a + s * 5, b + 2, 5, 2.4, (u, v, c, d) =>
          inside(c, d) ? tone : null
        )
    })
  }
  for (let i = 0; i < 9; i++)
    ellipse(p, 58 + i * 15.5, 126 + hash(i, 2) * 34, 4, 4, (u, v) =>
      hash(i, 1) > 0.5
        ? u < 0
          ? '#ff9fc4'
          : '#df3f7c'
        : v < 0
          ? '#ffe28a'
          : '#f0a33a'
    )
  // Frame
  const iron = '#dff5e2'
  const shade = '#0a2b25'
  for (const x of [44, 82, 120, 158, 196]) {
    const top = 48 + (Math.abs(x - 120) / 76) * 54
    rect(p, x - 1, top, 3, 184 - top, iron)
    rect(p, x + 2, top + 2, 1, 182 - top, shade)
  }
  for (const y of [102, 142]) {
    rect(p, 44, y, 153, 2, iron)
    rect(p, 46, y + 2, 150, 1, shade)
  }
  line(
    p,
    [
      [38, 107],
      [120, 48],
      [202, 107]
    ],
    shade,
    6
  )
  line(
    p,
    [
      [38, 105],
      [120, 46],
      [202, 105]
    ],
    iron,
    4
  )
  rect(p, 40, 180, 160, 6, '#5c7a74')
  rect(p, 40, 180, 160, 1, iron)
  rect(p, 118, 36, 4, 10, iron)
  ellipse(p, 119.5, 34, 4, 4, '#ffcf6b')
  glow(p, 120, 34, 18, 18, '#ffcf6b', 0.7)
  // The console, in front: stock, orders and water
  figure(
    p,
    q => {
      poly(
        q,
        [
          [72, 142],
          [168, 142],
          [174, 192],
          [66, 192]
        ],
        ramp(
          q,
          ['#0a0f16', '#151d28', '#26313f', '#3f4e5e'],
          (x, y) => 0.7 - (y - 142) / 90
        )
      )
      rect(q, 77, 147, 86, 34, '#06100f')
      rect(q, 78, 148, 84, 32, '#0c211c')
    },
    '#04090c'
  )
  const ink = '#5fe39a'
  ;[9, 14, 11, 19, 16, 23].forEach((h, i) =>
    rect(p, 83 + i * 5, 175 - h, 4, h, i === 5 ? '#ffe28a' : ink)
  )
  rect(p, 82, 176, 32, 1, '#27665a')
  for (let i = 0; i < 4; i++) {
    rect(p, 119, 151 + i * 7, 5, 5, ['#ff9fc4', ink, '#ffe28a', '#93ecff'][i])
    rect(p, 127, 152 + i * 7, 12 + hash(i, 3) * 6, 1, '#cdeed6')
    rect(p, 127, 154 + i * 7, 9, 1, '#2f7a5c')
  }
  ellipse(p, 152, 164, 8, 8, (u, v) =>
    Math.hypot(u, v) < 0.6 ? null : Math.atan2(v, u) < 1.4 ? ink : '#1b5a45'
  )
  text(p, '♥', 150, 161, '#ff9fc4')
  glow(p, 120, 164, 60, 30, ink, 0.3)
  for (let i = 0; i < 9; i++)
    rect(p, 80 + i * 9, 185, 6, 3, i % 4 === 1 ? '#ffcf6b' : '#5c7a74')
  // Fireflies
  for (let i = 0; i < 26; i++) {
    const x = hash(i, 21) * 240
    const y = 120 + hash(i, 22) * 110
    p.set(x, y, '#e4ffc6')
    glow(p, x, y, 5, 5, '#bfff8a', 0.5)
  }
  for (let i = 0; i < 70; i++) {
    const x = hash(i, 31) * 240
    line(
      p,
      [
        [x, 240],
        [x + (hash(i, 32) - 0.5) * 10, 218 + hash(i, 33) * 12]
      ],
      GRASS[2 + (i % 2)]
    )
  }
  traveler(p, 52, 212, { blade: '#74e085', rim: '#5fe39a', cloak: '#03080a' })
}
