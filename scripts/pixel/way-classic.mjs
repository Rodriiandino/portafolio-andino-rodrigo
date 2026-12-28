// The same world of way.mjs for the classic style, as a flat drawing: an SVG for
// each theme, written by `npm run pixel`. Same places, same dates, same floors.
import { WORLD, at, meanwhile, places } from '../../src/data/way.js'
import { hash } from './canvas.mjs'

// `ink` over `wall`; `leaf`, from dark to light. The names of the lanes go on
// `soil`, with the text colors of Layout.astro
const LOOK = {
  light: {
    hills: ['#e4f3f8', '#d2e9f2'],
    lake: ['#b3dcee', '#e9f7fb'],
    wire: '#86a9bc',
    wall: ['#a6d1e6', '#8fc0d8'],
    ink: '#06283d',
    glass: '#f1fcfd',
    road: ['#b7d3e0', '#d5e6ee'],
    field: '#d6eedd',
    leaf: ['#23744a', '#3f9d68', '#84c79c'],
    petal: ['#f2a65a', '#ffffff', '#e87d7d'],
    pot: '#c9784d',
    soil: '#e3eff5',
    room: ['#06283d', '#0d3a56', '#1b5473'],
    line: '#a6d1e6',
    screen: '#5fe0b4',
    cable: '#0f7f62'
  },
  dark: {
    hills: ['#253244', '#2b3b50'],
    lake: ['#2f5a73', '#4b829e'],
    wire: '#6d8ba3',
    wall: ['#4c7188', '#3d5d73'],
    ink: '#a6d1e6',
    glass: '#ffe3a3',
    road: ['#46607a', '#31435a'],
    field: '#23403c',
    leaf: ['#2f8a62', '#48b382', '#86dcae'],
    petal: ['#ffc27a', '#f3f4f6', '#ff9a9a'],
    pot: '#c9784d',
    soil: '#18212d',
    room: ['#0e141d', '#1a2635', '#2b3f55'],
    line: '#a6d1e6',
    screen: '#5fe0b4',
    cable: '#48d4aa'
  }
}

const { width: W, height: H, road: ROAD } = WORLD
const [, plantAt, towerAt] = places.map(({ from }) => from && at(from))
const [nursery, degree] = meanwhile.map(({ from, to }) => [at(from), at(to)])

const n = value => +value.toFixed(1)
const box = (x, y, w, h, r = 0) =>
  r
    ? `M${n(x + r)} ${n(y)}h${n(w - 2 * r)}q${r} 0 ${r} ${r}v${n(h - 2 * r)}q0 ${r} ${-r} ${r}h${n(2 * r - w)}q${-r} 0 ${-r} ${-r}v${n(2 * r - h)}q0 ${-r} ${r} ${-r}z`
    : `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`
const oval = (x, y, rx, ry = rx) =>
  `M${n(x - rx)} ${n(y)}a${n(rx)} ${n(ry)} 0 1 1 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 1 ${n(-2 * rx)} 0z`

