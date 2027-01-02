// What is drawn on the cards of the bento, in the places of src/data/bento.js.
// Each card is a window: the ship he steers, out at sea; the desk where his CV
// hangs; the Andes; the branch of the owl that reviews the code. In the pixel
// style their sky is the one behind the page. One drawing for both styles
// (brush.mjs), but for what only one of them has.
import { ART, SHEET } from '../../src/data/bento.js'
import {
  BLUE,
  GREEN,
  MINT,
  ORANGE,
  PURPLE,
  RED,
  YELLOW,
  flame,
  flat,
  flatStuff,
  owl,
  pixelStuff,
  pixels,
  robot
} from './brush.mjs'
import { Canvas, bayer, hash } from './canvas.mjs'
import { palettes } from './palettes.mjs'
import { LIGHT, LOOK } from './props.mjs'
import { castle, moon, pine, ridge, sky } from './scenes.mjs'

const W = SHEET.width

// A crest every `long` pixels, over the whole width: it repeats without a seam
function waves(b, colors, y, long, tall, shift) {
  const crest = x =>
    y + tall * (0.5 - 0.5 * Math.cos(((x + shift) / long) * Math.PI * 2))
  const top = Array.from({ length: W / 2 + 1 }, (_, i) => [i * 2, crest(i * 2)])
  b.poly([[0, 14], ...top, [W, 14]], colors[0])
  for (let x = long - shift; x <= W; x += long)
    b.box(x - 4, y + 3, 9, 1, colors[1])
}

