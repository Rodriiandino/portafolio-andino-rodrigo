// The rooms of study.mjs for the classic style, as a flat drawing: same things in
// the same places. The wall is not in it: it is a color in Study.astro.
import { ROOM, ROOMS } from '../../src/data/study.js'
import { flat, flatStuff } from './brush.mjs'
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
  oval,
  pen,
  rack,
  screen,
  shelf,
  workbench
} from './flat.mjs'
import { higher, jobs } from './jobs.mjs'

const { width: W, height: H, wall: WALL } = ROOM
const FLOOR = H - 2
// What hangs from the ceiling, and what joins them all
const LAMPS = [47, 103]
const CABLE = 142

const draw = {
  thesis(own, c) {
    const { fill, stroke } = own
    shelf(own, c, 5, FLOOR, 24, 7)
    // What the machine sees of the documents: near, what means the same
    fill(c.room[2], box(36, 7, 34, 22, 1.4))
    fill(c.room[0], box(37.2, 8.2, 31.6, 19.6, 0.6))
    for (const [i, [x, y, color]] of [
      [44, 13.5, c.line],
      [60, 14.5, c.petal[0]],
      [51, 23, c.screen]
    ].entries())
      fill(
        color,
        Array.from({ length: 7 }, (_, k) =>
          oval(x + (hash(k, i) - 0.5) * 11, y + (hash(k + 9, i) - 0.5) * 8, 0.7)
        )
      )
    stroke('#ffffff', 0.7, 'M51 23L56 19L66 25')
    fill('#ffffff', oval(51, 23, 1.5))
    fill(
      c.cable,
      [14, 19, 24].flatMap(y => [31, 33, 35].map(x => oval(x - 0.6, y, 0.5)))
    )
    // The agent
    const y = FLOOR
    fill(
      c.wall[0],
      box(41, y - 13.5, 9, 7, 2),
      box(42, y - 6, 7, 4.4, 1.2),
      box(45, y - 15.6, 1, 2.4)
    )
    fill(c.room[0], box(42.2, y - 12.2, 6.6, 4.2, 1.2))
    fill(c.screen, oval(44, y - 10.1, 0.8), oval(47, y - 10.1, 0.8))
    fill(c.petal[0], oval(45.5, y - 16, 1))
    stroke(
      c.wall[1],
      0.9,
      `M43.6 ${y - 1.4}v1.200M47.4 ${y - 1.4}v1.200M41 ${y - 5.4}v2.400M50 ${y - 5.4}v2.400`
    )
    desk(own, c, 57, y, 34)
    screen(own, c, 63, y, 24, 15, [
      [11, 0, 8, c.line],
      [0, 1.7, 12],
      [0, 2.7, 9],
      [13, 4, 6, c.line],
      [0, 5, 7]
    ])
    rack(own, c, 95, y, 1)
    // Passed with a 10
    fill(c.pot, box(112, 9, 21, 15, 1))
    fill('#ffffff', box(113, 10, 19, 13, 0.4))
    stroke(
      '#06283d',
      1.4,
      'M117.5 14.500l2 -1.500v7M126 13q-2.500 0 -2.500 3.500t2.500 3.500t2.500 -3.500t-2.500 -3.500'
    )
    diploma(own, c, 123, y, c.ink)
  },

  systems(own, c) {
    const { fill, stroke } = own
    shelf(own, c, 5, FLOOR, 13, 4)
    board(own, c, 21, 8)
    desk(own, c, 22, FLOOR, 44)
    screen(own, c, 25, FLOOR, 17, 11, [
      [0, 0, 6],
      [2, 1, 8, c.line],
      [2, 2, 5, c.petal[0]],
      [0, 3, 3]
    ])
    screen(own, c, 45, FLOOR, 17, 11, [
      [0, 0, 9, c.line],
      [0, 1, 4],
      [6, 1, 5],
      [2, 2, 8, c.petal[0]]
    ])
    // To do, doing, done
    fill(c.room[2], box(53, 6, 32, 20, 1))
    fill('#ffffff', box(54, 7, 30, 18, 0.4))
    stroke(c.wall[0], 0.6, 'M64 8.500v15M74.500 8.500v15')
    fill(c.petal[0], box(56.4, 9.4, 5, 4, 0.5), box(56.4, 14.6, 5, 4, 0.5))
    fill(c.wall[1], box(66.6, 9.4, 5, 4, 0.5))
    fill(
      c.leaf[1],
      [9.4, 14.6, 19.4].map(y => box(77, y, 5, 4, 0.5))
    )
    // A tree, of the ones with data
    stroke(
      c.wire,
      0.8,
      'M120 11L113 19L109 27M113 19L117 27M120 11L127 19L131 27'
    )
    fill(c.petal[0], oval(120, 11, 2.4))
    fill(c.wall[1], oval(113, 19, 2.4), oval(127, 19, 2.4))
    fill(
      c.leaf[1],
      [109, 117, 131].map(x => oval(x, 27, 2.2))
    )
    database(own, c, 73, FLOOR, 4)
    database(own, c, 90, FLOOR, 3)
    plant(own, c, 126)
  },

  electrical(own, c) {
    const { fill, stroke } = own
    const y = FLOOR - 11
    const flat = { ...c, line: c.ink }
    stroke(c.wire, 0.9, 'M16 11V4q0 -1 1 -1H130')
    breakers(own, flat, 8, 11, 16, 22)
    for (const x of LAMPS) bulb(own, flat, x, 3, 5)
    // A house, as in the plans
    fill(c.room[2], box(58, 8, 34, 20, 1))
    stroke(
      '#cfe6f2',
      0.7,
      'M61 11h28v14h-28zM73 11v6h9M73 25v-3.500M82 11v2.500M73 17v1.500'
    )
    stroke(
      c.petal[0],
      0.7,
      'M65.500 15.500h3M67 14v3M84 19h3M85.500 17.500v3M78 21.500h3M79.500 20v3'
    )
    workbench(own, flat, 30, y, 30)
    // A motor, with its shaft
    fill(c.wall[0], box(73, y - 12, 18, 11, 1.4), box(76, y - 14.6, 8, 3, 0.6))
    fill(c.ink, box(91, y - 8, 4, 2.6, 0.4))
    stroke(
      c.wall[1],
      0.9,
      [76, 79, 82, 85, 88].map(x => `M${x} ${y - 10}v7`)
    )
    stroke(c.ink, 1.2, `M75 ${y - 0.6}h3M86 ${y - 0.6}h3`)
    // A pole, to climb
    stroke(c.ink, 1.6, `M119.500 7V${y}M109 12.500h21M112 19.500h15`)
    stroke(c.wall[1], 1.4, 'M109 9v3M130 9v3M112 16.500v2.500M127 16.500v2.500')
    fill(c.road[1], box(0, y, W, H - y))
    fill(c.road[0], box(0, y, W, 1.2))
    stroke(
      c.pot,
      1,
      `M16 33V${y + 4}M11 ${y + 4}h10M13 ${y + 6.6}h6M15 ${y + 9.2}h2`
    )
  },

  backend(own, c) {
    const { fill, stroke } = own
    rack(own, c, 6, FLOOR, 0, 8)
    rack(own, c, 20, FLOOR, 1, 8)
    // The cloud, through the window
    stroke(c.cable, 0.9, 'M71 22v8q0 1 -1 1H39q-1 0 -1 -1V25q0 -1 -1 -1h-5')
    fill(c.room[2], box(53, 6, 36, 21, 1))
    fill(c.lake[0], box(54.2, 7.2, 33.6, 18.6, 0.6))
    fill(
      '#ffffff',
      'M63 22.500a4 4 0 0 1 0.500 -8a7 7 0 0 1 13 -1.500a5 5 0 0 1 2 9.500z'
    )
    stroke(c.cable, 0.9, 'M71 21v-4.500M69.200 18l1.800 -1.800l1.800 1.800')
    desk(own, c, 44, FLOOR, 46)
    screen(own, c, 49, FLOOR, 20, 11, [
      [0, 0, 7, c.petal[0]],
      [2, 1, 10],
      [4, 2, 8, c.line],
      [0, 3, 2]
    ])
    // Coffee, as it comes with Java
    const y = FLOOR - 7.4
    stroke(
      c.petal[2],
      0.9,
      `M86 ${y - 5.6}h1.200q1.300 0 1.300 1.600t-1.300 1.600h-1.200`
    )
    fill(c.petal[2], box(79.5, y - 7, 6.6, 7, 1))
    stroke(
      c.wire,
      0.6,
      `M81.500 ${y - 8.6}q-1.200 -1.600 0 -3t0 -2.600M84 ${y - 8.6}q-1.200 -1.600 0 -3t0 -2.600`
    )
    database(own, c, 97, FLOOR, 4)
    fill(c.ink, oval(122, 16, 8))
    fill('#ffffff', oval(122, 16, 6.6))
    stroke('#06283d', 0.9, 'M122 11.500v4.500h3.400')
    plant(own, c, 123)
  },

  data(own, c) {
    const { fill, stroke } = own
    // Bars and their trend
    fill(c.room[2], box(6, 6, 38, 26, 1.4))
    fill(c.room[0], box(7.2, 7.2, 35.6, 23.6, 0.6))
    const bars = [6, 10, 8, 14, 12, 18].map((tall, i) =>
      box(10 + i * 5.2, 29 - tall, 3.2, tall, 0.4)
    )
    fill(c.wall[1], bars.slice(0, 3))
    fill(c.leaf[1], bars.slice(3, 5))
    fill(c.petal[0], bars[5])
    stroke('#ffffff', 0.8, 'M11 20L17 16L22 18L31 11.500L39 9.500')
    // Points, and the line that explains them
    fill(c.room[2], box(57, 6, 34, 22, 1))
    fill('#ffffff', box(58, 7, 32, 20, 0.4))
    stroke('#06283d', 0.7, 'M61 9.500V24.500H87')
    const dots = [[], []]
    for (let i = 0; i < 16; i++) {
      const x = 64 + hash(i, 4) * 21
      const y = 23 - ((x - 61) / 28) * 13 + (hash(i, 6) - 0.5) * 7
      dots[i % 3 ? 0 : 1].push(oval(x, Math.max(9.5, Math.min(22, y)), 0.8))
    }
    fill('#5aa7cc', dots[0])
    fill(c.petal[0], dots[1])
    stroke(c.petal[2], 0.9, 'M63 22.500L86 11.500')
    desk(own, c, 10, FLOOR, 34)
    fill(c.wall[0], box(16, FLOOR - 9.6, 13, 2, 0.4))
    fill(c.petal[0], box(17.5, FLOOR - 11.4, 10, 1.8, 0.4))
    shelf(own, c, 32, FLOOR - 7.4, 9, 1)
    desk(own, c, 50, FLOOR, 44)
    screen(own, c, 55, FLOOR, 22, 12, [
      [0, 0, 2, c.petal[0]],
      [4, 0, 10],
      [0, 1, 2, c.petal[0]],
      [4, 1, 7, c.line],
      [4, 2, 12],
      [4, 3, 9, c.line]
    ])
    database(own, c, 98, FLOOR, 2)
    // Python
    const y = FLOOR
    const body = `M136 ${y - 2.4}H118q-5 0 -4 -3.500t8 -3t9 -4t-7 -4.500t-5.500 -5V${y - 27}`
    stroke(c.leaf[0], 5, body)
    stroke(c.leaf[2], 0.9, body)
    stroke(c.petal[2], 0.7, `M114 ${y - 28.6}h-3`)
    fill(c.leaf[0], box(113.5, y - 32, 10.5, 6.4, 2.8))
    fill('#ffffff', oval(117.5, y - 29.6, 1.2))
    fill('#06283d', oval(117.1, y - 29.6, 0.6))
  }
}