/** The whole world, for one theme. */
export function wayClassic(name) {
  const c = LOOK[name]
  const out = []
  // What shares a color goes in one path: the file stays small
  const fill = (color, ...shapes) =>
    out.push(`<path fill="${color}" d="${shapes.flat().join('')}"/>`)
  const stroke = (color, width, ...lines) =>
    out.push(
      `<path fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" d="${lines.flat().join('')}"/>`
    )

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
  const [dark, mid, bright] = [[], [], []]
  const petals = [[], [], []]
  const pots = []
  const trunks = []
  const leafy = (x, base, tall) => {
    const w = tall * 0.36
    dark.push(
      `M${n(x)} ${n(base - tall)}L${n(x + w)} ${n(base - tall * 0.45)}h${n(-w * 2)}zM${n(x)} ${n(base - tall * 0.7)}L${n(x + w * 1.2)} ${n(base - 1)}h${n(-w * 2.4)}z`
    )
    trunks.push(`M${n(x)} ${n(base - 1)}v1`)
  }
  const flower = (x, base, tall, i) => {
    trunks.push(
      `M${n(x)} ${n(base)}V${n(base - tall)}M${n(x)} ${n(base - 1.5)}l2 -1.500M${n(x)} ${n(base - 1.5)}l-2 -1.500`
    )
    petals[i % 3].push(oval(x, base - tall - 0.8, 1.6))
  }
  const bush = (x, base, r, i) => {
    ;(i % 2 ? mid : bright).push(
      `M${n(x - r)} ${n(base)}q${n(-r * 0.4)} ${n(-r)} ${n(r * 0.5)} ${n(-r)}q${n(r * 0.5)} ${n(-r)} ${n(r)} 0q${n(r * 0.9)} 0 ${n(r * 0.5)} ${n(r)}z`
    )
    petals[i % 3].push(
      oval(x - r * 0.3, base - r * 0.6, 0.6),
      oval(x + r * 0.5, base - r * 0.8, 0.6)
    )
  }
  const tree = (x, base, tall) => {
    trunks.push(`M${n(x)} ${n(base)}V${n(base - tall * 0.5)}`)
    mid.push(oval(x, base - tall * 0.68, tall * 0.36, tall * 0.34))
  }
  const back = WORLD.vivero + 11
  const houses = [
    [from + 58, 34],
    [from + 128, 34],
    [from + 189, 27]
  ]
  for (let x = from + 6, i = 0; x < to - 5; i++) {
    if (houses.every(([a, w]) => x < a - 6 || x > a + w + 6)) {
      const kind = hash(i, 91)
      if (kind > 0.55) tree(x, back, 11)
      else if (kind > 0.25) leafy(x, back, 9)
      else bush(x, back, 3.2, i)
    }
    x += 6 + hash(i, 93) * 3
  }
  for (let x = from + 4, i = 0; x < to - 3; i++) {
    const kind = hash(i, 81)
    if (kind > 0.84) {
      leafy(x + 1, floor - 3, 11)
      pots.push(`M${n(x - 2)} ${floor - 4}h6l-1 4h-4z`)
      x += 2
    } else if (kind > 0.62) leafy(x, floor, 8 + hash(i, 82) * 5)
    else if (kind > 0.34) bush(x, floor, 4, i)
    else flower(x, floor, 5 + hash(i, 83) * 4, i)
    x += 4.2 + hash(i, 84) * 2.4
  }
  stroke(c.leaf[0], 0.8, trunks)
  fill(c.leaf[1], mid)
  for (const [x, w] of houses) {
    const shape = `M${x} ${back + 2}v-5q0 -8 ${w / 2} -8t${w / 2} 8v5z`
    out.push(
      `<path fill="${c.wall[0]}" fill-opacity=".45" stroke="${c.ink}" stroke-opacity=".6" stroke-width=".7" d="${shape}"/>`
    )
    stroke(
      c.leaf[1],
      1,
      Array.from(
        { length: Math.floor((w - 6) / 4) },
        (_, i) => `M${x + 4 + i * 4} ${back + 1.4}v-${2 + (i % 2)}`
      )
    )
    fill(c.ink, box(x + w / 2 - 2, back - 5, 4, 7, 0.6))
  }
  fill(c.leaf[2], bright)
  fill(c.leaf[0], dark)
  fill(c.pot, pots)
  petals.forEach((shapes, i) => fill(c.petal[i], shapes))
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

  const shelf = (x, w, floors) => {
    fill(c.room[2], box(x, base - floors * 6 - 1, w, floors * 6 + 1, 0.6))
    const colors = [[], [], []]
    for (let i = 0; i < floors; i++)
      for (let a = 1; a < w - 1.5; a += 1.5) {
        const tall = 3 + hash(x + a * 2, i) * 1.8
        colors[Math.floor(hash(a * 2, i + x) * 3)].push(
          box(x + a, base - i * 6 - tall - 0.4, 1.1, tall)
        )
      }
    ;[c.line, c.screen, c.petal[0]].forEach((color, i) =>
      fill(color, colors[i])
    )
  }
  const desk = (x, w) =>
    stroke(
      c.line,
      0.9,
      `M${x} ${base - 7}h${w}M${x + 2} ${base - 7}v7M${x + w - 2} ${base - 7}v7`
    )
  const screen = (x, w, h, code) => {
    const b = base - 9 - h
    fill(c.room[2], box(x, b, w, h, 1), box(x + w / 2 - 1, b + h, 2, 2))
    fill(c.room[0], box(x + 1, b + 1, w - 2, h - 2, 0.4))
    code.forEach(([a, row, long, color = c.screen]) =>
      stroke(color, 0.8, `M${x + 2.6 + a} ${b + 2.8 + row * 2}h${long}`)
    )
  }
  shelf(start + 5, 15, 3)
  desk(start + 26, 24)
  screen(start + 32, 14, 9, [
    [0, 0, 1],
    [3, 0, 4],
    [0, 1, 7, c.line]
  ])
  // Boxes and arrows on the board
  fill(c.line, box(start + 57, top + 4, 24, 13, 1))
  fill(
    c.room[0],
    box(start + 60, top + 6.5, 5, 3, 0.5),
    box(start + 72, top + 6.5, 5, 3, 0.5),
    box(start + 66, top + 12, 5, 3, 0.5)
  )
  stroke(
    c.room[0],
    0.6,
    `M${start + 65} ${top + 8}h7M${start + 68.5} ${top + 8}v4`
  )
  // Database
  for (let i = 0; i < 3; i++) {
    const b = base - i * 5
    fill(
      i % 2 ? c.wall[1] : c.wall[0],
      `M${start + 89} ${b - 4}v2.500q0 1.500 5.500 1.500t5.500 -1.500v-2.500z`
    )
    fill(c.line, oval(start + 94.5, b - 4, 5.5, 1.3))
  }
  desk(start + 108, 38)
  screen(start + 111, 15, 10, [
    [0, 0, 5],
    [2, 1, 7, c.line],
    [2, 2, 4, c.petal[0]]
  ])
  screen(start + 128, 15, 10, [
    [0, 0, 8, c.line],
    [0, 1, 4],
    [0, 2, 6, c.petal[0]]
  ])
  shelf(start + 152, 9, 2)
  for (const [i, x] of [shaft - 20, shaft - 7, shaft + 6].entries()) {
    fill(c.room[2], box(x, base - 20, 12, 20, 1))
    fill(
      c.room[0],
      [0, 1, 2, 3, 4].map(b => box(x + 1.5, base - 18.4 + b * 3.6, 9, 2.2, 0.5))
    )
    fill(
      c.screen,
      [0, 1, 2, 3, 4].map(b =>
        oval(x + 3 + ((b * 2 + i) % 3) * 2, base - 17.3 + b * 3.6, 0.6)
      )
    )
  }
  // The diploma, with its cap on
  const d = end - 9
  fill(c.room[2], box(d - 5.5, base - 4, 11, 4, 0.6))
  fill(
    c.line,
    `M${d} ${base - 16}l7 3.200l-7 3.200l-7 -3.200zM${d - 4} ${base - 11.5}v3q4 2 8 0v-3l-4 1.900z`
  )
  stroke(c.petal[0], 0.7, `M${d + 5.5} ${base - 12.4}v5`)

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${out.join('').replace(/(\.\d)00\b/g, '$1')}</svg>\n`
}