export const draw = {
  // Tech Lead: someone at the helm, a crew of agents and the wind of a sail
  // with a conversation on it
  ship(b, m) {
    b.line(
      [
        [88, 50],
        [100, 41]
      ],
      m.wood[1],
      2
    )
    // The ropes
    for (const points of [
      [
        [52, 3],
        [99, 41]
      ],
      [
        [52, 3],
        [10, 42]
      ]
    ])
      b.line(points, m.metal[0])
    b.box(51, 1, 3, 50, m.wood)
    b.poly(
      [
        [54, 1],
        [66, 3],
        [62, 5],
        [66, 8],
        [54, 7]
      ],
      RED
    )
    // The sails, full of wind
    b.poly(
      [
        [33, 9],
        [71, 9],
        [76, 15],
        [77, 21],
        [73, 29],
        [34, 29],
        [38, 22],
        [37, 15]
      ],
      m.paper
    )
    for (const y of [8, 28]) b.box(32, y, 41, 2, m.wood[1])
    b.poly(
      [
        [80, 29],
        [95, 41],
        [79, 44],
        [82, 36]
      ],
      m.paper
    )
    // The conversation
    b.box(46, 12, 22, 11, BLUE, 2)
    b.poly(
      [
        [50, 22],
        [56, 22],
        [50, 27]
      ],
      BLUE
    )
    for (const x of [51, 56, 61]) b.box(x, 16, 3, 3, '#ffffff', 0.9)
    // The crew
    robot(b, m, 36, 32, ['#5b21b6', PURPLE, '#a78bfa'], LIGHT, 1)
    robot(b, m, 64, 32, ['#0b5d46', '#12966b', MINT], LIGHT, 1)
    // The one who steers, with the wheel in front
    b.poly(
      [
        [14, 31],
        [10, 42],
        [20, 42],
        [20, 31]
      ],
      RED
    )
    b.box(14, 31, 7, 11, ['#15151f', '#242433', '#37374a'], 1)
    b.box(20, 33, 5, 2, '#d99a73')
    b.oval(17, 26, 4, 4.4, '#e6ab84')
    b.box(13, 21, 9, 4, '#120d18', 1)
    b.box(13, 24, 3, 4, '#120d18')
    b.box(19, 26, 1, 2, '#120d18')
    b.box(26, 36, 2, 7, m.wood[0])
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2
      b.line(
        [
          [26.5, 34],
          [26.5 + Math.cos(a) * 5, 34 + Math.sin(a) * 5]
        ],
        i % 2 ? m.wood[1] : YELLOW
      )
    }
    b.oval(26.5, 34, 1.3, 1.3, YELLOW)
    // The hull, higher where he is
    b.poly(
      [
        [4, 42],
        [32, 42],
        [33, 50],
        [93, 48],
        [84, 64],
        [76, 71],
        [18, 71],
        [9, 62]
      ],
      m.wood[1]
    )
    b.poly(
      [
        [12, 64],
        [84, 64],
        [76, 71],
        [18, 71]
      ],
      m.wood[0]
    )
    b.box(3, 41, 30, 2, m.wood[2])
    b.line(
      [
        [33, 50],
        [93, 48]
      ],
      m.wood[2],
      2
    )
    b.line(
      [
        [9, 57],
        [88, 56]
      ],
      m.wood[0]
    )
    for (const x of [13, 21]) b.box(x, 47, 4, 5, LIGHT, 1)
    for (const x of [40, 52, 64, 76]) {
      b.oval(x, 59, 2.6, 2.6, m.wood[0])
      b.oval(x, 59, 1.5, 1.5, LIGHT)
    }
    // Its lantern
    b.line(
      [
        [4, 41],
        [4, 33]
      ],
      m.wood[0]
    )
    b.box(2, 28, 5, 6, LIGHT, 1)
    b.box(1, 27, 7, 1, m.wood[1])
  },

  // On its branch, lens in hand
  owl(b, m) {
    owl(b, m, 6, 2)
    b.line(
      [
        [32, 27],
        [26, 32]
      ],
      m.wood[2],
      3
    )
    b.oval(35, 20, 8, 8, YELLOW)
    b.oval(35, 20, 6, 6, '#d8f3ff')
    b.line(
      [
        [32, 20],
        [34, 22],
        [38, 17]
      ],
      '#0f8a4f',
      2
    )
  },

  // The three World Cups
  stars(b) {
    for (const x of [7, 22, 37])
      for (const [size, color] of [
        [6, YELLOW],
        [3, '#ffe08a']
      ])
        b.poly(
          Array.from({ length: 10 }, (_, i) => {
            const a = (i / 5 - 0.5) * Math.PI
            const r = i % 2 ? size * 0.48 : size
            return [x + Math.cos(a) * r, 7 + Math.sin(a) * r]
          }),
          color
        )
  },

  sun(b) {
    b.oval(9.5, 9.5, 9, 9, '#ffe08a')
    b.oval(9.5, 9.5, 7, 7, YELLOW)
    b.oval(7.5, 7.5, 3, 3, '#fff3c4')
  },

  moon(b) {
    b.oval(9.5, 9.5, 8.5, 8.5, '#f3ecd2')
    for (const [x, y, r] of [
      [6, 7, 2],
      [13, 11, 2.4],
      [8, 14, 1.3]
    ])
      b.oval(x, y, r, r, '#d3c9ab')
  },

  far(b, m) {
    waves(b, [m.sea[0], m.sea[1]], 1, 40, 6, 0)
  },
  near(b, m) {
    waves(b, [m.sea[1], m.sea[2]], 3, 40, 5, 14)
  },

  // Where it sails: an island with a castle on the horizon, and the light of the
  // moon over the water. The waves go apart, in front
  voyage(b, m) {
    const [horizon, light] = [92, 226]
    if (m.pixel) {
      const { p, palette } = m
      sky(p, palette, horizon + 6, {
        calm: 70,
        glow: light / W,
        clear: (x, y) => x < 206 && y < 68
      })
      if (palette.stars) moon(p, palette, light, 50, 15)
      else {
        moon(p, palette, light, 54, 14)
        moon(p, palette, light - 24, 40, 6)
      }
      castle(
        p,
        palette,
        palette.stars ? palette.mid : palette.tree,
        light + 4,
        horizon - 1,
        0.36
      )
    } else {
      b.oval(light, 52, 34, 34, m.air[0])
      b.oval(light, 52, 24, 24, m.air[1])
      b.oval(light, 52, 15, 15, m.disc)
      cloud(b, m, 84, 58, 1)
      cloud(b, m, 176, 32, 0.7)
      cloud(b, m, 272, 70, 0.9)
      lighthouse(b, m, light + 8, horizon - 3)
    }
    b.poly(
      [
        [light - 30, horizon + 1],
        [light - 18, horizon - 4],
        [light, horizon - 5],
        [light + 22, horizon - 3],
        [light + 34, horizon + 1]
      ],
      m.isle
    )
    b.box(0, horizon, W, 40, m.sea[0])
    b.box(0, horizon, W, 1, m.sea[1])
    // Its light comes down in pieces, wider as it gets near
    for (let i = 0; i < 9; i++) {
      const wide = 7 + i * 2.6 + hash(i, 4) * 8
      b.box(
        Math.round(light - wide / 2 + (hash(i, 6) - 0.5) * 8),
        horizon + 3 + i * 3,
        Math.round(wide),
        1,
        m.glint
      )
    }
    for (let i = 0; i < 26; i++)
      b.box(
        Math.round(hash(i, 1) * W),
        Math.round(horizon + 3 + hash(i, 2) * 26),
        Math.round(4 + hash(i, 3) * 8),
        1,
        m.sea[1]
      )
  },

  // Where he works: what is at the ends only shows when there is room
  desk(b, m) {
    const [table, tall] = [116, 136]
    if (m.pixel) {
      const { p, palette } = m
      for (let y = 0; y < table; y++)
        for (let x = 0; x < W; x++) {
          const joint = x % 10 === (y % 10 < 5 ? 0 : 5) || y % 5 === 0
          // The candle lights the wall around it
          const near = 1 - Math.hypot((x - 208) / 62, (y - 86) / 62)
          const lit = near * 1.5 > bayer(x, y) ? 1 : 0
          p.set(x, y, m.room[(joint ? 0 : 1) + lit])
        }
      windowTo(p, palette, m, 50, 26, 34, 54)
    } else {
      b.box(0, 0, W, tall, m.room)
      b.poly(
        [
          [217, 72],
          [144, 116],
          [240, 116]
        ],
        m.lit
      )
      b.box(46, 22, 42, 42, m.frame, 21)
      b.box(46, 43, 42, 41, m.frame)
      b.box(50, 26, 34, 34, m.view, 17)
      b.box(50, 43, 34, 37, m.view)
      b.oval(71, 44, 7, 7, m.disc)
      b.poly(
        [
          [50, 72],
          [60, 62],
          [68, 68],
          [78, 58],
          [84, 64],
          [84, 80],
          [50, 80]
        ],
        m.peaks[0]
      )
      b.box(66, 26, 2, 54, m.frame)
      b.box(50, 50, 34, 2, m.frame)
      b.box(43, 82, 48, 4, m.frame, 1)
    }
    // A shelf with what he has read
    b.box(218, 56, 62, 4, m.wood[1])
    b.box(218, 59, 62, 1, m.wood[0])
    for (const [x, w, h, color] of [
      [222, 6, 22, BLUE],
      [229, 5, 18, RED],
      [235, 7, 24, GREEN],
      [243, 5, 20, YELLOW],
      [249, 6, 23, PURPLE]
    ]) {
      b.box(x, 56 - h, w, h, color)
      b.box(x, 56 - h + 4, w, 2, '#ffffff')
    }
    b.box(262, 48, 10, 8, m.cloth, 1)
    for (const [x, y] of [
      [262, 42],
      [267, 38],
      [272, 43]
    ])
      b.oval(x, y, 4, 5, MINT)
    // The table
    b.box(0, table, W, tall - table, m.wood[1])
    b.box(0, table, W, 3, m.wood[2])
    for (const [x, y, w] of [
      [20, 123, 40],
      [78, 129, 30],
      [206, 125, 46],
      [262, 131, 26]
    ])
      b.box(x, y, w, 1, m.wood[0])
    if (m.pixel) quill(b, m)
    else lamp(b, m)
    // Tidy papers
    b.box(240, 112, 30, 4, m.paper)
    b.box(242, 108, 28, 4, m.metal[2])
  },

  // His CV. Its two letters and what the button says are text, over the gaps
  cv(b, m) {
    if (m.pixel) {
      b.box(6, 6, 80, 104, m.sheet)
      // Old at the edges
      for (let y = 8; y < 108; y++)
        for (const [x, s] of [
          [6, 1],
          [85, -1]
        ])
          for (let i = 0; i < 5; i++)
            if (hash(x + i, y) > 0.35 + i * 0.16)
              b.box(x + i * s, y, 1, 1, m.sheet[0])
      for (const y of [2, 107]) {
        b.box(4, y, 84, 7, m.sheet, 2)
        b.box(4, y + 6, 84, 1, m.sheet[0])
        for (const x of [0, 87]) b.box(x, y, 5, 7, m.wood, 1)
      }
      b.box(6, 9, 80, 2, m.sheet[0])
    } else {
      b.box(4, 30, 88, 86, m.shade, 3)
      b.poly(
        [
          [2, 0],
          [74, 0],
          [90, 16],
          [90, 113],
          [2, 113]
        ],
        '#ffffff'
      )
      b.poly(
        [
          [74, 0],
          [90, 16],
          [74, 16]
        ],
        '#c9e4f0'
      )
    }
    // What he has done, in lines
    for (const [y, w, color] of [
      [54, 46, GREEN],
      [63, 54, PURPLE],
      [72, 38, ORANGE]
    ]) {
      b.box(15, y, 4, 4, color, 1)
      b.box(23, y + 1, w, 2, m.ink, 0.8)
    }
    // The button
    if (m.pixel) {
      for (const [x, s] of [
        [8, 1],
        [84, -1]
      ])
        b.poly(
          [
            [x, 90],
            [x + 10 * s, 90],
            [x + 10 * s, 105],
            [x, 105],
            [x + 4 * s, 97]
          ],
          '#5f1d2c'
        )
      b.box(14, 86, 64, 16, '#8c2f42')
      b.box(14, 86, 64, 1, '#b8484a')
    } else b.box(12, 86, 68, 18, '#06283d', 9)
  },

  // Behind the sun and the moon of Argentina
  heaven(b, m) {
    if (m.pixel)
      sky(m.p, { ...m.palette, stars: 0 }, 76, { calm: 34, glow: 0.8 })
    else {
      cloud(b, m, 168, 30, 0.8)
      cloud(b, m, 244, 16, 0.6)
      cloud(b, m, 92, 22, 0.6)
    }
  },

  // His last name, with its flag where he lives: low on the left, under the
  // words, and high on the right
  andes(b, m) {
    b.poly(
      [
        [0, 52],
        [0, 42],
        [60, 38],
        [110, 41],
        [160, 39],
        [184, 34],
        [206, 24],
        [218, 28],
        [244, 5],
        [261, 20],
        [274, 12],
        [300, 30],
        [300, 52]
      ],
      m.peaks[0]
    )
    // The side away from the light
    for (const [x, y, w, h] of [
      [244, 5, 20, 34],
      [206, 24, 14, 16],
      [274, 12, 18, 26]
    ])
      b.poly(
        [
          [x, y],
          [x + w, y + h],
          [x + w * 0.25, y + h],
          [x - w * 0.1, y + h * 0.55]
        ],
        m.peaks[2]
      )
    for (const [x, y, k] of [
      [244, 5, 1.2],
      [206, 24, 0.6],
      [274, 12, 0.9]
    ])
      b.poly(
        [
          [x, y],
          [x + 8 * k, y + 8 * k],
          [x + 4 * k, y + 7 * k],
          [x + 1 * k, y + 11 * k],
          [x - 3 * k, y + 6 * k],
          [x - 9 * k, y + 7 * k]
        ],
        m.snow
      )
    b.poly(
      [
        [0, 52],
        [0, 48],
        [90, 47],
        [150, 42],
        [200, 40],
        [262, 42],
        [300, 37],
        [300, 52]
      ],
      m.peaks[1]
    )
    // Someone lives there
    b.box(216, 35, 11, 8, m.paper)
    b.poly(
      [
        [213, 35],
        [221.5, 29],
        [230, 35]
      ],
      RED
    )
    b.box(220, 38, 3, 5, m.wood[0])
    b.box(224, 37, 2, 2, LIGHT)
    // Its flag, in the wind: each piece one pixel lower
    b.box(176, 15, 2, 28, m.metal[2])
    for (const [x, y] of [
      [178, 15],
      [185, 16],
      [192, 15]
    ]) {
      b.box(x, y, 7, 13, '#6cc5f0')
      b.box(x, y + 4, 7, 5, '#ffffff')
    }
    b.oval(188, 22, 1.6, 1.6, YELLOW)
  },

  // Where the one of the phrase would live, with something for each of its verbs:
  // an anvil, books, a fire with dinner, a hammock and a sword. Only in pixels
  isle(b, m) {
    const { p, palette } = m
    const [sea, sand] = [56, 62]
    sky(p, palette, sea + 8, { calm: 44, glow: 0.5, clear: (_, y) => y < 32 })
    b.box(0, sea, W, 84 - sea, m.sea[0])
    b.box(0, sea, W, 1, m.sea[1])
    for (let i = 0; i < 34; i++)
      b.box(
        Math.round(hash(i, 1) * W),
        Math.round(sea + 3 + hash(i, 2) * 24),
        Math.round(4 + hash(i, 3) * 9),
        1,
        m.sea[i % 5 ? 1 : 2]
      )
    // The sand, with its foam around
    for (const [grow, color] of [
      [4, m.sea[2]],
      [2, m.sand[0]],
      [0, m.sand]
    ])
      b.oval(150, sand + 8 + grow / 2, 92 + grow * 2, 11 + grow / 2, color)
    for (let i = 0; i < 40; i++)
      b.box(70 + hash(i, 7) * 160, sand + 1 + hash(i, 8) * 12, 2, 1, m.sand[0])
    const palm = (x, y, lean, tall) => {
      const top = [x + lean, y - tall]
      for (let i = 0; i <= tall; i++) {
        const at = i / tall
        b.box(
          Math.round(x + lean * at ** 1.6),
          y - i,
          3,
          1,
          m.wood[i % 3 ? 1 : 0]
        )
      }
      for (const [u, v, drop] of [
        [-15, -2, 8],
        [-10, -7, 2],
        [1, -9, 0],
        [12, -6, 3],
        [16, 0, 9]
      ]) {
        const [a, c] = [top[0] + 1, top[1]]
        for (const k of [0, 1])
          b.line(
            [
              [a, c + k],
              [a + u * 0.55, c + v + k],
              [a + u, c + v + drop + k]
            ],
            m.leaf[u > 0 === !k ? 1 : 0],
            2
          )
      }
      for (const a of [-1, 3])
        b.oval(top[0] + a, top[1] + 2, 1.4, 1.4, m.wood[0])
    }
    palm(78, 66, -4, 34)
    palm(112, 64, 6, 30)
    // To rest
    b.line(
      [
        [77, 49],
        [84, 56],
        [96, 58],
        [108, 55],
        [114, 47]
      ],
      m.paper
    )
    b.poly(
      [
        [82, 54],
        [96, 57],
        [110, 53],
        [106, 60],
        [96, 63],
        [87, 61]
      ],
      RED
    )
    b.line(
      [
        [85, 57],
        [96, 60],
        [107, 56]
      ],
      YELLOW
    )
    // His house
    b.box(134, 44, 32, 22, ['#c98a92', '#e8b4b4', '#f6d3cc', '#fff0e6'])
    b.poly(
      [
        [129, 46],
        [138, 32],
        [162, 32],
        [171, 46]
      ],
      RED
    )
    b.box(138, 31, 25, 2, '#ff7a6b')
    for (const y of [37, 42]) b.box(134, y, 32, 1, '#a82f2c')
    b.box(145, 52, 10, 14, m.wood)
    b.box(152, 59, 1, 2, YELLOW)
    for (const x of [137, 158]) {
      b.box(x, 51, 6, 6, m.wood[0])
      b.box(x + 1, 52, 4, 4, LIGHT)
    }
    b.glow(150, 54, 24, 15, LIGHT, 0.22)
    // To learn
    for (const [x, y, w, color] of [
      [120, 66, 12, BLUE],
      [121, 63, 11, GREEN],
      [119, 60, 11, PURPLE]
    ]) {
      b.box(x, y, w, 3, color)
      b.box(x + w - 3, y + 1, 3, 1, m.paper)
    }
    // To work
    b.box(178, 66, 12, 5, m.wood, 1)
    b.box(176, 59, 16, 4, m.metal, 1)
    b.box(173, 59, 4, 2, m.metal[2])
    b.box(181, 62, 6, 5, m.metal[0])
    b.line(
      [
        [183, 57],
        [192, 52]
      ],
      m.wood[2],
      2
    )
    b.box(179, 54, 5, 5, m.metal)
    // To eat
    for (const x of [198, 214])
      b.line(
        [
          [x, 68],
          [x, 57]
        ],
        m.wood[1]
      )
    b.line(
      [
        [197, 58],
        [215, 58]
      ],
      m.wood[2]
    )
    b.oval(206, 58, 4.5, 3.4, '#b5562c')
    b.oval(205, 57, 2.6, 1.6, '#e08a4c')
    b.box(211, 57, 3, 2, m.paper)
    flame(b, 206, 70, 6, 0)
    b.box(200, 69, 13, 2, m.wood[0])
    // To play
    b.box(226, 50, 2, 17, m.metal[3])
    b.box(228, 50, 1, 17, m.metal[1])
    b.box(223, 50, 9, 2, YELLOW)
    b.box(226, 45, 3, 5, RED)
    b.box(226, 43, 3, 2, YELLOW)
    // Its slowest neighbor comes out of the sea
    b.oval(252, 70, 7, 5, m.leaf)
    b.box(244, 71, 16, 2, m.sand[1])
    b.oval(261, 69, 2.6, 2.2, m.leaf[1])
    b.box(262, 68, 1, 1, '#120d18')
    b.box(238, 74, 32, 3, m.sea[0])
    b.box(242, 73, 24, 1, m.sea[2])
  },

  // The branch of the owl, at the edge of a wood
  perch(b, m) {
    if (m.pixel) {
      const { p, palette } = m
      sky(p, palette, 84, { calm: 34, glow: 0.3, clear: (_, y) => y < 38 })
      ridge(p, 76, 30, 26, 9, palette.far, palette.rim)
      for (let i = 0; i < 22; i++)
        pine(
          p,
          Math.round(i * 9 + hash(i, 5) * 5),
          79,
          Math.round(14 + hash(i, 6) * 12),
          palette.stars ? palette.mid : '#a5735f'
        )
    } else {
      cloud(b, m, 96, 40, 0.8)
      cloud(b, m, 30, 26, 0.6)
      for (let i = 0; i < 16; i++) {
        const [x, tall] = [i * 12 + hash(i, 5) * 6, 18 + hash(i, 6) * 14]
        b.poly(
          [
            [x - tall * 0.34, 76],
            [x, 76 - tall],
            [x + tall * 0.34, 76]
          ],
          m.peaks[0]
        )
      }
    }
    b.poly(
      [
        [180, 58],
        [150, 62],
        [118, 62],
        [104, 66],
        [120, 67],
        [150, 68],
        [180, 69]
      ],
      m.wood[1]
    )
    b.line(
      [
        [180, 68],
        [150, 67],
        [120, 66]
      ],
      m.wood[0]
    )
    for (const [x, y] of [
      [108, 62],
      [116, 69],
      [171, 56]
    ]) {
      b.oval(x, y, 4, 2.4, m.leaf[0])
      b.oval(x + 3, y - 2, 3, 2, m.leaf[1])
    }
  }
}