// Over the rooms with the longest texts: up from 0
const above = {
  thesis(own, c) {
    const { fill, stroke } = own
    // The library goes on up to the ceiling, with its ladder
    for (let y = 11; y > H - WALL + 40; y -= 42) shelf(own, c, 5, y, 24, 7)
    const top = H - WALL
    stroke(
      c.wire,
      0.9,
      `M31 ${top}V${FLOOR}M36.500 ${top}V${FLOOR}`,
      Array.from(
        { length: Math.floor(WALL / 5) },
        (_, i) => `M31 ${top + 3 + i * 5}h5.500`
      )
    )
    sky(own, c)
    ledge(own, c)
    shelf(own, c, 112, -14, 15, 1)
    fill(c.pot, box(130, -19, 5, 5, 0.8))
    fill(c.petal[0], oval(132.5, -20.4, 1.7))
  },
  systems(own, c) {
    const { fill, stroke } = own
    // Its own title
    fill(c.pot, box(9, -38, 28, 21, 1))
    fill('#ffffff', box(10, -37, 26, 19, 0.4))
    stroke('#06283d', 1, 'M15 -33H31')
    stroke('#9fbccb', 0.8, 'M13 -29H33M13 -26H26')
    fill(
      c.petal[2],
      oval(31, -23.5, 2),
      'M29.600 -22.500v4l1.400 -1l1.400 1v-4z'
    )
    sky(own, c)
    ledge(own, c)
    plant(own, c, 117, -14, 9)
    shelf(own, c, 123, -14, 12, 1)
  }
}

