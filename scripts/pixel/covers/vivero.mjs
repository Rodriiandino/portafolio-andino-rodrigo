// Vivero Irupé (shop): the anthurium of its front page, in the greenhouse
import {
  clouds,
  curve,
  ellipse,
  figure,
  hash,
  line,
  poly,
  ramp,
  rect,
  tint
} from '../paint.mjs'

const AIR = ['#2f6f5c', '#4f9a78', '#7fc08f', '#b9deaa', '#e9f4c8', '#fffbe0']
const LEAF = ['#0e2f22', '#17503a', '#25794a', '#4aa85a', '#8ed46a', '#d2f29a']
const PINK = ['#6b1238', '#a81f55', '#df3f7c', '#ff76a4', '#ffb3cb', '#fff0f4']
const CLAY = ['#5a2314', '#8f3d20', '#c4602f', '#e98a4d', '#ffbd85']
const WOOD = ['#3a2015', '#5f3a20', '#8c5a30', '#b98147', '#e0ad6c']

// A leaf from `a` to `b`, with its nerve
const leaf = (p, [x1, y1], [x2, y2], width, tone = 0, bend = 0) =>
  figure(
    p,
    q => {
      const long = Math.hypot(x2 - x1, y2 - y1)
      const [dx, dy] = [(x2 - x1) / long, (y2 - y1) / long]
      for (let y = Math.min(y1, y2) - width; y <= Math.max(y1, y2) + width; y++)
        for (
          let x = Math.min(x1, x2) - width;
          x <= Math.max(x1, x2) + width;
          x++
        ) {
          const t = ((x - x1) * dx + (y - y1) * dy) / long
          if (t < 0 || t > 1) continue
          const side =
            (x - x1) * -dy + (y - y1) * dx - Math.sin(t * Math.PI) * bend
          const half = Math.sin(Math.PI * t ** 0.75) * width
          if (Math.abs(side) > half) continue
          const nerve =
            Math.abs(side) < 0.6 ||
            Math.abs((t * long + Math.abs(side) * 0.8) % 9) < 1
          q.shade(
            x,
            y,
            LEAF,
            0.5 + tone - (side / width) * 0.22 + (nerve ? 0.17 : 0) - t * 0.08
          )
        }
    },
    '#0b241b'
  )

const flower = (p, cx, cy, k) => {
  figure(
    p,
    q => {
      for (let y = -46; y < 52; y++)
        for (let x = -46; x < 46; x++) {
          const u = x / 40
          const v = y / 40
          const w = -v * 1.02 + 0.1
          if (
            (u * u * 1.25 + w * w - 0.8) ** 3 - u * u * 1.25 * w ** 3 * 1.5 >
            0
          )
            continue
          const rib = Math.abs(Math.sin(Math.atan2(u, v + 0.55) * 6)) < 0.13
          q.shade(
            cx + x * k,
            cy + y * k,
            PINK,
            0.66 -
              u * 0.24 -
              v * 0.24 +
              (rib ? -0.12 : 0) +
              (clouds(x / 9, y / 9) - 0.5) * 0.25
          )
        }
      if (k > 0.9)
        ellipse(q, cx - 17, cy - 21, 9, 4, (u, v) =>
          Math.hypot(u, v) < 0.6 ? '#fff0f4' : null
        )
    },
    '#3f0a22'
  )
  figure(
    p,
    q => {
      const spike = curve(
        [cx, cy - 8 * k],
        [cx + 5 * k, cy + 6 * k],
        [cx + 15 * k, cy + 22 * k],
        40
      )
      spike.forEach(([x, y], i) =>
        ellipse(q, x, y, (5 - i / 14) * k, (5 - i / 14) * k, (u, v, a, b) =>
          q.shade(
            a,
            b,
            ['#8f5a10', '#d9951f', '#ffcf4a', '#fff3b0'],
            0.72 - u * 0.4 - v * 0.2 + (hash(a, b) - 0.5) * 0.35
          )
        )
      )
    },
    '#6b1238'
  )
}