// What he signs with, and his light
function quill(b, m) {
  // Ink, and the feather to sign
  b.line(
    [
      [92, 108],
      [84, 90],
      [80, 76]
    ],
    m.metal[2],
    1
  )
  b.poly(
    [
      [90, 102],
      [78, 92],
      [76, 74],
      [84, 82],
      [90, 94]
    ],
    m.paper
  )
  b.box(87, 107, 11, 11, ['#15151f', '#242433', '#37374a'], 2)
  b.box(89, 104, 7, 3, m.metal[1])
  // The candle
  b.box(201, 114, 14, 3, m.metal[1], 1)
  b.box(204, 98, 8, 17, m.paper)
  b.box(207, 95, 1, 3, m.dark)
  b.glow(207, 88, 20, 20, ORANGE, 0.5)
  b.oval(207, 90, 3, 5, ORANGE)
  b.oval(207, 92, 1.5, 3, LIGHT)
}

// The same, today: a lamp, and a cup with pencils
function lamp(b, m) {
  for (const [x, top, color] of [
    [89, 92, ORANGE],
    [93, 88, BLUE],
    [97, 94, GREEN]
  ])
    b.line(
      [
        [x + (x - 93) * 0.6, top],
        [x, 106]
      ],
      color,
      2
    )
  b.box(86, 101, 14, 16, m.paper, 2)
  b.box(86, 107, 14, 3, m.metal[1])
  b.box(214, 113, 20, 4, m.line, 2)
  b.line(
    [
      [224, 113],
      [230, 94],
      [220, 76]
    ],
    m.line,
    2
  )
  b.oval(214, 84, 4, 4, LIGHT)
  b.poly(
    [
      [217, 70],
      [224, 77],
      [219, 90],
      [204, 78]
    ],
    RED
  )
}

