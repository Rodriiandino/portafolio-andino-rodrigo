// Project page: the cover starts full screen and, while the page scrolls, it
// shrinks until it lands exactly on the image viewer next to the text.
//
// The movement belongs to the scroll, never to a clock: it can be stopped,
// slowed down or undone. It only touches `transform` and `opacity`, and where
// the browser has ScrollTimeline it runs outside the main thread; elsewhere
// the same animations are moved by hand from the scroll event.
//
// Without JS or with reduced motion there is no such trip: the cover scrolls
// away with the first screen and the viewer is simply there.

const DESKTOP = '(min-width: 1101px)'
const REDUCED = '(prefers-reduced-motion: reduce)'
const FRAME_RADIUS = 24
// The last stretch of the trip is only the page settling around the cover
const LANDED = 0.92
const FALLBACK_DURATION = 1000

export default function projectStage() {
  let teardown

  const build = main => {
    teardown?.()
    teardown = undefined

    const cover = main.querySelector('[data-cover]')
    const box = main.querySelector('[data-cover-box]')
    const scrim = main.querySelector('[data-cover-scrim]')
    const intro = main.querySelector('[data-hero-content]')
    const details = main.querySelector('[data-details]')
    const viewer = main.querySelector('[data-viewer]')
    const shots = main.querySelector('[data-shots]')
    const thumbs = main.querySelector('[data-thumbs]')

    delete main.dataset.morph
    delete main.dataset.landed
    if (window.matchMedia(REDUCED).matches) return

    const range = details.offsetTop
    if (!range) return

    // Zoomed in, the first screen can be taller than the window: its text must
    // not fade before it has been reached
    const fits = intro.parentElement.offsetHeight <= window.innerHeight + 1
    const tracks = []
    if (fits)
      tracks.push(
        [
          intro,
          [
            { opacity: 1, offset: 0 },
            { opacity: 1, offset: 0.04 },
            { opacity: 0, offset: 0.26 },
            { opacity: 0, offset: 1 }
          ]
        ],
        // What cannot be seen must not take the click meant for what is behind
        [
          intro,
          [
            { pointerEvents: 'auto', offset: 0 },
            { pointerEvents: 'auto', offset: 0.26 },
            { pointerEvents: 'none', offset: 0.27 },
            { pointerEvents: 'none', offset: 1 }
          ]
        ]
      )

    if (window.matchMedia(DESKTOP).matches) {
      main.dataset.morph = ''

      // The viewer sticks to the top of the window when the trip ends, so its
      // position inside the viewer is its final position in the window
      const from = cover.getBoundingClientRect()
      const stage = viewer.getBoundingClientRect()
      const frame = shots.getBoundingClientRect()
      const scale = frame.width / box.offsetWidth
      // From the center of one to the center of the other
      const x =
        frame.left +
        frame.width / 2 -
        (from.left + box.offsetLeft + box.offsetWidth / 2)
      const y =
        frame.top -
        stage.top +
        frame.height / 2 -
        (box.offsetTop + box.offsetHeight / 2)

      // Drawn once at their final size: animating them would repaint
      box.style.setProperty('--cover-radius', `${FRAME_RADIUS / scale}px`)
      box.style.setProperty('--cover-glow', `${64 / scale}px`)

      const landed = `translate(${x}px, ${y}px) scale(${scale})`
      tracks.push(
        [
          box,
          [
            { transform: 'none', offset: 0, easing: 'ease-in-out' },
            { transform: landed, offset: LANDED },
            { transform: landed, offset: 1 }
          ]
        ],
        [
          scrim,
          [
            { opacity: 1, offset: 0 },
            { opacity: 0, offset: 0.6 },
            { opacity: 0, offset: 1 }
          ]
        ],
        // Same image, same place: the viewer takes over from the cover
        [
          cover,
          [
            { opacity: 1, offset: 0 },
            { opacity: 1, offset: 0.999 },
            { opacity: 0, offset: 1 }
          ]
        ],
        [
          shots,
          [
            { opacity: 0, offset: 0 },
            { opacity: 0, offset: 0.998 },
            { opacity: 1, offset: 0.999 },
            { opacity: 1, offset: 1 }
          ]
        ]
      )
      if (thumbs)
        tracks.push([
          thumbs,
          [
            { opacity: 0, offset: 0 },
            { opacity: 0, offset: 0.8 },
            { opacity: 1, offset: 1 }
          ]
        ])
    }

    const animations = tracks.map(([element, keyframes]) =>
      play(element, keyframes, range)
    )

    const manual = animations.filter(animation => !animation.linked)
    let frameRequest = 0
    const seek = () => {
      frameRequest = 0
      const progress = Math.min(Math.max(window.scrollY / range, 0), 1)
      for (const { animation } of manual)
        animation.currentTime = progress * FALLBACK_DURATION
    }
    const onScroll = () => {
      // Once landed, the CSS puts the cover away by itself: it is fixed, and a
      // browser that leaves the last frame half done would show it to the end
      if ('morph' in main.dataset)
        main.toggleAttribute('data-landed', window.scrollY >= range)
      if (manual.length) frameRequest ||= requestAnimationFrame(seek)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    // Going back to its links with the keyboard brings them into view again
    // (not when the browser gives the focus back on returning to the window)
    let left
    const onLeave = () => {
      left = document.activeElement
    }
    const onFocus = event => {
      const returning = event.target === left
      left = undefined
      if (!returning && event.target.matches(':focus-visible'))
        window.scrollTo({ top: 0, behavior: 'instant' })
    }
    if (fits) {
      intro.addEventListener('focusin', onFocus)
      window.addEventListener('blur', onLeave)
    }

    teardown = () => {
      intro.removeEventListener('focusin', onFocus)
      window.removeEventListener('blur', onLeave)
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frameRequest)
      for (const { animation } of animations) animation.cancel()
    }
  }

  let width = 0
  let height = 0
  let style
  const init = () => {
    const main = document.querySelector('[data-project]')
    if (!main) return
    width = window.innerWidth
    height = window.innerHeight
    style = document.documentElement.dataset.style
    build(main)
  }

  // On a phone the address bar changes the height on every scroll: only the
  // width matters there
  let resizeTimer
  const onResize = () => {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(() => {
      const sameHeight =
        window.innerHeight === height || !window.matchMedia(DESKTOP).matches
      // appearance.js announces a change of style as a resize: the cover has
      // another place in each one
      const sameStyle = document.documentElement.dataset.style === style
      if (window.innerWidth !== width || !sameHeight || !sameStyle) init()
    }, 120)
  }

  document.addEventListener('astro:page-load', init)
  window.addEventListener('resize', onResize)
  window.matchMedia(REDUCED).addEventListener('change', init)
  document.addEventListener('astro:before-swap', () => {
    teardown?.()
    teardown = undefined
  })
}

/** Runs the keyframes over the first `range` pixels of scroll. */
function play(element, keyframes, range) {
  if ('ScrollTimeline' in window) {
    const animation = element.animate(keyframes, {
      fill: 'both',
      timeline: new window.ScrollTimeline({
        source: document.documentElement
      }),
      // As text: Chrome ignores CSS.px() here, without an error
      rangeStart: '0px',
      rangeEnd: `${range}px`
    })
    // Without support for ranges it would take the whole page to land
    if (parseFloat(animation.rangeEnd?.offset) === range)
      return { animation, linked: true }
    animation.cancel()
  }
  const animation = element.animate(keyframes, {
    duration: FALLBACK_DURATION,
    fill: 'both'
  })
  animation.pause()
  return { animation, linked: false }
}
