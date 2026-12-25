// Panel of the skills section: choosing a technology lights up where it was
// used. The served HTML already has the first one on and every sentence in it;
// this only moves the `data-on` marks.

// The lamp test runs once per visit, not every time the home is opened again
let tested = false
let observer

export default function stackPanel() {
  document.addEventListener('astro:page-load', () => {
    const root = document.querySelector('[data-stack]')
    if (!root) return

    const panel = root.querySelector('[data-stack-panel]')
    const status = root.querySelector('[data-stack-status]')
    const keys = [...root.querySelectorAll('[data-key]')]
    const lit = [...root.querySelectorAll('[data-uses]')]

    root.addEventListener('click', event => {
      const key = event.target.closest('[data-key]')
      if (!key) return
      const id = key.dataset.key
      tested = true
      panel.removeAttribute('data-test')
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
    })

    if (tested || !('IntersectionObserver' in window)) return
    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        if (tested) return
        tested = true
        panel.setAttribute('data-test', '')
      },
      { threshold: 0.6 }
    )
    observer.observe(panel)
  })
  document.addEventListener('astro:before-swap', () => observer?.disconnect())
}
