// The same world of way.mjs for the classic style, as a flat drawing: an SVG for
// each theme, written by `npm run pixel`. Same places, same dates, same floors.
import { WORLD, at, meanwhile, places } from '../../src/data/way.js'
import { hash } from './canvas.mjs'
import {
  LOOK,
  board,
  box,
  database,
  desk,
  diploma,
  garden,
  n,
  oval,
  pen,
  rack,
  screen,
  shelf
} from './flat.mjs'

const { width: W, height: H, road: ROAD } = WORLD
const [, plantAt, towerAt] = places.map(({ from }) => from && at(from))
const [nursery, degree] = meanwhile.map(({ from, to }) => [at(from), at(to)])

/** The whole world, for one theme. */
export function wayClassic(name) {
  const c = LOOK[name]
  const own = pen(W, H)
  const { fill, stroke } = own

  /* Over the road */
  const y = ROAD
  fill(
    c.hills[0],
    `M10 ${y}Q40 ${y - 20} 84 ${y - 17}T170 ${y - 24}T262 ${y - 18}T344 ${y - 22}T392 ${y}z`
  )
  fill(
    c.hills[1],
    `M4 ${y}Q30 ${y - 10} 70 ${y - 8}T140 ${y}zM${towerAt + 14} ${y}q30 -14 68 0z`
  )
  const [lakeFrom, lakeTo] = [plantAt + 40, towerAt + 12]
  fill(c.lake[0], `M${lakeFrom} ${y}v-6q3 -3 8 -3H${lakeTo - 8}q6 0 8 3v6z`)
  stroke(
    c.lake[1],
    0.7,
    [20, 44, 66, 90, 118, 146].map(
      (x, i) => `M${lakeFrom + x} ${y - 2 - (i % 3) * 2}h${7 + (i % 2) * 4}`
    )
  )

  // The power line, from the school to today
  const pylons = [0.3, 0.6, 0.86].map(t =>
    Math.round(plantAt + 40 + (towerAt - plantAt - 40) * t)
  )
  const tops = [
    [5, y - 38],
    [76, y - 33],
    ...pylons.map(x => [x, y - 40]),
    [towerAt + 14, y - 29]
  ]
  const wires = []
  for (let i = 1; i < tops.length; i++)
    for (const drop of [0, 5]) {
      const [[x1, y1], [x2, y2]] = [tops[i - 1], tops[i]]
      const sag = Math.max(y1, y2) + drop + (x2 - x1) * 0.13
      wires.push(
        `M${x1} ${y1 + drop}Q${n((x1 + x2) / 2)} ${n(sag)} ${x2} ${y2 + drop}`
      )
    }
  stroke(c.wire, 0.6, wires)
  stroke(
    c.wire,
    0.9,
    pylons.map(
      x =>
        `M${x - 6} ${y}L${x - 1} ${y - 32}V${y - 43}h2V${y - 32}L${x + 6} ${y}M${x - 5} ${y - 9}L${x + 3} ${y - 20}M${x + 5} ${y - 9}L${x - 3} ${y - 20}M${x - 3} ${y - 20}L${x + 2} ${y - 30}M${x + 3} ${y - 20}L${x - 2} ${y - 30}M${x - 6} ${y - 40}h12M${x - 5} ${y - 35}h10`
    )
  )
  stroke(
    c.ink,
    1.3,
    `M5 ${y}V${y - 43}M0.8 ${y - 38}h9M76 ${y}V${y - 37}M71 ${y - 33}h10`
  )

  // School
  fill(c.wall[0], box(14, y - 18, 40, 18))
  fill(
    c.ink,
    [14, 27, 40].map(x => `M${x - 1} ${y - 17}l4 -10l11 10z`)
  )
  fill(
    c.glass,
    box(20, y - 12, 12, 12),
    box(38, y - 13, 5, 5, 0.6),
    box(46, y - 13, 5, 5, 0.6)
  )
  stroke(
    c.ink,
    1,
    `M22.500 ${y - 5}h7M23.500 ${y - 5}v5M28.500 ${y - 5}v5M26 ${y - 12}v2.500`
  )

  // Plant
  const p = plantAt
  fill(c.wall[1], box(p + 26, y - 19, 26, 19), box(p + 45, y - 34, 3, 16))
  fill(c.ink, box(p + 45, y - 33, 3, 2.4), box(p + 45, y - 28, 3, 2.4))
  fill(
    c.glass,
    [0, 1, 2, 3].map(i => box(p + 31 + i * 5, y - 14, 2.4, 3, 0.4)),
    [0, 2, 3].map(i => box(p + 31 + i * 5, y - 7, 2.4, 3, 0.4))
  )
  fill(c.wall[0], `M${p + 1} ${y}V${y - 29}q0 -12 14 -12t14 12V${y}z`)
  fill(c.ink, box(p, y - 30, 30, 2), box(p + 14.4, y - 45, 1.2, 4))
  stroke(
    c.wall[1],
    0.7,
    [20, 12].map(b => `M${p + 1.5} ${y - b}h27`)
  )

  // Tower
  const t = towerAt
  fill(c.wall[1], box(t, y - 17, 42, 17))
  fill(c.wall[0], box(t - 1, y - 25, 9, 25), box(t + 34, y - 23, 9, 23))
  fill(c.wall[0], box(t + 11, y - 31, 20, 31))
  fill(
    c.ink,
    box(t + 10, y - 33, 22, 2.4, 0.8),
    box(t - 2, y - 27, 11, 2.2, 0.8),
    box(t + 33, y - 25, 11, 2.2, 0.8),
    `M${t + 17} ${y}v-7q0 -4 4 -4t4 4v7z`
  )
  fill(
    c.glass,
    [15, 25].flatMap(a => [
      box(t + a, y - 26, 2.4, 4, 0.5),
      box(t + a, y - 18, 2.4, 4, 0.5)
    ]),
    [2.4, 37.4].flatMap(a => [
      box(t + a, y - 20, 2.4, 4, 0.5),
      box(t + a, y - 11, 2.4, 4, 0.5)
    ])
  )
  fill(c.ink, box(t + 17, 2, 24, 11, 3), `M${t + 21} 12h7l-6 5z`)
  fill(
    name === 'light' ? c.glass : '#1f2937',
    [23, 29, 35].map(a => oval(t + a, 7.5, 1.3))
  )

  /* The ground */
  // One block: field over soil
  fill(
    c.soil,
    `M0 ${WORLD.vivero}h${W}v${WORLD.end - WORLD.vivero - 5}q0 8 -8 8H8q-8 0 -8 -8z`
  )
  fill(
    c.field,
    box(0, WORLD.vivero - 1, W, WORLD.viveroName - WORLD.vivero + 1)
  )
  fill(c.road[1], box(0, y, W, WORLD.vivero - y))
  fill(c.road[0], box(0, y - 0.4, W, 1))
  // The earth rod of the school
  stroke(
    c.pot,
    1,
    `M5 ${y + 1}V${WORLD.viveroName + 10}M1 ${WORLD.viveroName + 10}h8M2.5 ${WORLD.viveroName + 12.5}h5M4 ${WORLD.viveroName + 15}h2`
  )

  // The nursery
  const [from, to] = nursery
  const floor = WORLD.viveroName
  const plants = garden(own, c)
  const back = WORLD.vivero + 11
  const houses = [
    [from + 58, 34],
    [from + 128, 34],
    [from + 189, 27]
  ]
  for (let x = from + 6, i = 0; x < to - 5; i++) {
    if (houses.every(([a, w]) => x < a - 6 || x > a + w + 6)) {
      const kind = hash(i, 91)
      if (kind > 0.55) plants.tree(x, back, 11)
      else if (kind > 0.25) plants.leafy(x, back, 9)
      else plants.bush(x, back, 3.2, i)
    }
    x += 6 + hash(i, 93) * 3
  }
  for (let x = from + 4, i = 0; x < to - 3; i++) {
    const kind = hash(i, 81)
    if (kind > 0.84) {
      plants.potted(x + 1, floor, 11)
      x += 2
    } else if (kind > 0.62) plants.leafy(x, floor, 8 + hash(i, 82) * 5)
    else if (kind > 0.34) plants.bush(x, floor, 4, i)
    else plants.flower(x, floor, 5 + hash(i, 83) * 4, i)
    x += 4.2 + hash(i, 84) * 2.4
  }
  plants.draw(houses.map(([x, w]) => [x, back + 2, w]))
  fill(c.leaf[0], box(from, floor - 0.8, to - from, 1.2, 0.5))

  /* Under the ground: the degree */
  const [start, end] = degree
  const top = WORLD.carrera
  const base = WORLD.carreraName - 1
  const shaft = towerAt + 21
  fill(c.room[0], box(start, top, end - start, WORLD.carreraName - top, 3))
  stroke(c.cable, 1.4, `M${shaft} ${y + 1}V${base - 19}`)
  stroke(
    c.screen,
    0.8,
    `M${start + 39} ${top + 2.5}H${shaft}M${start + 39} ${top + 2.5}v4M${start + 94.5} ${top + 2.5}v5M${start + 118.5} ${top + 2.5}v3M${start + 135.5} ${top + 2.5}v3M${shaft} ${top}v3`
  )

  shelf(own, c, start + 5, base, 15, 3)
  desk(own, c, start + 26, base, 24)
  screen(own, c, start + 32, base, 14, 9, [
    [0, 0, 1],
    [3, 0, 4],
    [0, 1, 7, c.line]
  ])
  board(own, c, start + 57, top + 4)
  database(own, c, start + 89, base, 3)
  desk(own, c, start + 108, base, 38)
  screen(own, c, start + 111, base, 15, 10, [
    [0, 0, 5],
    [2, 1, 7, c.line],
    [2, 2, 4, c.petal[0]]
  ])
  screen(own, c, start + 128, base, 15, 10, [
    [0, 0, 8, c.line],
    [0, 1, 4],
    [0, 2, 6, c.petal[0]]
  ])
  shelf(own, c, start + 152, base, 9, 2)
  for (const [i, x] of [shaft - 20, shaft - 7, shaft + 6].entries())
    rack(own, c, x, base, i)
  diploma(own, c, end - 9, base)

  return own.svg()
}

