// Servicios Rimoldi: the excavator at the quarry, at the end of the day
import {
  clouds,
  ellipse,
  figure,
  glow,
  hash,
  land,
  line,
  poly,
  ramp,
  rect,
  tint
} from '../paint.mjs'

const SKY = ['#1a1016', '#3a1c1c', '#7a3318', '#c65f17', '#f79a2a', '#ffd07a']
const ROCK = ['#0f0b0d', '#1f171a', '#352729', '#54403c', '#7d6153']
const YELLOW = ['#5a2f06', '#a85d0a', '#e8930f', '#ffb52e', '#ffdf7c']
const IRON = ['#0b0b10', '#1b1c25', '#31343f', '#585d6b', '#8e95a5']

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
      (x, y) => (y / 165) ** 1.4 * 0.9 + (clouds(x / 48, y / 11) - 0.5) * 0.7
    )
  )
  // The sun, going down
  glow(p, 160, 112, 96, 84, '#ffd98a', 0.8)
  ellipse(p, 160, 112, 30, 30, (u, v) =>
    v > 0.1 && Math.floor(v * 30) % 7 < 2
      ? null
      : v < -0.2
        ? '#fff3cf'
        : '#ffe19a'
  )
  // Terraces of the quarry
  const step = (base, jump, width, seed, paint, rim) =>
    land(
      p,
      x => base - Math.round(clouds(x / width + seed, seed) * 6) * jump,
      paint,
      rim
    )
  step(
    168,
    7,
    34,
    4,
    ramp(p, ['#4a231a', '#7a3a1e', '#a95522'], (x, y) => 0.85 - (y - 120) / 60),
    '#ef9a45'
  )
  step(
    182,
    6,
    26,
    9,
    ramp(
      p,
      ROCK,
      (x, y) => 0.95 - (y - 142) / 46 + (clouds(x / 5, y / 5) - 0.5) * 0.7
    ),
    '#c98352'
  )
  // A crane, far away
  line(
    p,
    [
      [30, 150],
      [30, 84]
    ],
    '#3a1c1c',
    2
  )
  line(
    p,
    [
      [14, 88],
      [72, 88]
    ],
    '#3a1c1c',
    2
  )
  line(
    p,
    [
      [30, 78],
      [14, 88]
    ],
    '#3a1c1c'
  )
  line(
    p,
    [
      [30, 78],
      [72, 88]
    ],
    '#3a1c1c'
  )
  line(
    p,
    [
      [64, 88],
      [64, 112]
    ],
    '#3a1c1c'
  )
  rect(p, 61, 112, 7, 5, '#3a1c1c')
  // Ground
  land(
    p,
    x => 184 + Math.sin(x / 31) * 2,
    ramp(
      p,
      ROCK,
      (x, y) => 0.62 - (y - 184) / 90 + (clouds(x / 7, y / 3) - 0.5) * 0.9
    ),
    '#a9714d'
  )
  // Machine
  figure(
    p,
    q => {
      // Boom and arm
      poly(
        q,
        [
          [116, 140],
          [100, 134],
          [70, 72],
          [80, 64],
          [90, 70],
          [122, 128]
        ],
        ramp(q, YELLOW, (x, y) => 0.95 - (x - 70) / 80 + (y - 100) / 300)
      )
      poly(
        q,
        [
          [82, 62],
          [84, 76],
          [44, 116],
          [36, 110],
          [70, 66]
        ],
        ramp(q, YELLOW, (x, y) => 0.55 + (110 - y) / 120)
      )
      // Pistons
      line(
        q,
        [
          [112, 122],
          [88, 92]
        ],
        IRON[4],
        3
      )
      line(
        q,
        [
          [108, 116],
          [96, 101]
        ],
        '#d9deea',
        2
      )
      line(
        q,
        [
          [92, 66],
          [66, 78]
        ],
        IRON[4],
        3
      )
      ellipse(q, 80, 69, 5, 5, IRON[2])
      ellipse(q, 80, 69, 2, 2, IRON[4])
      ellipse(q, 41, 113, 4, 4, IRON[2])
      // Bucket
      poly(
        q,
        [
          [34, 110],
          [52, 118],
          [56, 136],
          [46, 148],
          [26, 146],
          [22, 132]
        ],
        ramp(q, IRON, (x, y) => 0.85 - (x - 22) / 44 - (y - 110) / 120)
      )
      for (const x of [26, 32, 38, 44])
        poly(
          q,
          [
            [x, 145],
            [x + 5, 145],
            [x + 1, 153]
          ],
          IRON[4]
        )
      // Body
      poly(
        q,
        [
          [104, 132],
          [190, 132],
          [198, 140],
          [198, 164],
          [104, 164]
        ],
        ramp(q, YELLOW, (x, y) => 0.92 - (y - 132) / 38)
      )
      rect(q, 104, 156, 94, 8, IRON[1])
      // Hazard stripes on the counterweight
      for (let y = 142; y < 154; y++)
        for (let x = 168; x < 198; x++)
          if ((x + y) % 12 < 6) q.set(x, y, IRON[1])
      rect(
        q,
        148,
        122,
        30,
        10,
        ramp(q, YELLOW, (x, y) => 0.7 - (y - 122) / 20)
      )
      for (let x = 152; x < 175; x += 4) rect(q, x, 125, 2, 5, IRON[1])
      rect(q, 182, 114, 5, 18, IRON[2])
      rect(q, 181, 112, 7, 3, IRON[3])
      // Cab
      poly(
        q,
        [
          [108, 154],
          [108, 112],
          [114, 100],
          [146, 100],
          [146, 154]
        ],
        ramp(q, YELLOW, (x, y) => 0.85 - (y - 100) / 70)
      )
      poly(
        q,
        [
          [112, 132],
          [112, 113],
          [117, 104],
          [128, 104],
          [128, 132]
        ],
        ramp(
          q,
          ['#1d3245', '#3f6f8d', '#8cc4d8', '#e4f7ff'],
          (x, y) => 0.9 - (x - 112 + y - 104) / 40
        )
      )
      rect(
        q,
        131,
        104,
        12,
        28,
        ramp(
          q,
          ['#1d3245', '#3f6f8d', '#8cc4d8'],
          (x, y) => 0.75 - (y - 104) / 40
        )
      )
      rect(q, 133, 116, 6, 12, '#0f0b0d')
      ellipse(q, 136, 113, 3, 3, '#ffb52e')
      rect(q, 131, 138, 8, 2, IRON[2])
      // Lamp on the roof
      rect(q, 122, 96, 7, 4, '#fff3cf')
    },
    '#120a08'
  )
  glow(p, 126, 97, 16, 12, '#fff3cf', 0.6)
  // Tracks
  figure(
    p,
    q => {
      ellipse(q, 110, 176, 13, 13, IRON[1])
      ellipse(q, 190, 176, 13, 13, IRON[1])
      rect(q, 110, 163, 80, 27, IRON[1])
      for (let x = 102; x < 200; x += 6) {
        rect(q, x, 162, 4, 3, IRON[3])
        rect(q, x + 1, 187, 4, 3, IRON[2])
      }
      for (const x of [111, 131, 150, 169, 189]) {
        ellipse(q, x, 176, 8, 8, IRON[3])
        ellipse(q, x, 176, 5, 5, IRON[1])
        ellipse(q, x, 176, 2, 2, YELLOW[3])
      }
    },
    '#0b0807'
  )
  // Heap of rock under the bucket, and dust
  figure(
    p,
    q =>
      poly(
        q,
        [
          [4, 194],
          [18, 172],
          [32, 164],
          [48, 168],
          [62, 180],
          [74, 194]
        ],
        ramp(
          q,
          ROCK,
          (x, y) =>
            0.95 -
            (x - 10) / 100 -
            (y - 164) / 50 +
            (hash(Math.floor(x / 4), Math.floor(y / 4)) - 0.5) * 0.7
        )
      ),
    '#0f0b0d'
  )
  for (let i = 0; i < 40; i++)
    p.set(24 + hash(i, 1) * 26, 150 + hash(i, 2) * 18, ROCK[3 + (i % 2)])
  for (let y = 170; y < 206; y++)
    for (let x = 0; x < 240; x++)
      tint(
        p,
        x,
        y,
        '#f0a55a',
        (clouds(x / 20, y / 6 + 9) - 0.45) * 0.9 * (1 - Math.abs(y - 188) / 18)
      )
  // Tape in front
  for (let x = 0; x < 240; x++) {
    const y = 214 + Math.round(Math.sin(x / 38) * 4)
    for (let j = 0; j < 9; j++)
      p.set(
        x,
        y + j,
        (x + j) % 18 < 9 ? (j < 2 ? '#ffdf7c' : '#ffb52e') : '#150d0c'
      )
  }
  for (const x of [22, 118, 214]) {
    rect(p, x, 204, 4, 36, '#150d0c')
    rect(p, x, 204, 1, 36, '#7d6153')
  }
}