const ledge = ({ fill }, c) =>
  fill(
    c.wall[1],
    box(109, -14, 29, 1.6, 0.5),
    box(113, -13, 1.2, 4),
    box(133, -13, 1.2, 4)
  )

// The window, between both lamps: the sun in the light theme, the moon in the
// dark one
function sky({ fill, stroke }, c) {
  const light = c.ink === '#06283d'
  const pane = (r, base) =>
    `M${75 - r} ${base}V-34a${r} ${r} 0 0 1 ${2 * r} 0V${base}z`
  fill(c.room[2], pane(19.4, -6.6))
  fill(light ? c.lake[0] : '#0e1a2b', pane(18, -8))
  fill(light ? c.petal[0] : '#f3f4f6', oval(82, -38, 5))
  if (!light)
    fill(
      '#f3f4f6',
      [
        [64, -42],
        [70, -47],
        [62, -31],
        [74, -34],
        [89, -29]
      ].map(([x, y]) => oval(x, y, 0.5))
    )
  fill(c.hills[1], 'M57 -8V-17Q64 -24 72 -19T93 -20V-8z')
  fill(light ? c.leaf[2] : c.leaf[0], 'M57 -8V-12Q70 -16 80 -13T93 -13V-8z')
  stroke(c.room[2], 1, 'M75 -52V-8M57 -30H93')
  fill(c.wall[1], box(53, -8, 44, 2, 0.6))
}