// Through an arch: the sky of the page
function windowTo(p, palette, m, x, y, w, h) {
  const own = new Canvas(w, h)
  sky(own, palette, h + 4, { glow: 0.7 })
  moon(own, palette, 23, 17, palette.stars ? 8 : 7)
  ridge(own, h + 2, 22, 12, 5, palette.far, palette.rim)
  const arch = (a, b, grow) => {
    const r = w / 2 + grow
    const [u, v] = [a + 0.5 - w / 2, b + 0.5 - w / 2]
    return Math.abs(u) < r && b < h + grow && (v > 0 || Math.hypot(u, v) < r)
  }
  for (let b = -4; b < h + 4; b++)
    for (let a = -4; a < w + 4; a++) {
      if (!arch(a, b, 4)) continue
      const bar = a === w / 2 || a === w / 2 - 1 || b === 24 || b === 25
      if (arch(a, b, 0) && !bar) {
        const at = (b * w + a) * 4
        own.data.copy(p.data, ((y + b) * p.width + x + a) * 4, at, at + 4)
      } else p.shade(x + a, y + b, m.stone, 0.7 - (a / w) * 0.4, 1.4)
    }
  p.rect(x - 7, y + h + 1, w + 14, 4, m.stone[2])
  p.rect(x - 7, y + h + 4, w + 14, 1, m.stone[0])
}

