// Cards that lean towards the mouse: `data-tilt` on the element. One listener
// for the whole page, only with a mouse and never with reduced motion.
//
// The mouse only says where to; a single loop takes each card there, once per
// frame, and stops when all of them are at rest. A CSS transition would start
// again with every move of the mouse, always late and never at full speed.

const MAX_DEGREES = 3
// How long it takes to cover most of the way, in ms
const EASE = 70
const AT_REST = 0.01
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

export default function tilt() {
  // Every card in motion: the one under the mouse and those that go back
  const moving = new Map()
  let card
  let box
  let request = 0
  let last = 0

  const settle = element => {
    element.style.removeProperty('transform')
    element.style.removeProperty('will-change')
    moving.delete(element)
  }

  const frame = now => {
    // After a pause, as if it were the next frame
    const step = 1 - Math.exp(-Math.min(now - last, 50) / EASE)
    last = now
    let busy = false
    for (const [element, lean] of moving) {
      const [x, y] = [lean.toX - lean.x, lean.toY - lean.y]
      const arrived = Math.abs(x) + Math.abs(y) < AT_REST
      lean.x += arrived ? x : x * step
      lean.y += arrived ? y : y * step
      if (arrived && element !== card) {
        settle(element)
        continue
      }
      element.style.transform = `perspective(1000px) rotateX(${lean.x.toFixed(3)}deg) rotateY(${lean.y.toFixed(3)}deg)`
      busy ||= !arrived
    }
    request = busy ? requestAnimationFrame(frame) : 0
  }

  const start = () => {
    if (request) return
    last = performance.now()
    request = requestAnimationFrame(frame)
  }

  const release = () => {
    if (!card) return
    Object.assign(moving.get(card), { toX: 0, toY: 0 })
    card = undefined
    start()
  }

  document.addEventListener(
    'pointermove',
    ({ target, pointerType, clientX, clientY }) => {
      const still = pointerType !== 'mouse' || reduced.matches
      const over = still ? null : target.closest?.('[data-tilt]')
      if (over !== card) {
        release()
        if (!over) return
        card = over
        // Read once per visit
        box = card.getBoundingClientRect()
        // Its own layer while it moves: it is drawn once, and then only turned
        card.style.willChange = 'transform'
        if (!moving.has(card)) moving.set(card, { x: 0, y: 0 })
      }
      if (!card) return
      const x = (clientX - box.left) / box.width - 0.5
      const y = (clientY - box.top) / box.height - 0.5
      Object.assign(moving.get(card), {
        toX: -y * 2 * MAX_DEGREES,
        toY: x * 2 * MAX_DEGREES
      })
      start()
    },
    { passive: true }
  )
  document.documentElement.addEventListener('pointerleave', release)
  // Under a still mouse, the page moves and the box is another one
  document.addEventListener('scroll', release, { passive: true })
  // The picture of the page that leaves is taken with everything in its place
  document.addEventListener('astro:before-preparation', () => {
    cancelAnimationFrame(request)
    request = 0
    card = undefined
    for (const element of moving.keys()) settle(element)
  })
}
