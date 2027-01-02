// Aprende Japonés: a gate over the lake, and the syllables to learn in the air
import {
  clouds,
  curve,
  ellipse,
  figure,
  glow,
  hash,
  line,
  poly,
  ramp,
  rect,
  text,
  tint
} from '../paint.mjs'

const SKY = ['#160d2a', '#331640', '#6b2350', '#b83c55', '#f2705a', '#ffb27a']
const RED = ['#4a0d1a', '#8a1a24', '#d03631', '#ff6a50', '#ffb08a']
const SNOW = ['#3c2a5a', '#6b4d86', '#a987b4', '#e6cfe0', '#fff4f2']

export default p => {
  const shore = 164
  rect(
    p,
    0,
    0,
    240,
    shore,
    ramp(
      p,
      SKY,
      (x, y) =>
        (y / shore) ** 1.15 * 0.95 + (clouds(x / 52, y / 9) - 0.5) * 0.55
    )
  )
  glow(p, 120, 88, 104, 90, '#ffb27a', 0.6)
  ellipse(p, 120, 84, 46, 46, (u, v) =>
    v < -0.3 ? '#ff6a50' : v < 0.3 ? '#ff5647' : '#f0443f'
  )
  // The mountain
  poly(
    p,
    [
      [34, shore],
      [98, 104],
      [107, 101],
      [114, 104],
      [122, 100],
      [130, 104],
      [140, 101],
      [146, 106],
      [208, shore]
    ],
    ramp(p, ['#2a1840', '#472a5c', '#6b3f72'], x => 0.95 - (x - 70) / 130)
  )
  for (let x = 84; x < 162; x++) {
    const top =
      x < 98 ? 104 + (98 - x) * 0.94 : x > 146 ? 106 + (x - 146) * 0.94 : 102
    const end =
      118 + Math.abs(Math.sin(x / 4.2)) * 12 - Math.abs(x - 121) * 0.12
    for (let y = Math.ceil(top); y < end; y++)
      p.shade(x, y, SNOW, 0.95 - (x - 84) / 110)
  }
  for (let x = 0; x < 240; x++) {
    const top =
      158 - clouds(x / 15, 4) * 20 * Math.min(1, Math.abs(x - 120) / 80)
    rect(p, x, top, 1, shore - top, '#1d0f2c')
  }
  // The lake gives everything back
  for (let y = shore; y < 240; y++)
    for (let x = 0; x < 240; x++) {
      const from = shore - (y - shore) * 1.35
      const sx = Math.max(
        0,
        Math.min(
          239,
          Math.round(
            x +
              Math.sin(y * 1.1 + clouds(x / 20, y / 3) * 9) *
                (1 + (y - shore) / 14)
          )
        )
      )
      const at = (Math.max(0, Math.floor(from)) * 240 + sx) * 4
      p.data.copy(p.data, (y * 240 + x) * 4, at, at + 4)
      tint(p, x, y, '#1d0f2c', 0.32 + (y - shore) / 190)
      if (clouds(x / 16, y / 1.4) > 0.66) tint(p, x, y, '#ffb27a', 0.4)
    }
  rect(p, 0, shore, 240, 1, '#ff9a78')
  // The gate
  const gate = q => {
    for (const x of [64, 164]) {
      poly(
        q,
        [
          [x, 72],
          [x + 12, 72],
          [x + 14, 178],
          [x - 2, 178]
        ],
        ramp(q, RED, a => 0.85 - (a - x) / 16)
      )
      rect(q, x - 4, 172, 20, 8, '#1a0c18')
    }
    rect(
      q,
      52,
      86,
      136,
      8,
      ramp(q, RED, (x, y) => 0.7 - (y - 86) / 14)
    )
    rect(
      q,
      113,
      70,
      14,
      16,
      ramp(q, RED, () => 0.35)
    )
    rect(q, 115, 72, 10, 12, '#ffcf6b')
    for (let x = 36; x < 204; x++) {
      const lift = Math.round((Math.abs(x - 120) / 84) ** 3 * 9)
      for (let y = 0; y < 7; y++)
        q.set(x, 54 - lift + y, y < 1 ? '#5a4a6e' : '#1a0c18')
      if (x > 41 && x < 199)
        for (let y = 7; y < 15; y++)
          q.shade(x, 54 - lift + y, RED, 0.85 - (y - 7) / 14)
    }
  }
  figure(p, gate, '#1a0c18')
  for (let y = 180; y < 236; y++)
    for (const x of [64, 164]) {
      const s = Math.round(Math.sin(y * 0.9) * 2)
      for (let i = 0; i < 12; i++)
        if (hash(Math.floor(y / 2), x) > 0.25)
          tint(p, x + i + s, y, '#d03631', 0.65 * (1 - (y - 180) / 60))
    }
  // Lanterns hanging from it
  for (const x of [84, 156]) {
    rect(p, x, 94, 1, 10, '#1a0c18')
    figure(
      p,
      q => {
        ellipse(q, x, 113, 8, 10, (u, v, a, b) =>
          b % 4 === 0 ? '#ff9a4a' : u < 0 ? '#fff0b8' : '#ffcf6b'
        )
        rect(q, x - 4, 102, 9, 2, '#1a0c18')
        rect(q, x - 4, 123, 9, 2, '#1a0c18')
      },
      '#5a1a1e'
    )
    glow(p, x, 113, 26, 28, '#ffcf6b', 0.55)
  }
  // The syllables
  const tile = (x, y, kana, k, bright) => {
    if (bright) glow(p, x + 7 * k, y + 8 * k, 20 * k, 20 * k, '#ffd9a0', 0.55)
    figure(
      p,
      q => {
        rect(q, x, y, 9 * k, 11 * k, bright ? '#fff4e2' : '#2a1840')
        rect(q, x, y, 9 * k, 1, bright ? '#ffffff' : '#7a4d86')
        rect(q, x, y + 11 * k - 2, 9 * k, 2, bright ? '#e0b48f' : '#160d2a')
      },
      bright ? '#5a1a1e' : '#0d0718'
    )
    text(p, kana, x + 2 * k, y + 2 * k - 1, bright ? '#c22a2c' : '#f2a08a', {
      scale: k
    })
  }
  tile(108, 104, 'ア', 3, true)
  tile(24, 74, 'イ', 2)
  tile(198, 78, 'ウ', 2)
  tile(14, 116, 'カ', 2)
  tile(208, 122, 'サ', 2)
  tile(88, 12, 'ナ', 2)
  tile(170, 20, 'メ', 2)
  // Blossom
  figure(
    p,
    q => {
      line(q, curve([-4, 18], [30, 22], [62, 48], 40), '#3a1a2c', 4)
      line(q, curve([26, 24], [40, 10], [46, 2], 20), '#3a1a2c', 2)
    },
    null
  )
  for (let i = 0; i < 52; i++) {
    const t = hash(i, 61)
    const x = t * 62 + (hash(i, 62) - 0.5) * 14
    const y = 18 + t * t * 28 + (hash(i, 63) - 0.5) * 24
    ellipse(p, x, y, 2.4, 2.4, (u, v) => (u + v < 0 ? '#ffd9e6' : '#ff9fc0'))
  }
  for (let i = 0; i < 34; i++) {
    const x = hash(i, 71) * 240
    const y = 40 + hash(i, 72) * 180
    rect(p, x, y, 2, 1, i % 2 ? '#ffd9e6' : '#ff9fc0')
  }
}
