// The way over Experience (Way.astro). Its links go to an item of the list: on
// small screens the details of that item are folded, so it also unfolds them.
//
// Where the world does not fit, it goes by sideways as the page scrolls, and in
// the pixel style the traveler walks it. As soon as someone moves it by hand it
// is theirs: the page does not touch it again. With reduced motion it only moves
// by hand.
import { at, places } from '../../data/way.js'

const REDUCED = '(prefers-reduced-motion: reduce)'
// The traveler: from the school to the door of today, in drawn pixels
const FROM = 57
const TO = at(places.at(-1).from) - 20
const STRIDE = 3

export default function way() {
  let controller
  document.addEventListener('astro:page-load', () => {
    const section = document.querySelector('#experience')
    const world = section?.querySelector('[data-way]')
    if (!world) return
    controller = new AbortController()
    const { signal } = controller

    section.addEventListener(
      'click',
      event => {
        const link = event.target.closest('.way a')
        if (!link) return
        const item = document.getElementById(link.hash.slice(1))
        item?.querySelector('details')?.setAttribute('open', '')
      },
      { signal }
    )

    const room = () => world.scrollWidth - world.clientWidth
    let frame = 0
    let placed = 0
    let taken = false

    const follow = () => {
      frame = 0
      if (taken || room() < 1 || window.matchMedia(REDUCED).matches) return
      // From when it is all in sight until it starts to leave
      const { top, height } = world.getBoundingClientRect()
      const start = window.innerHeight - height - 72
      const end = Math.min(72, start - 160)
      const progress = Math.min(Math.max((start - top) / (start - end), 0), 1)
      world.scrollLeft = progress * room()
      placed = world.scrollLeft
    }
    const walk = () => {
      if (Math.abs(world.scrollLeft - placed) > 2) taken = true
      const x = Math.round(FROM + ((TO - FROM) * world.scrollLeft) / room())
      world.style.setProperty('--x', x)
      world.style.setProperty('--step', Math.floor(x / STRIDE) % 2)
    }

    // Only while it is on the screen
    const onScroll = () => (frame ||= requestAnimationFrame(follow))
    const observer = new IntersectionObserver(([entry]) => {
      window.removeEventListener('scroll', onScroll)
      if (!entry.isIntersecting) return
      window.addEventListener('scroll', onScroll, { passive: true, signal })
      onScroll()
    })
    observer.observe(world)
    world.addEventListener('scroll', walk, { passive: true, signal })
    if (room() > 0) walk()

    signal.addEventListener('abort', () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    })
  })
  document.addEventListener('astro:before-swap', () => controller?.abort())
}
