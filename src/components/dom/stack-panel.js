// Gear of the skills section: choosing a technology shows where it was used.
// The served HTML already has the first one on and every sentence in it; this
// only moves the `data-on` marks and stirs the fire.
let observer

export default function stackPanel() {
  document.addEventListener('astro:page-load', () => {
    const root = document.querySelector('[data-stack]')
    if (!root) return

    const fire = document.querySelector('[data-fire]')
    const status = root.querySelector('[data-stack-status]')
    const keys = [...root.querySelectorAll('[data-key]')]
    const lit = [...root.querySelectorAll('[data-uses]')]

    // The animation ends by itself, and starts again only if it left the page
    const burn = () => {
      fire.removeAttribute('data-burn')
      void fire.offsetWidth
      fire.setAttribute('data-burn', '')
    }

    root.addEventListener('click', event => {
      const key = event.target.closest('[data-key]')
      if (!key) return
      const id = key.dataset.key
      keys.forEach($key =>
        $key.setAttribute('aria-pressed', String($key === key))
      )
      lit.forEach($item =>
        $item.toggleAttribute(
          'data-on',
          $item.dataset.uses.split(' ').includes(id)
        )
      )
      status.textContent = root.querySelector(
        '[data-note][data-on]'
      ).textContent
      burn()
    })

    if (!('IntersectionObserver' in window)) return
    observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && burn(),
      { threshold: 0.6 }
    )
    observer.observe(fire)
  })
  document.addEventListener('astro:before-swap', () => observer?.disconnect())
}