const pot = (p, cx, y, w, h) =>
  figure(
    p,
    q => {
      poly(
        q,
        [
          [cx - w * 0.86, y + 6],
          [cx + w * 0.86, y + 6],
          [cx + w * 0.62, y + h],
          [cx - w * 0.62, y + h]
        ],
        ramp(q, CLAY, (x, b) => 0.8 - ((x - cx + w) / w) * 0.42 - (b - y) / 200)
      )
      rect(
        q,
        cx - w,
        y,
        w * 2,
        8,
        ramp(q, CLAY, x => 0.98 - ((x - cx + w) / w) * 0.42)
      )
      rect(q, cx - w, y + 7, w * 2, 1, CLAY[0])
    },
    '#2b0f0a'
  )

export default p => {
  rect(
    p,
    0,
    0,
    240,
    240,
    ramp(
      p,
      AIR,
      (x, y) =>
        1.08 -
        Math.hypot((x - 130) / 170, (y - 60) / 150) * 0.9 +
        (clouds(x / 36, y / 30) - 0.5) * 0.3
    )
  )
  // Trees outside, blurred by the glass
  for (let x = 0; x < 240; x++)
    for (let y = 96 + Math.round(clouds(x / 22, 3) * 34); y < 200; y++)
      tint(p, x, y, '#4f9a78', 0.75)
  // Greenhouse
  const iron = '#f4fbea'
  for (const x of [0, 58, 118, 178, 236]) {
    rect(p, x, 40 - Math.abs(118 - x) * -0.12, 4, 170, iron)
    rect(p, x + 3, 50, 1, 160, '#7fc08f')
  }
  for (const y of [100, 152]) rect(p, 0, y, 240, 2, iron)
  line(
    p,
    [
      [0, 52],
      [120, 14],
      [240, 52]
    ],
    iron,
    4
  )
  line(
    p,
    [
      [0, 56],
      [120, 18],
      [240, 56]
    ],
    '#7fc08f'
  )
  for (const x of [30, 60, 90, 150, 180, 210])
    line(
      p,
      [
        [x, 0],
        [x, 14 + Math.abs(120 - x) * 0.32]
      ],
      iron,
      2
    )
  rect(p, 119, 0, 3, 16, iron)
  // Rays
  for (let y = 0; y < 200; y++)
    for (let x = 0; x < 240; x++) {
      const d = (x + y * 0.55) % 74
      if (d < 26) tint(p, x, y, '#fffbe0', 0.3 * (1 - y / 210))
    }
  // Hanging fern
  line(
    p,
    [
      [34, 0],
      [34, 40]
    ],
    '#5f3a20'
  )
  line(
    p,
    [
      [204, 0],
      [204, 34]
    ],
    '#5f3a20'
  )
  for (const [cx, cy, s] of [
    [34, 48, 1],
    [204, 42, 2]
  ]) {
    for (let i = 0; i < 13; i++) {
      const a = (i / 12) * Math.PI
      const end = [
        cx + Math.cos(a) * (24 + hash(i, s) * 8),
        cy + 14 + Math.sin(a) * 18 + hash(s, i) * 12
      ]
      const stem = curve([cx, cy], [cx + Math.cos(a) * 20, cy - 12], end, 16)
      line(p, stem, LEAF[1 + (i % 3)], 2)
      stem.forEach(
        ([x, y], n) =>
          n % 2 &&
          (line(
            p,
            [
              [x, y],
              [x - 3, y + 4]
            ],
            LEAF[2 + (i % 3)]
          ),
          line(
            p,
            [
              [x, y],
              [x + 3, y + 4]
            ],
            LEAF[3]
          ))
      )
    }
    pot(p, cx, cy - 4, 11, 14)
  }
  // Table
  rect(p, 0, 194, 240, 46, (x, y) => {
    if ((y - 194) % 15 === 14) return WOOD[0]
    p.shade(
      x,
      y,
      WOOD,
      (y < 197 ? 0.95 : 0.6) -
        (y - 194) / 110 +
        (clouds(x / 30 + Math.floor((y - 194) / 15) * 9, y / 2) - 0.5) * 0.6
    )
  })
  for (const [x, w] of [
    [50, 26],
    [122, 48],
    [196, 26]
  ])
    ellipse(p, x, 210, w, 5, (u, v, a, b) => {
      tint(p, a, b, '#2b0f0a', 0.65)
    })
  // Its neighbors: a gloxinia and a star of federation
  for (const [x, y, a] of [
    [20, 150, 9],
    [78, 150, 9],
    [28, 172, 8],
    [72, 174, 8]
  ])
    leaf(p, [50, 184], [x, y], a, -0.08)
  for (const [x, y] of [
    [36, 142],
    [56, 134],
    [66, 154],
    [46, 160]
  ])
    figure(
      p,
      q => {
        for (let i = 0; i < 5; i++)
          ellipse(
            q,
            x + Math.cos(i * 1.257) * 6,
            y + Math.sin(i * 1.257) * 6,
            5,
            5,
            (u, v) =>
              Math.hypot(u, v) > 0.72
                ? '#ffffff'
                : Math.hypot(u, v) > 0.4
                  ? '#a06be0'
                  : '#5d2ba6'
          )
        ellipse(q, x, y, 3, 3, '#fff3b0')
      },
      '#2a1152'
    )
  pot(p, 50, 180, 20, 30)
  for (const [x, y, a] of [
    [168, 156, 9],
    [224, 156, 9],
    [174, 176, 8],
    [220, 178, 8]
  ])
    leaf(p, [196, 184], [x, y], a, -0.08)
  for (const [x, y] of [
    [196, 148],
    [182, 162],
    [211, 164]
  ])
    figure(
      p,
      q => {
        for (let i = 0; i < 7; i++) {
          const t = i * 0.8976 - 1.57
          poly(
            q,
            [
              [x, y],
              [x + Math.cos(t - 0.42) * 8, y + Math.sin(t - 0.42) * 8],
              [x + Math.cos(t) * 15, y + Math.sin(t) * 13],
              [x + Math.cos(t + 0.42) * 8, y + Math.sin(t + 0.42) * 8]
            ],
            i % 2 ? '#e0363c' : '#ff6a55'
          )
        }
        ellipse(q, x, y, 3, 3, '#ffcf4a')
      },
      '#5c0f1c'
    )
  pot(p, 196, 180, 20, 30)
  // The anthurium
  leaf(p, [118, 176], [66, 112], 17, 0.02, -8)
  leaf(p, [124, 176], [178, 116], 17, -0.06, 8)
  for (const points of [
    curve([120, 180], [112, 140], [112, 98]),
    curve([124, 180], [150, 140], [158, 62]),
    curve([116, 180], [92, 140], [80, 76])
  ]) {
    line(p, points, '#0b241b', 5)
    line(p, points, LEAF[3], 3)
    line(p, points, LEAF[4], 1)
  }
  flower(p, 80, 66, 0.5)
  flower(p, 162, 54, 0.52)
  leaf(p, [116, 182], [72, 158], 14, 0.12, 5)
  leaf(p, [126, 182], [172, 162], 14, 0.06, -5)
  flower(p, 118, 98, 1)
  leaf(p, [120, 188], [104, 152], 9, 0.18)
  leaf(p, [124, 188], [140, 156], 9, 0.14)
  pot(p, 122, 178, 33, 40)
  rect(p, 106, 194, 32, 12, '#fff8e2')
  rect(p, 106, 194, 32, 1, '#ffffff')
  for (const [x, w] of [
    [110, 14],
    [126, 8]
  ])
    rect(p, x, 198, w, 2, '#c4602f')
  rect(p, 110, 202, 18, 1, '#e0ad6c')
  // Watering can and dust in the light
  for (let i = 0; i < 46; i++)
    p.set(hash(i, 3) * 240, hash(i, 4) * 180, '#fffbe0')
  // Butterfly
  for (const [x, y, c] of [
    [176, 92, '#ffb52e'],
    [46, 104, '#ffffff']
  ]) {
    ellipse(p, x - 4, y - 2, 4, 4, c)
    ellipse(p, x + 4, y - 3, 4, 4, c)
    ellipse(p, x - 3, y + 3, 2, 3, c)
    ellipse(p, x + 3, y + 2, 2, 3, c)
    line(
      p,
      [
        [x, y - 4],
        [x, y + 4]
      ],
      '#3a2015'
    )
  }
}
