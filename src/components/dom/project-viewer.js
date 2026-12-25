// Images of the project page. One list, two behaviours, decided by the CSS:
// - Wide windows: a stack with one visible image, chosen with the thumbnails.
//   Until someone chooses, it follows the section being read.
// - Phones and tablets: a strip that is swiped, with the browser's own scroll.

const DESKTOP = '(min-width: 1101px)'
const REDUCED = '(prefers-reduced-motion: reduce)'

export default function projectViewer() {
  let controller
  let observers = []

  const stop = () => {
    controller?.abort()
    observers.forEach(observer => observer.disconnect())
    observers = []
  }

  const init = () => {
    stop()
    const strip = document.querySelector('[data-shots]')
    if (!strip) return

    const shots = [...strip.children]
    if (shots.length < 2) return
    const thumbs = [...document.querySelectorAll('[data-thumbs] button')]
    const marks = [...document.querySelectorAll('[data-marks] i')]
    const isDesktop = () => window.matchMedia(DESKTOP).matches

    controller = new AbortController()
    const { signal } = controller
    let chosen = false

    const activate = index => {
      shots.forEach((shot, i) =>
        shot.toggleAttribute('data-active', i === index)
      )
      thumbs.forEach((thumb, i) =>
        thumb.setAttribute('aria-pressed', String(i === index))
      )
      marks.forEach((mark, i) =>
        mark.toggleAttribute('data-active', i === index)
      )
    }

    thumbs.forEach((thumb, index) =>
      thumb.addEventListener(
        'click',
        () => {
          chosen = true
          activate(index)
        },
        { signal }
      )
    )

    // The lightbox moved to another image: be there when it closes
    document.addEventListener(
      'gallery:change',
      event => {
        chosen = true
        activate(event.detail)
        if (!isDesktop())
          strip.scrollTo({
            left: shots[event.detail].offsetLeft - strip.offsetLeft,
            behavior: 'instant'
          })
      },
      { signal }
    )

    // Strip: the image closest to the center; at the ends, the first or last,
    // which may not reach it
    let request = 0
    const locate = () => {
      request = 0
      if (isDesktop()) return
      const { scrollLeft, scrollWidth, clientWidth } = strip
      if (scrollLeft <= 1) return activate(0)
      if (scrollLeft >= scrollWidth - clientWidth - 1)
        return activate(shots.length - 1)
      const center = strip.getBoundingClientRect().left + clientWidth / 2
      const distances = shots.map(shot => {
        const { left, width } = shot.getBoundingClientRect()
        return Math.abs(left + width / 2 - center)
      })
      activate(distances.indexOf(Math.min(...distances)))
    }
    const onMove = () => {
      request ||= requestAnimationFrame(locate)
    }
    strip.addEventListener('scroll', onMove, { passive: true, signal })
    window.addEventListener('resize', onMove, { signal })
    onMove()

    if (window.matchMedia(REDUCED).matches) return
    const hero = document.querySelector('.hero')
    // A thin line in the upper third of the window: one section at a time, and
    // the first one while the cover lands on the first image
    const reading = new IntersectionObserver(
      entries => {
        // The image with the keyboard focus cannot be hidden
        if (!isDesktop() || strip.querySelector(':focus-visible')) return
        const entry = entries.find(({ isIntersecting }) => isIntersecting)
        // Back at the cover, which will land on the first image again
        if (entry?.target === hero) {
          chosen = false
          activate(0)
        } else if (entry && !chosen)
          activate(Number(entry.target.dataset.shot) % shots.length)
      },
      { rootMargin: '-30% 0px -70% 0px' }
    )
    for (const part of [hero, ...document.querySelectorAll('[data-shot]')])
      reading.observe(part)
    observers.push(reading)
  }

  document.addEventListener('astro:page-load', init)
  document.addEventListener('astro:before-swap', stop)
}
