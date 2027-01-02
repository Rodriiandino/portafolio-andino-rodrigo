// BP Importados: a shop of imported gadgets lit up on a violet night
import {
  clouds,
  ellipse,
  glow,
  hash,
  land,
  ramp,
  rect,
  stars,
  text,
  tint,
  traveler
} from '../paint.mjs'

const NIGHT = ['#0d0818', '#170d2b', '#251545', '#3c2170', '#5f3aa6']
const WALL = ['#1a1030', '#251743', '#33205a', '#452c78']
const GLASS = ['#7a4fd0', '#a77df0', '#d59cf2', '#f5b6e0', '#ffd9ea']
const STREET = ['#0b0716', '#130c24', '#1f1438', '#34215c']

const phone = (p, x, y, screen) => {
  rect(p, x, y, 11, 20, '#140d22')
  rect(
    p,
    x + 1,
    y + 2,
    9,
    16,
    ramp(p, screen, (a, b) => (a - x + b - y) / 28)
  )
  rect(p, x + 4, y + 3, 3, 1, '#140d22')
}

export default p => {
  rect(
    p,
    0,
    0,
    240,
    240,
    ramp(p, NIGHT, (x, y) => y / 230 + clouds(x / 50, y / 18) * 0.7 - 0.25)
  )
  stars(p, 60, 70, '#8f74d6')
  // The neighbors, asleep
  for (const [x, w, h] of [
    [-6, 40, 88],
    [30, 22, 70],
    [186, 26, 78],
    [208, 40, 100]
  ]) {
    rect(p, x, 178 - h, w, h, '#120b22')
    rect(p, x, 178 - h, w, 2, '#2b1a4c')
    for (let y = 186 - h; y < 160; y += 12)
      for (let i = x + 5; i < x + w - 6; i += 9)
        rect(p, i, y, 4, 6, hash(i, y) > 0.72 ? '#ffcf6b' : '#1e1336')
  }
  // The building
  rect(p, 48, 44, 144, 134, (x, y) => {
    const row = Math.floor(y / 5)
    const brick = Math.floor((x + (row % 2) * 6) / 12)
    if (y % 5 === 0 || (x + (row % 2) * 6) % 12 === 0) return WALL[0]
    return WALL[1 + Math.floor(hash(brick, row) * 1.7)]
  })
  rect(p, 44, 40, 152, 6, '#4a2f86')
  rect(p, 44, 40, 152, 1, '#8d63e0')
  rect(p, 44, 46, 152, 2, '#0d0818')
  // The sign
  glow(p, 120, 66, 90, 34, '#b57bff', 0.75)
  rect(p, 60, 53, 120, 25, '#0f0a1c')
  rect(p, 61, 54, 118, 23, '#c79bff')
  rect(p, 62, 55, 116, 21, '#160e29')
  const sign = (x, y) => (y < 63 ? '#ffb3e0' : y < 66 ? '#e39bf5' : '#b98cff')
  rect(
    p,
    66,
    58,
    15,
    15,
    ramp(p, GLASS, x => (x - 62) / 20)
  )
  text(p, 'B', 71, 62, '#160e29')
  text(p, 'IMPORTADOS', 86, 59, sign, { scale: 1 })
  text(p, 'EMBALSE', 86, 68, '#8f6fd6', { scale: 1 })
  for (let x = 131; x < 174; x += 4) p.set(x, 71, '#6b4fae')
  // The awning
  for (let x = 54; x < 186; x++) {
    const stripe = Math.floor((x - 54) / 11) % 2
    for (let y = 84; y < 98; y++)
      p.set(
        x,
        y,
        stripe
          ? y < 87
            ? '#ffffff'
            : '#e6d4fb'
          : y < 87
            ? '#a26bf0'
            : '#7a45cf'
      )
    const drop = 98 + Math.round(Math.sin((((x - 54) % 11) / 11) * Math.PI) * 4)
    for (let y = 98; y < drop; y++) p.set(x, y, stripe ? '#c3a8ea' : '#5b30a3')
  }
  // The window, with the goods
  rect(p, 58, 100, 84, 64, '#0f0a1c')
  rect(
    p,
    61,
    102,
    78,
    59,
    ramp(p, GLASS, (x, y) => 0.95 - Math.hypot((x - 100) / 60, (y - 132) / 52))
  )
  for (const y of [129, 158]) {
    rect(p, 61, y, 78, 3, '#2a1a4a')
    rect(p, 61, y, 78, 1, '#fbe3ff')
  }
  phone(p, 66, 109, ['#5ad0ff', '#4c86f5', '#6b46c1'])
  phone(p, 80, 109, ['#ffd76a', '#ff8f3c', '#dd453e'])
  // Headphones
  ellipse(p, 106, 117, 10, 10, (u, v) =>
    v < 0.15 && Math.hypot(u, v) > 0.72 ? '#140d22' : null
  )
  for (const x of [95, 112]) {
    rect(p, x, 116, 6, 12, '#140d22')
    rect(p, x + 1, 118, 2, 7, '#8d63e0')
  }
  // Speaker
  rect(p, 122, 106, 14, 23, '#140d22')
  for (const [y, r] of [
    [111, 2],
    [120, 5]
  ])
    ellipse(p, 128.5, y, r, r, u => (u < -0.2 ? '#8d63e0' : '#3c2170'))
  // Perfumes, a watch and a box
  for (const [x, c, l] of [
    [66, '#ff8fc7', '#ffd6ea'],
    [78, '#93ecff', '#ffffff'],
    [90, '#f5c651', '#fff0b8']
  ]) {
    rect(p, x, 146, 9, 12, c)
    rect(p, x + 1, 147, 2, 9, l)
    rect(p, x + 3, 142, 3, 4, '#140d22')
  }
  rect(p, 106, 138, 5, 20, '#140d22')
  rect(p, 103, 143, 11, 10, '#140d22')
  rect(p, 105, 145, 7, 6, '#74e085')
  rect(p, 119, 143, 17, 15, '#f7f3e4')
  rect(p, 126, 143, 3, 15, '#b57bff')
  rect(p, 119, 148, 17, 2, '#b57bff')
  for (let i = 0; i < 26; i++)
    for (const k of [0, 1, 2, 9])
      tint(p, 134 - i - k + 4, 103 + i * 2, '#ffffff', 0.35)
  // The door
  rect(p, 148, 100, 32, 78, '#0f0a1c')
  rect(
    p,
    151,
    103,
    26,
    75,
    ramp(p, GLASS, (x, y) => 0.7 - Math.hypot((x - 164) / 40, (y - 150) / 80))
  )
  rect(p, 163, 103, 2, 75, '#2a1a4a')
  rect(p, 159, 138, 2, 9, '#ffe9a8')
  rect(p, 153, 112, 22, 9, '#160e29')
  text(p, '24H', 156, 113, '#74e085')
  // Base and street
  rect(p, 48, 164, 100, 14, '#1c1133')
  rect(p, 48, 164, 100, 1, '#5b3d95')
  land(
    p,
    () => 178,
    ramp(
      p,
      STREET,
      (x, y) => 0.25 + clouds(x / 14, y / 3) * 0.5 - (y - 178) / 160
    )
  )
  rect(p, 0, 178, 240, 2, '#3c2768')
  // The light falls on the wet ground
  for (let y = 180; y < 236; y++)
    for (let x = 40; x < 200; x++) {
      const wave = clouds(x / 9, y / 2)
      const k = 1 - (y - 180) / 56
      if (x > 58 - (y - 180) * 0.3 && x < 142 + (y - 180) * 0.3)
        tint(p, x, y, '#e79bf0', k * wave * 1.15)
      if (x > 150 && x < 178) tint(p, x, y, '#a77df0', k * wave)
    }
  for (const x of [38, 200]) {
    rect(p, x, 112, 2, 66, '#07050f')
    glow(p, x + 1, 108, 22, 24, '#ffcf6b', 0.8)
    rect(p, x - 2, 104, 6, 8, '#ffe9a8')
    rect(p, x - 3, 102, 8, 2, '#07050f')
  }
  traveler(p, 170, 200, { blade: '#c79bff', rim: '#b57bff' })
}
