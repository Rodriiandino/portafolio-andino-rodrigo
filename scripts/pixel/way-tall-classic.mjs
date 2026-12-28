// The climbing world of way-tall.mjs for the classic style, as a flat drawing.
import { TALL, climb, meanwhile, places } from '../../src/data/way.js'
import { hash } from './canvas.mjs'
import {
  LOOK,
  board,
  box,
  breakers,
  bulb,
  database,
  desk,
  diploma,
  garden,
  n,
  oval,
  pen,
  rack,
  screen,
  shelf,
  workbench
} from './flat.mjs'

const { width: W, height: H, ground: GROUND, base: BASE, shaft: SHAFT } = TALL
const [nursery, degree] = meanwhile
const today = climb(places.at(-1).from)
const GARDEN = 14
const ROOMS = SHAFT + 12
const WIDE = 31
const WORK = 98

/** The whole world, climbing, for one theme. */
export function wayTallClassic(name) {
  const c = LOOK[name]
  const own = pen(W, H)
  const { fill, stroke } = own

  /* The ground, the hills and the crag of today */
  fill(
    c.hills[0],
    `M${WORK - 8} ${GROUND}Q${WORK + 8} ${GROUND - 34} ${W} 138V${GROUND}z`
  )
  fill(c.soil, `M0 ${GROUND}h${W}v${H - GROUND - 8}q0 8 -8 8H8q-8 0 -8 -8z`)
  fill(
    c.road[1],
    `M${ROOMS + WIDE} ${today}H${W - 3}q3 0 3 3v4q-10 1 -16 7t-17 5z`,
    `M${WORK + 6} ${climb(2024)}H${W}v5q-7 1 -10 4q-10 0 -14 -9z`
  )
  // The name of the degree goes on it
  fill(
    c.soil,
    box(ROOMS, climb(degree.from), WIDE, GROUND - climb(degree.from))
  )
  fill(
    c.road[0],
    box(0, GROUND - 0.5, W, 1.2),
    box(ROOMS + WIDE, today - 0.4, W - ROOMS - WIDE - 0.6, 1),
    box(WORK + 6, climb(2024) - 0.4, W - WORK - 6, 1)
  )

  /* Work: the plant, the line and the tower */
  const pylon = [WORK + 18, climb(2024)]
  stroke(
    c.wire,
    0.6,
    `M${pylon[0] - 5} ${pylon[1] - 16}Q${WORK + 4} ${GROUND - 56} ${WORK + 4} ${GROUND - 31}`,
    `M${pylon[0] + 5} ${pylon[1] - 16}Q${WORK + 30} ${GROUND - 56} ${WORK + 27.5} ${GROUND - 28}`
  )
  {
    const [x, y] = pylon
    stroke(
      c.wire,
      0.9,
      `M${x - 5} ${y}L${x - 1} ${y - 16}V${y - 23}h2V${y - 16}L${x + 5} ${y}M${x - 4} ${y - 4}L${x + 2} ${y - 12}M${x + 4} ${y - 4}L${x - 2} ${y - 12}M${x - 5} ${y - 21}h10M${x - 5} ${y - 16}h10`
    )
  }
  {
    const [x, y] = [WORK + 2, GROUND]
    fill(c.wall[1], box(x + 19, y - 17, 11, 17), box(x + 24.5, y - 29, 2.6, 13))
    fill(c.ink, box(x + 24.5, y - 28, 2.6, 2.2))
    fill(
      c.glass,
      [23, 26.5].map(a => box(x + a, y - 13, 1.8, 3, 0.4)),
      box(x + 26.5, y - 7, 1.8, 3, 0.4)
    )
    fill(c.wall[0], `M${x} ${y}V${y - 27}q0 -10 10 -10t10 10V${y}z`)
    fill(c.ink, box(x - 0.8, y - 28, 21.6, 1.8), box(x + 9.4, y - 41, 1.2, 4.4))
    stroke(
      c.wall[1],
      0.7,
      [18, 9].map(b => `M${x + 0.5} ${y - b}h19`)
    )
  }
  {
    const [x, y] = [WORK, today]
    fill(c.wall[1], box(x + 4, y - 14, 23, 14))
    fill(
      c.wall[0],
      box(x + 0.6, y - 20, 7, 20),
      box(x + 23, y - 18, 7, 18),
      box(x + 8, y - 27, 15, 27)
    )
    fill(
      c.ink,
      box(x + 7, y - 28.6, 17, 2.2, 0.8),
      box(x - 0.2, y - 21.6, 8.6, 2, 0.8),
      box(x + 22.2, y - 19.6, 8.6, 2, 0.8),
      `M${x + 12} ${y}v-6q0 -3.500 3.500 -3.500t3.500 3.500v6z`
    )
    fill(
      c.glass,
      [11, 18].map(a => box(x + a, y - 22, 2.2, 3.6, 0.5)),
      [3, 25.4].flatMap(a => [
        box(x + a, y - 15, 2.2, 3.4, 0.5),
        box(x + a, y - 8, 2.2, 3.4, 0.5)
      ])
    )
    fill(c.ink, box(x + 8, 10, 21, 10, 3), `M${x + 12} 19h6l-5 4.500z`)
    fill(
      name === 'light' ? c.glass : '#1f2937',
      [13, 18.5, 24].map(a => oval(x + a, 15, 1.2))
    )
  }

  /* The nursery: a terrace per year */
  const right = SHAFT
  const plants = garden(own, c)
  const houses = []
  const [fields, walls] = [[], []]
  const years = Math.ceil(nursery.to - nursery.from)
  for (let i = 0; i < years; i++) {
    const y = climb(nursery.from + i)
    const top = Math.max(climb(nursery.from + i + 1), today)
    const x = GARDEN + i * 2
    fields.push(box(x, top, right - x, y - top))
    walls.push(box(x - 0.6, y - 0.6, right - x + 0.6, 1.8, 0.6))
    const small = y - top < 12
    if (!small && i % 2) houses.push([x + 4, y - 6, right - x - 8])
    else if (!small)
      for (let a = x + 5, k = 0; a < right - 3; a += 9.5, k++)
        if ((k + i) % 3 === 1) plants.leafy(a, y - 4, 15)
        else plants.tree(a, y - 4, 16)
    for (let a = x + 3.5, k = 0; a < right - 2; k++) {
      const kind = hash(k + i * 17, 81)
      if (!small && kind > 0.78 && a < right - 5) {
        plants.potted(a + 1, y, 8)
        a += 2
      } else if (kind > 0.42) plants.bush(a, y, small ? 2.8 : 3.4, k + i)
      else plants.flower(a, y, small ? 3 : 4.5, k + i)
      a += 5
    }
  }
  fill(c.field, fields)
  plants.draw(houses)
  fill(c.leaf[0], walls)

  /* The degree: a floor per year */
  const x = ROOMS
  const first = climb(degree.from)
  const top = climb(2026)
  fill(c.room[0], box(x, top, WIDE, first - top))
  const furniture = [
    y => {
      shelf(own, c, x + 2, y, 11, 3)
      desk(own, c, x + 14.5, y, 14)
      screen(own, c, x + 15.5, y, 12, 8, [
        [0, 0, 3],
        [0, 1, 6, c.line]
      ])
    },
    y => {
      board(own, c, x + 3.5, y - 20)
      desk(own, c, x + 5.5, y, 20)
    },
    y => {
      database(own, c, x + 2, y, 3)
      desk(own, c, x + 14.5, y, 14)
      screen(own, c, x + 15, y, 13, 9, [
        [0, 0, 5],
        [2, 1, 6, c.line],
        [0, 2, 3, c.petal[0]]
      ])
    },
    y => {
      rack(own, c, x + 2.5, y, 0)
      rack(own, c, x + 15, y, 1)
    }
  ]
  furniture.forEach((draw, i) => draw(climb(degree.from + i) - 1))
  fill(
    c.wall[1],
    furniture.map((_, i) => box(x, climb(degree.from + i) - 0.8, WIDE, 1.4))
  )
  diploma(own, c, x + WIDE / 2, top - 1, c.ink)
  fill(c.ink, box(x - 1, top - 1.4, WIDE + 2, 2.4, 0.8))
  const cable = x + WIDE - 1.6
  stroke(
    c.cable,
    1.2,
    `M${WORK + 15.5} ${today}v2.500q0 1.500 -1.500 1.500H${cable + 1.5}q-1.500 0 -1.500 1.500V${first - 8}`
  )

  /* The ladder, from the workshop to the top */
  fill(c.room[1], box(SHAFT, today, ROOMS - SHAFT, BASE - today))
  stroke(
    c.wire,
    0.9,
    `M${SHAFT + 3.5} ${today - 3}V${BASE}M${ROOMS - 3.5} ${today - 3}V${BASE}`,
    Array.from(
      { length: Math.floor((BASE - today) / 4) },
      (_, i) => `M${SHAFT + 3.5} ${today + 2 + i * 4}h5`
    )
  )

  /* What it all stands on: the workshop of the technical school */
  fill(c.wall[1], box(GARDEN, BASE - 28, SHAFT - GARDEN, 28))
  fill(
    c.ink,
    box(GARDEN - 0.6, BASE - 29, SHAFT - GARDEN + 0.6, 1.6, 0.6),
    box(GARDEN - 0.6, BASE - 0.6, ROOMS - GARDEN + 0.6, 1.4, 0.6)
  )
  const flat = { ...c, line: c.ink, wire: c.ink }
  breakers(own, flat, GARDEN + 4, BASE - 23, 10, 14)
  bulb(own, flat, GARDEN + 26, BASE - 27.4, 5)
  workbench(own, flat, GARDEN + 15, BASE, 22)
  const rod = n(GARDEN + 9)
  stroke(
    c.pot,
    1,
    `M${rod} ${BASE - 9}v15M${rod - 4} ${BASE + 6}h8M${rod - 2.5} ${BASE + 8.4}h5M${rod - 1} ${BASE + 10.8}h2`
  )

  return own.svg()
}