/* Only in the classic style */

export function cloud(b, m, x, y, k) {
  b.oval(x, y, 15 * k, 4 * k, m.cloud)
  b.oval(x - 5 * k, y - 3 * k, 6 * k, 5 * k, m.cloud)
  b.oval(x + 4 * k, y - 4 * k, 7 * k, 7 * k, m.cloud)
}

// It tells the ships where to go
export function lighthouse(b, m, x, y) {
  b.poly(
    [
      [x, y - 33],
      [x - 74, y - 48],
      [x - 74, y - 28]
    ],
    m.beam
  )
  b.poly(
    [
      [x - 4, y - 28],
      [x + 4, y - 28],
      [x + 6, y],
      [x - 6, y]
    ],
    '#ffffff'
  )
  for (const [top, half] of [
    [22, 4.5],
    [11, 5.3]
  ])
    b.box(x - half, y - top, half * 2, 5, RED)
  b.box(x - 6, y - 29, 12, 2, m.isle)
  b.box(x - 3, y - 36, 6, 7, LIGHT)
  b.poly(
    [
      [x - 5, y - 36],
      [x, y - 41],
      [x + 5, y - 36]
    ],
    RED
  )
}

// The sheet of the CV is the same paper in the three
const SHEET_PAPER = ['#cdb684', '#e8d8ac', '#f5ebcd', '#fdf7e3']
export const pixelColors = {
  night: {
    sand: ['#6b5a86', '#a08fa6', '#cdbfb8'],
    sea: ['#16308c', '#2f57c4', '#a6d1e6'],
    peaks: ['#31479c', '#1f2f78', '#273b8a'],
    snow: '#e2ebfa',
    glint: '#f0e6c4',
    isle: '#0e1646',
    leaf: ['#1b5e46', '#2f9a5a']
  },
  dawn: {
    sand: ['#c98f5c', '#e8bd80', '#fbe3ae'],
    sea: ['#6fa99b', '#8fc4b0', '#f7f3e4'],
    peaks: ['#c08a64', '#a06a50', '#ad7957'],
    snow: '#fff8e6',
    glint: '#ffe0a8',
    isle: '#7a4c4a',
    leaf: ['#1f6b43', '#2f9a5a']
  },
  blood: {
    sand: ['#7a3a3c', '#a8605a', '#d99a80'],
    sea: ['#641b2c', '#8c2a35', '#ff9460'],
    peaks: ['#762438', '#51182b', '#641d31'],
    snow: '#f3d3c4',
    glint: '#ff9460',
    isle: '#1d0a15',
    leaf: ['#24563c', '#3c8a55']
  }
}
export const flatColors = {
  light: {
    sea: ['#8fc0d8', '#6fa9c6', '#c9e4f0'],
    peaks: ['#7fb0c8', '#4f86a3', '#6a9db8'],
    snow: '#ffffff',
    air: ['#bddeed', '#d2e9f2'],
    disc: '#ffe08a',
    glint: '#fff3c4',
    isle: '#3f7592',
    cloud: '#e4f3f8',
    room: '#dcebf3',
    lit: '#fdf3d4',
    beam: '#fbf0c8',
    view: '#f1fcfd',
    frame: '#7db3cd',
    shade: '#8fb9cd',
    leaf: ['#23744a', '#3f9d68']
  },
  dark: {
    sea: ['#1f4a63', '#2f6582', '#a6d1e6'],
    peaks: ['#3d5d73', '#1f3a4f', '#2f4d63'],
    snow: '#e6f1f7',
    air: ['#0e3349', '#174058'],
    disc: '#f3ecd2',
    glint: '#e9dfb8',
    isle: '#0b2233',
    cloud: '#1b435a',
    room: '#18212d',
    lit: '#39413d',
    beam: '#4c5f5c',
    view: '#0b2233',
    frame: '#3d5d73',
    shade: '#0b2030',
    leaf: ['#2f8a62', '#48b382']
  }
}