// Rodrigo today: a hoodie and a backpack
const HOODIE = ['#48b382', '#2f8a62']
const JEANS = ['#6aa3bf', '#4b829e']
const [SKIN, HAIR, BAG, POCKET, SHOE] = [
  '#e0b48f',
  '#1b1620',
  '#f2a65a',
  '#c9784d',
  '#e8524a'
]

/** The one who goes through it: two steps of its walk and two of its climb,
    each of 18 x 24, as `walker` in way.mjs. The same for the two themes: its
    colors stand out over the landscape and over the ladder. */
export function walkerClassic() {
  const own = pen(72, 24)
  const { fill, stroke } = own
  for (const step of [0, 1]) {
    const x = step * 18
    const y = step * 0.6
    const feet = step
      ? [
          [9.8, 22.6],
          [6.6, 21.4]
        ]
      : [
          [12.4, 22.6],
          [4.6, 22.2]
        ]
    feet.forEach(([foot, floor], i) => {
      const knee = (9 + foot) / 2 + (i ? 0.4 : 1)
      stroke(
        JEANS[i],
        2.8,
        `M${x + 9} ${15.5 + y}Q${n(x + knee)} 18.500 ${n(x + foot)} ${n(floor - 1)}`
      )
      stroke(SHOE, 1.8, `M${n(x + foot - 0.3)} ${floor}h1.800`)
    })
    fill(BAG, box(x + 2.6, 8.8 + y, 5, 7.4, 2))
    fill(POCKET, box(x + 2.6, 12.4 + y, 3, 3, 1))
    fill(HOODIE[0], box(x + 5.6, 8 + y, 6.6, 8.8, 2.6))
    stroke(
      HOODIE[1],
      2.2,
      `M${x + 8.6} ${10.6 + y}q${step ? '.4 2.600 2.400 4' : '1 2.400 3.600 3.200'}`
    )
    fill(SKIN, oval(x + (step ? 11.4 : 12.8), (step ? 15 : 14.2) + y, 1.1))
    fill(SKIN, box(x + 8.2, 6.4 + y, 2.4, 2.4, 0.8))
    fill(SKIN, oval(x + 9.9, 4.6 + y, 3.1, 3.2))
    fill(
      HAIR,
      `M${x + 6.4} ${5.6 + y}Q${x + 5.4} ${0.8 + y} ${x + 10} ${0.7 + y}Q${x + 13.4} ${0.8 + y} ${x + 13} ${3.4 + y}L${x + 9} ${3.5 + y}L${x + 8.4} ${5.8 + y}z`
    )
    fill(HAIR, oval(x + 11.6, 4.8 + y, 0.6))
  }
  // From behind, an arm and a leg higher than the others
  for (const step of [0, 1]) {
    const x = (step + 2) * 18 + 9
    for (const side of [-1, 1]) {
      const up = side < 0 === !step
      stroke(
        JEANS[0],
        2.8,
        `M${x + side * 1.8} 15.500L${n(x + side * (up ? 3.4 : 2.3))} ${up ? 17.4 : 19}L${x + side * 2.2} ${up ? 19.4 : 21.8}`
      )
      stroke(SHOE, 1.9, `M${n(x + side * 2.2 - 0.6)} ${up ? 20.6 : 22.9}h1.200`)
      stroke(
        HOODIE[0],
        2.3,
        `M${n(x + side * 3.2)} 10L${n(x + side * 5.4)} ${up ? 8.2 : 11}L${n(x + side * 4.8)} ${up ? 4 : 7.6}`
      )
      fill(SKIN, oval(n(x + side * 4.7), up ? 2.9 : 6.5, 1.15))
    }
    fill(HOODIE[0], box(x - 4.2, 8, 8.4, 8.8, 2.8))
    fill(BAG, box(x - 3, 8.6, 6, 7.6, 2))
    fill(POCKET, box(x - 2, 12.2, 4, 2.8, 0.9))
    stroke(POCKET, 0.7, `M${x - 1} 8.400q1 -1.600 2 0`)
    fill(SKIN, box(x - 1.2, 6.4, 2.4, 1.8, 0.6), oval(x - 3, 5, 0.7, 0.9))
    fill(SKIN, oval(x + 3, 5, 0.7, 0.9))
    fill(HAIR, oval(x, 4.2, 3.1, 3.3))
  }
  return own.svg()
}