function plant(own, c, x, y = FLOOR, tall = 14) {
  const plants = garden(own, c)
  plants.potted(x, y, tall)
  plants.draw([])
}

/** Every room, one under the other, for one theme. */
export function studyClassic(name) {
  // On a light wall the furniture needs a darker line
  const c = { ...LOOK[name] }
  if (name === 'light') c.line = '#5aa3c4'
  const rooms = ROOMS.map((scene, i) => {
    const own = pen(W, H)
    const { fill, stroke } = own
    const ceiling = H - WALL
    if (scene !== 'electrical')
      for (const x of LAMPS) {
        stroke(c.wire, 0.6, `M${x} ${ceiling}V3`)
        fill(c.ink, `M${x - 3} 5q0 -2.400 3 -2.400t3 2.400z`)
        fill(c.petal[0], box(x - 1.6, 5, 3.2, 0.9, 0.4))
      }
    above[scene]?.(own, c)
    const job = flat()
    if (higher[scene]?.window) sky(own, c)
    higher[scene]?.(job, flatStuff[name])
    if (jobs[scene]) jobs[scene](job, flatStuff[name])
    else draw[scene](own, c)
    if (scene !== 'electrical') fill(c.wall[1], box(0, FLOOR, W, 2))
    fill(c.cable, box(CABLE - 0.7, ceiling, 1.4, WALL))
    return `<g transform="translate(0 ${i * WALL - ceiling})">${own.body()}${job.body()}</g>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${WALL * ROOMS.length}">${rooms.join('')}</svg>\n`
}
