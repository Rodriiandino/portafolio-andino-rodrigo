// The room of each job of Experience (src/components/Study.astro), under the ones
// of study.mjs: what its text says he did there. One drawing for both styles
// (brush.mjs). `c`: the colors of plants, only of these.
import { hash } from './canvas.mjs'
import {
  BLUE,
  GREEN,
  MINT,
  ORANGE,
  PINK,
  PURPLE,
  RED,
  YELLOW,
  crate,
  cylinder,
  owl,
  robot,
  tick
} from './brush.mjs'
import { ROOM } from '../../src/data/study.js'
import { LIGHT } from './props.mjs'

const FLOOR = 54
const LEAF = ['#1f6b43', '#2f9a5a', '#5fd07a']
const SKIN = '#e6ab84'
const HAIR = '#120d18'
const DARK = ['#15151f', '#2b2b3d', '#45455c']

// Standing on `y`. `to`: where the hand points, from the shoulder
function person(b, x, y, { shirt = DARK, hat, to } = {}) {
  for (const a of [1, 5]) b.box(x + a, y - 7, 3, 7, '#2a3350')
  b.box(x, y - 17, 9, 11, shirt, 1)
  if (to)
    b.line(
      [
        [x + (to[0] < 0 ? 1 : 7), y - 15],
        [x + 4 + to[0], y - 15 + to[1]]
      ],
      SKIN,
      2
    )
  b.oval(x + 4, y - 21, 3.8, 4.2, SKIN)
  if (hat) {
    b.box(x, y - 27, 9, 4, hat, 2)
    b.box(x - 1, y - 24, 11, 1, hat)
  } else {
    b.box(x, y - 26, 9, 4, HAIR, 1)
    b.box(x, y - 23, 2, 3, HAIR)
  }
}

function table(b, m, x, w, tall = 13) {
  b.box(x, FLOOR - tall, w, 2, m.wood[1])
  for (const a of [2, w - 4])
    b.box(x + a, FLOOR - tall + 2, 2, tall - 2, m.wood[0])
}

function monitor(b, m, x, y, w, h, lines) {
  b.box(x + w / 2 - 1, y + h, 3, 3, m.metal[0])
  b.box(x, y, w, h, m.metal[1], 1)
  b.box(x + 1, y + 1, w - 2, h - 2, m.dark)
  for (const [a, c, long, color] of lines)
    b.box(x + 3 + a, y + 3 + c * 3, long, 1, color ?? m.screen)
}

const frame = (b, m, x, y, w, h, color) => {
  b.box(x, y, w, h, m.wood[1], 1)
  b.box(x + 1, y + 1, w - 2, h - 2, color)
}

function plant(b, m, x, y, tall, flower) {
  b.line(
    [
      [x, y - 4],
      [x, y - tall]
    ],
    LEAF[0]
  )
  for (let i = 0; i < 4; i++) {
    const side = i % 2 ? 1 : -1
    b.oval(
      x + side * 2.6,
      y - 7 - (i * (tall - 7)) / 4,
      2.8,
      1.7,
      LEAF[1 + (i % 2)]
    )
  }
  if (flower) b.oval(x, y - tall, 2.4, 2.4, flower)
  else b.oval(x, y - tall, 1.8, 2.4, LEAF[2])
  b.box(x - 3, y - 5, 7, 2, '#e08a4c')
  b.box(x - 2, y - 3, 5, 3, '#b5602f')
}

function bubble(b, x, y, color) {
  b.box(x, y, 13, 8, color, 1)
  b.poly(
    [
      [x + 2, y + 8],
      [x + 6, y + 8],
      [x + 2, y + 11]
    ],
    color
  )
  for (const a of [3, 6, 9]) b.box(x + a, y + 3, 1, 2, '#ffffff')
}

