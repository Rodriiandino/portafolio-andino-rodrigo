// Inmobiliaria: the golden house of its logo, on top of the hill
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
  tint,
  traveler
} from '../paint.mjs'

const SKY = ['#0b0b10', '#17171d', '#2a2826', '#4f4430', '#8f743c', '#d9b665']
const HILL = ['#08090c', '#121417', '#1e211f', '#33342a', '#5a5236']
const WALL = ['#5a4726', '#97793f', '#d0ac5e', '#f0d592', '#fff4d0']
const ROOF = ['#15151a', '#26262d', '#3b3b45', '#5b5b68']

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
      (x, y) => (y / 172) ** 1.6 * 0.9 + (clouds(x / 50, y / 13) - 0.5) * 0.6
    )
  )
  stars(p, 110, 110, '#d9b665', '#fff4d0')
  glow(p, 120, 116, 112, 92, '#e8c877', 0.55)
  // The city below
  for (let i = 0; i < 30; i++) {
    const x = i * 8.2 - 3
    const h = 10 + hash(i, 5) * 34
    rect(p, x, 176 - h, 8, h + 8, i % 2 ? '#1a1a1e' : '#222126')
    for (let y = 180 - h; y < 174; y += 5)
      for (const a of [2, 5])
        if (hash(x + a, y) > 0.62) rect(p, x + a, y, 1, 2, '#e8c877')
  }
  const top = x =>
    206 - Math.exp(-(((x - 122) / 74) ** 2)) * 42 + clouds(x / 12, 4) * 3
  land(
    p,
    top,
    ramp(
      p,
      HILL,
      (x, y) => 0.95 - (y - top(x)) / 62 + (clouds(x / 6, y / 3) - 0.5) * 0.7
    ),
    '#a8894a'
  )
  // The path to the door
  curve([112, 166], [104, 190], [146, 204], 60)
    .concat(curve([146, 204], [176, 218], [120, 246], 60))
    .forEach(([x, y], i) => {
      const w = 5 + i / 8
      for (let a = -w; a < w; a++)
        for (const b of [0, 1])
          p.shade(
            x + a,
            y + b,
            WALL,
            0.5 - i / 500 + (clouds((x + a) / 4, y / 2) - 0.5) * 0.5
          )
    })
  // The house
  figure(
    p,
    q => {
      const wall = k =>
        ramp(q, WALL, (x, y) => k - (y - 90) / 210 + (y % 7 === 0 ? -0.16 : 0))
      rect(q, 66, 104, 74, 64, wall(0.88))
      rect(q, 140, 122, 40, 46, wall(0.62))
      poly(
        q,
        [
          [66, 104],
          [103, 64],
          [140, 104]
        ],
        wall(0.95)
      )
      // Chimney and roofs
      rect(
        q,
        122,
        62,
        12,
        30,
        ramp(q, WALL, x => 0.5 - (x - 122) / 30)
      )
      rect(q, 120, 60, 16, 4, ROOF[2])
      line(
        q,
        [
          [56, 112],
          [103, 60],
          [150, 112]
        ],
        ROOF[1],
        8
      )
      line(
        q,
        [
          [56, 109],
          [103, 57],
          [150, 109]
        ],
        ROOF[3],
        3
      )
      poly(
        q,
        [
          [136, 106],
          [178, 106],
          [190, 124],
          [138, 124]
        ],
        ramp(
          q,
          ROOF,
          (x, y) =>
            0.8 - (y - 106) / 30 + ((x + Math.floor(y / 4) * 4) % 8 ? 0 : -0.3)
        )
      )
    },
    '#0b0b10'
  )
  const win = (x, y, w, h) => {
    rect(p, x - 2, y - 2, w + 4, h + 4, ROOF[1])
    rect(
      p,
      x,
      y,
      w,
      h,
      ramp(
        p,
        ['#f0a33a', '#ffcf6b', '#fff3c0', '#ffffff'],
        (a, b) => 0.95 - ((b - y) / h) * 0.6
      )
    )
    rect(p, x + (w >> 1), y, 1, h, ROOF[1])
    rect(p, x, y + (h >> 1), w, 1, ROOF[1])
    rect(p, x - 3, y + h + 2, w + 6, 2, '#fff4d0')
    glow(p, x + w / 2, y + h / 2, w + 12, h + 10, '#ffcf6b', 0.35)
  }
  win(74, 116, 16, 18)
  win(118, 116, 16, 18)
  win(150, 132, 20, 16)
  ellipse(p, 103, 88, 8, 8, (u, v, x, y) =>
    Math.hypot(u, v) > 0.75
      ? ROOF[1]
      : x === 103 || y === 88
        ? ROOF[1]
        : '#fff3c0'
  )
  glow(p, 103, 88, 20, 20, '#ffcf6b', 0.4)
  rect(p, 95, 134, 18, 34, ROOF[0])
  rect(p, 97, 136, 14, 32, '#8f3d24')
  rect(p, 99, 139, 10, 10, '#c4602f')
  rect(p, 99, 152, 10, 12, '#c4602f')
  rect(p, 108, 151, 2, 2, '#fff3c0')
  rect(p, 91, 166, 26, 4, '#fff4d0')
  // Smoke
  for (let i = 0; i < 46; i++)
    ellipse(
      p,
      128 + Math.sin(i / 8) * (2 + i / 7) + i * 0.35,
      56 - i,
      2 + i / 14,
      2 + i / 18,
      (u, v, x, y) => {
        tint(p, x, y, '#e6dcc0', 0.16 * (1 - i / 46))
      }
    )
  // Trees
  for (const [x, y, h] of [
    [44, 178, 46],
    [32, 186, 34],
    [200, 178, 52],
    [214, 188, 38]
  ]) {
    for (let j = 0; j < h; j++) {
      const w = 1 + (j / h) * 12 * (0.7 + (j % 8) / 20)
      for (let a = -w; a < w; a++)
        p.shade(
          x + a,
          y - h + j,
          ['#07090a', '#10171a', '#1c2a26', '#3a4a34'],
          0.62 -
            ((x > 120 ? -a : a) / 30) * -1 +
            (hash(Math.floor(x + a), j) - 0.5) * 0.4
        )
    }
    rect(p, x - 1, y, 3, 5, '#1a120c')
  }
  // The sign: a key means it can be yours
  figure(
    p,
    q => {
      rect(q, 176, 172, 4, 38, '#5a4726')
      rect(q, 180, 175, 32, 3, '#5a4726')
      rect(q, 183, 181, 28, 20, '#17171d')
      rect(q, 184, 182, 26, 18, '#d9b665')
      rect(q, 185, 183, 24, 16, '#17171d')
      ellipse(q, 191, 191, 4, 4, (u, v) =>
        Math.hypot(u, v) > 0.45 ? '#fff3c0' : null
      )
      rect(q, 195, 190, 11, 2, '#fff3c0')
      rect(q, 200, 192, 2, 3, '#fff3c0')
      rect(q, 204, 192, 2, 4, '#fff3c0')
    },
    '#08090c'
  )
  for (const x of [187, 206]) rect(p, x, 178, 1, 3, '#d9b665')
  traveler(p, 84, 214, { blade: '#ffcf6b', rim: '#d9b665' })
}
