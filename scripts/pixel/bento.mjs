// What is drawn on the cards of the bento, in the places of src/data/bento.js:
// the ship he steers, the scroll of the CV, the owl that reviews the code, and
// the sky of Argentina. One drawing for both styles (brush.mjs).
import { ART, SHEET } from '../../src/data/bento.js'
import {
  BLUE,
  GREEN,
  MINT,
  ORANGE,
  PURPLE,
  RED,
  YELLOW,
  flat,
  flatStuff,
  owl,
  pixelStuff,
  pixels,
  robot
} from './brush.mjs'
import { Canvas } from './canvas.mjs'
import { LIGHT, LOOK } from './props.mjs'

// A crest every `long` pixels, over the whole width: it repeats without a seam
function waves(b, colors, y, long, tall, shift) {
  const crest = x =>
    y + tall * (0.5 - 0.5 * Math.cos(((x + shift) / long) * Math.PI * 2))
  const top = Array.from({ length: SHEET.width / 2 + 1 }, (_, i) => [
    i * 2,
    crest(i * 2)
  ])
  b.poly([[0, 14], ...top, [SHEET.width, 14]], colors[0])
  for (let x = long - shift; x <= SHEET.width; x += long)
    b.box(x - 4, y + 3, 9, 1, colors[1])
}

const draw = {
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

  scroll(b, m) {
    b.poly(
      [
        [7, 6],
        [39, 6],
        [38, 26],
        [39, 46],
        [7, 46],
        [8, 26]
      ],
      m.paper
    )
    for (const y of [2, 43]) {
      b.box(3, y, 40, 6, ['#b9ab86', '#dccfa8', '#f3e9cb'], 2)
      for (const x of [1, 42]) b.box(x, y + 1, 3, 4, m.wood, 1)
    }
    // Who, and what: a profile
    b.oval(15, 16, 4.5, 4.5, BLUE)
    b.oval(15, 14.5, 1.6, 1.8, '#ffffff')
    b.box(12, 17, 7, 2, '#ffffff', 1)
    b.box(23, 12, 12, 2, '#242433')
    b.box(23, 16, 9, 1, '#8b93a8')
    for (const [y, w, color] of [
      [24, 16, GREEN],
      [28, 20, PURPLE],
      [32, 12, ORANGE]
    ]) {
      b.box(11, y, 2, 2, color)
      b.box(15, y, w, 1, '#8b93a8')
    }
    // Sealed
    b.poly(
      [
        [30, 37],
        [28, 44],
        [31, 42],
        [34, 44],
        [34, 37]
      ],
      '#8c2f42'
    )
    b.oval(31.5, 36, 4, 4, RED)
    b.oval(31.5, 36, 1.8, 1.8, '#ff9a8f')
  },

  // It looks out from the bottom edge of its card, lens in hand
  owl(b, m) {
    b.poly(
      [
        [3, 44],
        [7, 28],
        [13, 24],
        [15, 44]
      ],
      m.wood[0]
    )
    owl(b, m, 6, 3)
    b.oval(16, 40, 11, 9, m.wood)
    b.oval(16, 40, 6, 9, '#e8c48e')
    b.line(
      [
        [32, 28],
        [25, 38]
      ],
      m.wood[2],
      3
    )
    b.oval(35, 21, 8, 8, YELLOW)
    b.oval(35, 21, 6, 6, '#d8f3ff')
    b.line(
      [
        [32, 21],
        [34, 23],
        [38, 18]
      ],
      '#0f8a4f',
      2
    )
  },

  // In the wind: its right half goes one pixel lower
  flag(b) {
    for (const [x, y] of [
      [2, 1],
      [12, 2]
    ]) {
      b.box(x, y, 10, 14, '#6cc5f0')
      b.box(x, y + 5, 10, 4, '#ffffff')
    }
    b.oval(11.5, 8.5, 2, 2, YELLOW)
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

  // His last name: low on the left, under the words, and high on the right
  andes(b, m) {
    b.poly(
      [
        [0, 42],
        [0, 36],
        [40, 33],
        [100, 34],
        [112, 29],
        [130, 17],
        [142, 24],
        [167, 3],
        [186, 19],
        [200, 12],
        [200, 42]
      ],
      m.peaks[0]
    )
    for (const [x, y, k] of [
      [130, 17, 0.8],
      [167, 3, 1.15]
    ])
      b.poly(
        [
          [x, y],
          [x + 7 * k, y + 6 * k],
          [x + 3 * k, y + 5 * k],
          [x + 1 * k, y + 9 * k],
          [x - 3 * k, y + 5 * k],
          [x - 8 * k, y + 7 * k]
        ],
        m.snow
      )
    b.poly(
      [
        [0, 42],
        [0, 40],
        [52, 39],
        [98, 32],
        [146, 37],
        [200, 29],
        [200, 42]
      ],
      m.peaks[1]
    )
    // Someone lives there
    b.box(140, 31, 9, 7, m.paper)
    b.poly(
      [
        [137, 31],
        [144.5, 26],
        [152, 31]
      ],
      RED
    )
    b.box(143, 33, 3, 3, LIGHT)
  }
}

const pixelColors = {
  night: {
    sea: ['#16308c', '#2f57c4', '#a6d1e6'],
    peaks: ['#31479c', '#1f2f78'],
    snow: '#e2ebfa'
  },
  dawn: {
    sea: ['#6fa99b', '#8fc4b0', '#f7f3e4'],
    peaks: ['#c08a64', '#a06a50'],
    snow: '#fff8e6'
  },
  blood: {
    sea: ['#641b2c', '#8c2a35', '#ff9460'],
    peaks: ['#762438', '#51182b'],
    snow: '#f3d3c4'
  }
}
const flatColors = {
  light: {
    sea: ['#7db3cd', '#4f86a3', '#c9e4f0'],
    peaks: ['#6f9fb8', '#4f86a3'],
    snow: '#ffffff'
  },
  dark: {
    sea: ['#2f5a73', '#3f7592', '#a6d1e6'],
    peaks: ['#3d5d73', '#2b4358'],
    snow: '#e6f1f7'
  }
}

// The land and the sea are part of the card: no outline around them
const OPEN = ['far', 'near', 'andes', 'sun', 'moon']

export function bento(name) {
  const c = LOOK[name]
  const all = new Canvas(SHEET.width, SHEET.height)
  for (const [id, { x: left, y: top, w, h }] of Object.entries(ART)) {
    const p = new Canvas(w, h)
    draw[id](pixels(p), { ...pixelStuff(c), ...pixelColors[name] })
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
  const parts = Object.entries(ART).map(([id, { x, y, w, h }]) => {
    const b = flat()
    draw[id](b, { ...flatStuff[theme], ...flatColors[theme] })
    return `<svg x="${x}" y="${y}" width="${w}" height="${h}">${b.body()}</svg>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SHEET.width} ${SHEET.height}">${parts.join('')}</svg>\n`
}