export const jobs = {
  // The plan on the wall, the team, agents included, and the one who reviews
  lead(b, m) {
    frame(b, m, 5, 8, 42, 24, m.paper)
    for (const x of [18, 32]) b.box(x, 10, 1, 20, m.metal[2])
    for (const [x, y, color] of [
      [8, 11, RED],
      [8, 18, ORANGE],
      [22, 11, BLUE],
      [22, 18, PURPLE],
      [36, 11, GREEN],
      [36, 17, GREEN],
      [36, 23, GREEN]
    ])
      b.box(x, y, 8, 4, color, 0.8)
    person(b, 51, FLOOR, { to: [-9, -4] })
    robot(b, m, 69, FLOOR - 24, ['#5b21b6', PURPLE, '#a78bfa'], LIGHT, -1)
    robot(b, m, 88, FLOOR - 24, ['#0b5d46', '#12966b', MINT], LIGHT, -1)
    table(b, m, 64, 42, 12)
    for (const x of [69, 88]) {
      b.box(x, FLOOR - 19, 12, 7, m.metal, 1)
      b.box(x + 5, FLOOR - 16, 2, 1, m.screen)
    }
    b.box(113, FLOOR - 10, 23, 2, m.wood[1])
    b.box(123, FLOOR - 8, 3, 8, m.wood[0])
    owl(b, m, 114, FLOOR - 38)
    tick(b, m, 134, FLOOR - 36)
  },

  // From home: what gets in from the networks and the shops, and his packages
  fullstack(b, m) {
    crate(b, m, 5, FLOOR, 17, 13)
    crate(b, m, 24, FLOOR, 14, 11)
    crate(b, m, 11, FLOOR - 13, 14, 11)
    b.box(10, FLOOR - 9, 7, 5, RED)
    b.box(12, FLOOR - 8, 1, 3, '#ffffff')
    b.box(15, FLOOR - 21, 6, 5, RED)
    b.box(17, FLOOR - 20, 1, 3, '#ffffff')
    for (const [y, color] of [
      [6, GREEN],
      [18, PINK],
      [30, BLUE]
    ]) {
      b.line(
        [
          [86, 31],
          [98, 31],
          [98, y + 4],
          [108, y + 4]
        ],
        color
      )
      bubble(b, 108, y, color)
    }
    for (const [x, y, color] of [
      [126, 8, BLUE],
      [126, 20, GREEN],
      [126, 32, PURPLE]
    ]) {
      b.box(x, y + 2, 9, 7, color, 1)
      b.line(
        [
          [x + 2, y + 2],
          [x + 3, y],
          [x + 5, y],
          [x + 6, y + 2]
        ],
        m.metal[3]
      )
    }
    monitor(b, m, 42, FLOOR - 33, 21, 16, [
      [0, 0, 8],
      [2, 1, 10, BLUE],
      [2, 2, 6, ORANGE],
      [0, 3, 5]
    ])
    monitor(b, m, 66, FLOOR - 33, 21, 16, [
      [0, 0, 13, BLUE],
      [0, 1, 6],
      [8, 1, 5, PINK],
      [0, 2, 9],
      [0, 3, 12, ORANGE]
    ])
    table(b, m, 40, 50)
    b.box(46, FLOOR - 15, 12, 1, m.metal[3])
    b.box(83, FLOOR - 18, 4, 5, m.cloth, 1)
    // He sits with his back to us
    b.box(59, FLOOR - 24, 11, 14, DARK, 2)
    b.oval(64, FLOOR - 27, 4.2, 4.6, HAIR)
    b.box(57, FLOOR - 16, 15, 11, m.metal, 2)
    b.box(63, FLOOR - 5, 3, 4, m.metal[0])
    b.box(59, FLOOR - 1, 11, 1, m.metal[0])
  },

  // On his own: a picture of each client, and how it gets to them
  freelance(b, m) {
    frame(b, m, 6, 6, 22, 20, '#dff3e0')
    b.line(
      [
        [17, 24],
        [17, 17]
      ],
      LEAF[1],
      2
    )
    for (const x of [14, 19]) b.oval(x, 13, 3, 3.4, PINK)
    b.poly(
      [
        [11, 14],
        [23, 14],
        [17, 21]
      ],
      PINK
    )
    b.box(17, 13, 1, 5, YELLOW)
    frame(b, m, 32, 6, 22, 20, '#101a3a')
    b.poly(
      [
        [43, 9],
        [51, 13],
        [43, 17],
        [35, 13]
      ],
      '#a9bae2'
    )
    b.poly(
      [
        [35, 13],
        [43, 17],
        [43, 24],
        [35, 20]
      ],
      '#3c52a6'
    )
    b.poly(
      [
        [51, 13],
        [43, 17],
        [43, 24],
        [51, 20]
      ],
      '#28367c'
    )
    frame(b, m, 58, 6, 22, 20, '#e9dcff')
    b.box(63, 13, 12, 10, PURPLE, 1)
    b.line(
      [
        [66, 13],
        [67, 10],
        [71, 10],
        [72, 13]
      ],
      PURPLE
    )
    b.box(67, 16, 4, 4, '#ffffff', 1)
    table(b, m, 8, 48)
    monitor(b, m, 14, FLOOR - 27, 19, 11, [
      [0, 0, 9],
      [2, 1, 9, BLUE],
      [0, 2, 5, ORANGE]
    ])
    b.box(38, FLOOR - 14, 10, 1, m.paper)
    b.box(39, FLOOR - 15, 10, 1, m.metal[2])
    cylinder(b, m, 62, FLOOR, 15, 3, 0, 1)
    // The containers, one on the other, with the hook that brings the last one
    for (const [x, y, color] of [
      [86, 0, BLUE],
      [111, 0, GREEN],
      [98, 11, ORANGE]
    ]) {
      b.box(x, FLOOR - 11 - y, 23, 10, color)
      for (let i = 3; i < 22; i += 4)
        b.box(x + i, FLOOR - 9 - y, 1, 6, '#00000055')
    }
    b.line(
      [
        [121, 0],
        [121, 13]
      ],
      m.metal[2]
    )
    b.line(
      [
        [113, 18],
        [121, 13],
        [129, 18]
      ],
      m.metal[2]
    )
    b.box(110, 18, 23, 10, PURPLE)
    for (let i = 3; i < 22; i += 4) b.box(110 + i, 20, 1, 6, '#00000055')
  },

  // The counter of the family's nursery, and its shop on the screen
  vivero(b, m) {
    for (const [x, long] of [
      [18, 9],
      [74, 6],
      [124, 10]
    ]) {
      b.line(
        [
          [x, 0],
          [x, long]
        ],
        m.metal[1]
      )
      b.box(x - 5, long, 11, 5, ['#8a4524', '#b5602f', '#e08a4c'], 1)
      for (let i = -6; i <= 6; i += 2)
        b.line(
          [
            [x + i * 0.6, long],
            [x + i, long + 3],
            [x + i * 1.2, long + 7 + hash(x, i) * 7]
          ],
          LEAF[1 + (Math.abs(i / 2) % 2)]
        )
    }
    // Steps full of pots
    for (const [x, y, w] of [
      [4, 12, 38],
      [4, 25, 38]
    ]) {
      b.box(x, FLOOR - y, w, 2, m.wood[1])
      b.box(x + 1, FLOOR - y + 2, 2, y - 2, m.wood[0])
      b.box(x + w - 3, FLOOR - y + 2, 2, y - 2, m.wood[0])
    }
    for (const [x, y, tall, color] of [
      [10, 25, 13, PINK],
      [23, 25, 15],
      [35, 25, 12, YELLOW],
      [10, 12, 11],
      [23, 12, 11, RED],
      [35, 12, 11, PURPLE],
      [13, 0, 10, ORANGE],
      [31, 0, 10]
    ])
      plant(b, m, x, FLOOR - y, tall, color)
    person(b, 62, FLOOR - 3, {
      shirt: [LEAF[0], LEAF[1], LEAF[2]],
      to: [12, 3]
    })
    // The counter, with what the web sells
    b.box(50, FLOOR - 15, 50, 15, m.wood)
    b.box(48, FLOOR - 17, 54, 3, m.wood[2])
    for (const x of [62, 75, 88]) b.box(x, FLOOR - 13, 1, 12, m.wood[0])
    monitor(b, m, 78, FLOOR - 33, 19, 13, [])
    for (const [x, color] of [
      [81, PINK],
      [87, YELLOW],
      [92, GREEN]
    ]) {
      b.box(x, FLOOR - 30, 3, 4, color)
      b.box(x, FLOOR - 25, 3, 1, m.screen)
    }
    plant(b, m, 54, FLOOR - 17, 11, PINK)
    for (const [x, tall, color] of [
      [109, 24],
      [121, 30, PINK],
      [133, 20, YELLOW]
    ])
      plant(b, m, x, FLOOR, tall, color)
  },

  // Instruments to measure and to adjust, and what they watch over
  central(b, m) {
    // The pipe, with its valve
    b.box(0, 12, 40, 7, m.metal)
    b.box(33, 12, 7, FLOOR - 12, m.metal)
    for (const [x, y, w, h] of [
      [10, 10, 3, 11],
      [26, 10, 3, 11],
      [31, 36, 11, 3]
    ])
      b.box(x, y, w, h, m.metal[3])
    b.box(18, 4, 2, 9, m.metal[0])
    b.oval(18.5, 4, 7, 2.6, RED)
    b.oval(18.5, 4, 3.6, 1, m.dark)
    b.oval(36, 28, 5.6, 5.6, m.metal[0])
    b.oval(36, 28, 4.4, 4.4, m.paper)
    b.line(
      [
        [36, 28],
        [39, 25]
      ],
      RED
    )
    person(b, 14, FLOOR, {
      shirt: ['#1f4f9c', BLUE, '#7fb4ff'],
      hat: YELLOW,
      to: [13, -3]
    })
    // Through the glass, the dome
    b.box(50, 6, 42, 24, m.metal[0], 1)
    b.box(52, 8, 38, 20, m.pixel ? '#10206a' : m.stone[3])
    b.oval(71, 20, 9, 9, m.metal[2])
    b.box(62, 20, 19, 8, m.metal[2])
    b.box(71, 9, 1, 3, m.metal[3])
    for (const x of [65, 70, 75]) b.box(x, 22, 2, 3, LIGHT)
    b.box(50, 28, 42, 2, m.metal[0])
    // What it says
    b.box(48, FLOOR - 15, 52, 15, m.metal, 1)
    b.poly(
      [
        [48, FLOOR - 15],
        [54, FLOOR - 21],
        [94, FLOOR - 21],
        [100, FLOOR - 15]
      ],
      m.metal[2]
    )
    for (const [x, hand] of [
      [58, -3],
      [71, 2],
      [84, 0]
    ]) {
      b.oval(x, FLOOR - 9, 4.6, 4.6, m.dark)
      b.oval(x, FLOOR - 9, 3.6, 3.6, m.paper)
      b.line(
        [
          [x, FLOOR - 9],
          [x + hand, FLOOR - 12]
        ],
        RED
      )
    }
    for (let i = 0; i < 9; i++)
      b.box(57 + i * 4, FLOOR - 19, 2, 2, [MINT, LIGHT, RED, MINT][i % 4])
    // Careful there
    b.poly(
      [
        [118, 6],
        [132, 30],
        [104, 30]
      ],
      HAIR
    )
    b.poly(
      [
        [118, 9],
        [129, 28],
        [107, 28]
      ],
      YELLOW
    )
    for (const a of [-90, 30, 150]) {
      const at = (t, r) => [
        118 + Math.cos((t * Math.PI) / 180) * r,
        22 + Math.sin((t * Math.PI) / 180) * r
      ]
      b.poly([at(a - 30, 2), at(a - 28, 6), at(a + 28, 6), at(a + 30, 2)], HAIR)
    }
    b.oval(118, 22, 1, 1, HAIR)
    // Its tools
    b.box(108, FLOOR - 10, 22, 10, RED, 1)
    b.box(108, FLOOR - 6, 22, 1, '#8c1f2b')
    b.box(117, FLOOR - 7, 4, 3, LIGHT)
    b.line(
      [
        [114, FLOOR - 10],
        [115, FLOOR - 13],
        [122, FLOOR - 13],
        [123, FLOOR - 10]
      ],
      m.metal[0]
    )
  }
}

