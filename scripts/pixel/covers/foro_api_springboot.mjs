// Foro API: the crossroads where every request finds its way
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
  tint,
  traveler
} from '../paint.mjs'

const SKY = ['#070b20', '#0b1238', '#12266a', '#1c4bb0', '#4a8bea', '#a6dcf0']
const GRASS = ['#070d1c', '#0c1a2c', '#13303a', '#1f4f4a', '#37755a']
const WOOD = ['#22130f', '#43261a', '#6a4028', '#95633a', '#c4915a']
const ROAD = ['#3a3040', '#5d4c54', '#8a7164', '#b99a7a', '#e2c79a']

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
      (x, y) => (y / 160) ** 1.4 * 0.92 + (clouds(x / 46, y / 12) - 0.5) * 0.7
    )
  )
  stars(p, 100, 110, '#a6dcf0')
  // Mountains, and one tower at the end of each road
  land(p, x => 150 - clouds(x / 24, 7) * 44, '#12266a', '#3d63d8')
  const tower = (x, y, k, lit) => {
    for (const [a, w, h] of [
      [-9, 7, 20],
      [-2, 9, 32],
      [7, 6, 16]
    ]) {
      rect(p, x + a * k, y - h * k, w * k, h * k, '#0a1234')
      poly(
        p,
        [
          [x + a * k - 2, y - h * k],
          [x + (a + w / 2) * k, y - (h + 11) * k],
          [x + (a + w) * k + 2, y - h * k]
        ],
        '#0a1234'
      )
      rect(p, x + (a + w / 2) * k - 1, y - (h - 6) * k, 2, 4, lit)
    }
    glow(p, x, y - 16 * k, 26 * k, 26 * k, lit, 0.35)
  }
  tower(26, 150, 1, '#61affe')
  tower(214, 146, 1, '#fca130')
  tower(66, 140, 0.8, '#49cc90')
  tower(178, 140, 0.8, '#f93e3e')
  land(
    p,
    x => 156 - clouds(x / 34, 2) * 12,
    ramp(
      p,
      GRASS,
      (x, y) => 0.85 - (y - 146) / 100 + (clouds(x / 7, y / 3) - 0.5) * 0.6
    ),
    '#4a8bea'
  )
  // Roads
  const road = (points, w1, w2) =>
    points.forEach(([x, y], i) => {
      const w = w1 + (w2 - w1) * (i / points.length) ** 1.6
      for (let a = -w; a <= w; a++)
        for (const b of [0, 1])
          p.shade(
            x + a,
            y + b,
            ROAD,
            0.78 -
              Math.abs(a / w) ** 4 * 0.5 +
              (clouds((x + a) / 4, y / 2) - 0.5) * 0.7
          )
    })
  road(curve([26, 152], [44, 178], [120, 206], 160), 1, 13)
  road(curve([214, 148], [196, 178], [120, 206], 160), 1, 13)
  road(curve([66, 142], [92, 160], [116, 200], 120), 1, 9)
  road(curve([178, 142], [150, 160], [124, 200], 120), 1, 9)
  road(curve([120, 200], [122, 224], [112, 246], 70), 15, 34)
  // The signpost
  glow(p, 120, 100, 92, 88, '#a6dcf0', 0.4)
  ellipse(p, 122, 204, 22, 5, (u, v, x, y) => {
    tint(p, x, y, '#070b20', 0.7)
  })
  figure(
    p,
    q =>
      rect(q, 115, 34, 11, 170, (x, y) =>
        q.shade(
          x,
          y,
          WOOD,
          0.9 - (x - 115) / 12 + (clouds(x / 2, y / 16) - 0.5) * 0.6
        )
      ),
    '#120a0c'
  )
  const sign = (y, dir, word, [dark, base, light], w) => {
    const l = dir > 0 ? 104 : 136 - w
    const r = l + w
    figure(
      p,
      q =>
        poly(
          q,
          dir > 0
            ? [
                [l, y],
                [r, y],
                [r + 13, y + 11],
                [r, y + 22],
                [l, y + 22]
              ]
            : [
                [l, y],
                [r, y],
                [r, y + 22],
                [l, y + 22],
                [l - 13, y + 11]
              ],
          (a, b) =>
            b < y + 2
              ? light
              : b > y + 19
                ? dark
                : clouds(a / 18, b / 1.6 + y) > 0.6
                  ? dark
                  : base
        ),
      '#0a0c1c'
    )
    text(
      p,
      word,
      dir > 0 ? l + 9 : r - 9 - (word.length * 12 - 2),
      y + 4,
      '#ffffff',
      { scale: 2 }
    )
    for (const x of [116, 122]) rect(p, x, y + 10, 2, 2, dark)
  }
  sign(42, 1, 'GET', ['#2f74c4', '#4f9ff0', '#a5d2ff'], 74)
  sign(70, -1, 'POST', ['#268a5c', '#3bb67d', '#8eeabf'], 78)
  sign(98, 1, 'PUT', ['#b86a12', '#f0922a', '#ffcf8a'], 70)
  sign(126, -1, 'DELETE', ['#a82026', '#e23b3b', '#ff9a90'], 92)
  // A lantern on top, and an owl that listens
  figure(
    p,
    q => {
      rect(q, 113, 18, 15, 16, '#ffcf6b')
      rect(q, 116, 20, 9, 12, '#fff6c9')
      rect(q, 111, 15, 19, 3, '#43261a')
      rect(q, 118, 11, 5, 4, '#43261a')
    },
    '#120a0c'
  )
  glow(p, 120, 26, 44, 40, '#ffcf6b', 0.7)
  // Stones and grass
  for (let i = 0; i < 60; i++) {
    const x = hash(i, 51) * 240
    if (Math.abs(x - 114) < 42) continue
    const y = 206 + hash(i, 52) * 36
    line(
      p,
      [
        [x, y],
        [x + (hash(i, 53) - 0.5) * 7, y - 7 - hash(i, 54) * 6]
      ],
      GRASS[3 + (i % 2)]
    )
  }
  for (const [x, y, r] of [
    [60, 214, 9],
    [178, 218, 11],
    [196, 212, 6]
  ])
    figure(
      p,
      q =>
        ellipse(q, x, y, r, r * 0.65, (u, v, a, b) =>
          q.shade(
            a,
            b,
            ['#1b2440', '#34446a', '#6079a0', '#a6bcd8'],
            0.65 - u * 0.35 - v * 0.45
          )
        ),
      '#070b20'
    )
  traveler(p, 158, 208)
}
