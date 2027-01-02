// When the dark theme turns red. It runs in the visitor's browser, with their
// clock: Layout.astro prints this function inside the <head>, so it cannot use
// anything from outside.
// - every night, from 0:00 to 0:59
// - the night of each full moon (20:00 to 5:59)
// - all day on Halloween and on every Friday the 13th
export function isBloodMoon(now) {
  const hour = now.getHours()
  if (hour === 0) return true
  if (now.getMonth() === 9 && now.getDate() === 31) return true
  if (now.getDate() === 13 && now.getDay() === 5) return true
  if (hour >= 6 && hour < 20) return false

  // The midnight in the middle of this night, in days since a full moon of 2000
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  if (hour >= 20) midnight.setDate(midnight.getDate() + 1)
  const days = midnight / 864e5 - 10977.36295
  // Lunar months are not all the same length: the two largest terms of Meeus
  // (Astronomical Algorithms, ch. 49) leave the error under an hour or so
  const month = Math.round(days / 29.530588861)
  const sin = degrees => Math.sin((degrees * Math.PI) / 180)
  const full =
    month * 29.530588861 -
    0.4061 * sin(34.4728 + 385.81693528 * month) +
    0.173 * sin(17.1061 + 29.1053567 * month)
  return Math.abs(days - full) <= 0.5
}
