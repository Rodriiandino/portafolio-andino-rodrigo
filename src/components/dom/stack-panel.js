// Gear of the skills section: choosing a technology shows where it was used.
// The served HTML already has the first one on and the sentences of the main
// ones; this moves the `data-on` marks, writes the sentence of the others and
// stirs the fire.
let observer

export default function stackPanel() {
  document.addEventListener('astro:page-load', () => {
    const root = document.querySelector('[data-stack]')
    if (!root) return

    const fire = document.querySelector('[data-fire]')
    const status = root.querySelector('[data-stack-status]')
    const panel = root.querySelector('[data-stack-panel]')
    const other = root.querySelector('[data-other]')
    // The nine main ones and the list under the panel
    const section = root.closest('section')
    const keys = [...section.querySelectorAll('[data-key]')]
    const lit = [...root.querySelectorAll('[data-uses]')]

    // The animation ends by itself, and starts again only if it left the page
    const burn = () => {
      fire.removeAttribute('data-burn')
      void fire.offsetWidth
      fire.setAttribute('data-burn', '')
    }

    const choose = key => {
      const { key: id, name, text } = key.dataset
      keys.forEach($key =>
        $key.setAttribute('aria-pressed', String($key === key))
      )
      lit.forEach($item =>
        $item.toggleAttribute(
          'data-on',
          $item.dataset.uses.split(' ').includes(id)
        )
      )
      other.toggleAttribute('data-on', Boolean(text))
      if (text) {
        other.querySelector('strong').textContent = name
        other.querySelector('span > span').textContent = text
      }
      status.textContent = text
        ? `${name}: ${text} ${lit
            .filter($item => $item.matches('a[data-on]'))
            .map($item => $item.firstChild.textContent.trim())
            .join(', ')}.`
        : root.querySelector('[data-note][data-on]').textContent
      burn()
    }

    const behavior = () =>
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth'

    section.addEventListener('click', event => {
      const key = event.target.closest('[data-key]')
      if (!key) return
      choose(key)
      // The list is under the panel: what it lights has to be in view
      if (key.dataset.text)
        panel.scrollIntoView({ block: 'nearest', behavior: behavior() })
    })

    // The icons of "My stack", at the top of the page, open their own here.
    // Without JS they are plain links to this section
    for (const link of document.querySelectorAll('[data-tech]'))
      link.addEventListener('click', event => {
        const key = keys.find(
          ({ dataset }) => dataset.name === link.dataset.tech
        )
        if (!key) return
        event.preventDefault()
        choose(key)
        root.scrollIntoView({ behavior: behavior() })
        key.focus({ preventScroll: true })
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