// What fills its card, or is part of a place: no outline around it
const OPEN = [
  'voyage',
  'desk',
  'heaven',
  'andes',
  'perch',
  'isle',
  'far',
  'near',
  'sun',
  'moon'
]

export function bento(name) {
  const c = LOOK[name]
  const all = new Canvas(SHEET.width, SHEET.height)
  for (const [id, { x: left, y: top, w, h }] of Object.entries(ART)) {
    const p = new Canvas(w, h)
    draw[id](pixels(p), {
      ...pixelStuff(c),
      ...pixelColors[name],
      pixel: true,
      p,
      palette: palettes[name],
      room: c.room,
      sheet: SHEET_PAPER,
      ink: '#8d7a52'
    })
    const solid = (x, y) =>
      x >= 0 && y >= 0 && x < w && y < h && p.data[(y * w + x) * 4 + 3] > 0
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const at = ((top + y) * SHEET.width + left + x) * 4
        const from = (y * w + x) * 4
        if (solid(x, y)) p.data.copy(all.data, at, from, from + 4)
        else if (
          !OPEN.includes(id) &&
          (solid(x + 1, y) ||
            solid(x - 1, y) ||
            solid(x, y + 1) ||
            solid(x, y - 1))
        )
          all.set(left + x, top + y, c.line)
      }
  }
  return all
}

export function bentoClassic(theme) {
  const own = Object.entries(ART).filter(([, { only }]) => !only)
  const parts = own.map(([id, { x, y, w, h }]) => {
    const b = flat()
    draw[id](b, { ...flatStuff[theme], ...flatColors[theme], ink: '#a9bccb' })
    return `<svg x="${x}" y="${y}" width="${w}" height="${h}">${b.body()}</svg>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SHEET.width} ${SHEET.height}">${parts.join('')}</svg>\n`
}