const rope = (b, m, x, color) =>
  b.line(
    [
      [x, ROOM.height - ROOM.wall],
      [x, 0]
    ],
    color
  )

// Next to a long text the room is higher: from its ceiling, at 0, up. The ones
// with `window` have one between both lamps, drawn in each style's own file
export const higher = {
  lead: Object.assign(
    (b, m) => {
      // The banner of the castle
      b.box(12, -46, 24, 2, m.wood[1])
      b.poly(
        [
          [14, -44],
          [34, -44],
          [34, -18],
          [24, -12],
          [14, -18]
        ],
        RED
      )
      b.box(14, -44, 20, 2, YELLOW)
      bubble(b, 18, -35, BLUE)
      b.box(108, -16, 29, 2, m.wood[1])
      for (const [x, h, color] of [
        [111, 10, BLUE],
        [115, 8, GREEN],
        [119, 11, PURPLE]
      ])
        b.box(x, -16 - h, 3, h, color)
      // A cup
      b.box(126, -25, 7, 5, YELLOW, 1)
      b.box(129, -20, 1, 2, YELLOW)
      b.box(127, -18, 5, 2, YELLOW)
    },
    { window: true }
  ),
  fullstack: Object.assign(
    (b, m) => {
      b.oval(24, -28, 10, 10, m.wood[1])
      b.oval(24, -28, 8.4, 8.4, m.paper)
      b.line(
        [
          [24, -34],
          [24, -28],
          [28, -26]
        ],
        HAIR
      )
      b.box(108, -16, 29, 2, m.wood[1])
      plant(b, m, 114, -16, 14, YELLOW)
      crate(b, m, 122, -16, 12, 9)
    },
    { window: true }
  ),
  freelance: (b, m) => rope(b, m, 121, m.metal[2]),
  vivero: (b, m) => {
    for (const x of [18, 74, 124]) rope(b, m, x, m.metal[1])
  },
  // What goes from one place to another, and how much of it
  central: (b, m) => {
    for (const [y, color] of [
      [-22, m.metal],
      [-44, ['#8c5a1c', '#c98a2c', '#f0b64a', '#ffd98a']]
    ]) {
      b.box(0, y, 138, 6, color)
      for (const x of [8, 62, 90, 130]) b.box(x, y - 1, 3, 8, m.metal[3])
    }
    b.box(18, -16, 3, 17, m.metal)
    b.box(112, -38, 5, 16, m.metal)
    b.box(108, -32, 13, 3, m.metal[3])
    for (const [x, y, hand] of [
      [36, -33, -3],
      [76, -33, 3]
    ]) {
      b.oval(x, y, 7, 7, m.metal[0])
      b.oval(x, y, 5.6, 5.6, m.paper)
      b.line(
        [
          [x, y],
          [x + hand, y - 3]
        ],
        RED
      )
    }
  }
}
