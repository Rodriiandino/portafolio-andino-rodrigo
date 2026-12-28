// Cards that lean towards the mouse: `data-tilt` on the element, and the script
// writes --tilt-x and --tilt-y, that its CSS uses. One listener for the whole
// page, only with a mouse and never with reduced motion. In the pixel style it
// jumps from degree to degree, like the frames of a sprite.

const MAX_DEGREES = 3
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

export default function tilt() {
  let card
  let box

  const release = () => {
    card?.removeAttribute('data-tilting')
    card?.style.removeProperty('--tilt-x')
    card?.style.removeProperty('--tilt-y')
    card = undefined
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
        // Read once per visit, before it leans
        box = card.getBoundingClientRect()
        card.setAttribute('data-tilting', '')
      }
      if (!card) return
      const x = (clientX - box.left) / box.width - 0.5
      const y = (clientY - box.top) / box.height - 0.5
      const digits = document.documentElement.dataset.style === 'pixel' ? 0 : 2
      const degrees = value => `${(value * 2 * MAX_DEGREES).toFixed(digits)}deg`
      card.style.setProperty('--tilt-y', degrees(x))
      card.style.setProperty('--tilt-x', degrees(-y))
    },
    { passive: true }
  )
  document.documentElement.addEventListener('pointerleave', release)
  // Under a still mouse, the page moves and the box is another one
  document.addEventListener('scroll', release, { passive: true })
  document.addEventListener('astro:before-preparation', release)
}
