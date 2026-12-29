// Gear of the skills section. The panel has one view on at a time (`data-view`):
// where a technology was used, the trip of a message through NotChatbot, which
// is the one served open, or what he works with in a program. The last two light
// up their technologies in the list (`data-lit`), and each `data-go` leads to
// the lights of its own. The sentences of the main ones are in the HTML; this
// moves the marks, writes the sentence of the others and stirs the fire.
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
    const opener = root.querySelector('[data-trip-open]')
    const views = [...root.querySelectorAll('[data-view]')]
    const legend = section.querySelector('[data-legend]')

    // The animation ends by itself, and starts again only if it left the page
    const burn = () => {
      fire.removeAttribute('data-burn')
      void fire.offsetWidth
      fire.setAttribute('data-burn', '')
    }

    const show = (view, pressed) => {
      views.forEach($view =>
        $view.toggleAttribute('data-on', $view.dataset.view === view)
      )
      for (const $key of [opener, ...keys])
        $key.setAttribute('aria-pressed', String($key === pressed))
      if (view !== 'where')
        [other, ...lit].forEach($item => $item.removeAttribute('data-on'))
    }

    // What goes with the chosen one, and the line that says why it is lit
    const light = (ids, text) => {
      keys.forEach($key =>
        $key.toggleAttribute('data-lit', ids.includes($key.dataset.key))
      )
      legend.toggleAttribute('data-on', ids.length > 0)
      legend.textContent = text
    }

    const say = ($view, name) => {
      status.textContent = `${name}: ${$view.querySelector('[data-trip-note]').textContent} ${legend.textContent}.`
      burn()
    }

    const openTool = key => {
      const { key: id, name } = key.dataset
      const $view = views.find(({ dataset }) => dataset.view === id)
      show(id, key)
      light(
        [...$view.querySelectorAll('[data-go]')].map(
          ({ dataset }) => dataset.go
        ),
        legend.dataset.tool.replace('{name}', name)
      )
      say($view, name)
    }

    const choose = key => {
      const { key: id, name, text } = key.dataset
      if (views.some(({ dataset }) => dataset.view === id)) return openTool(key)
      show('where', key)
      light([], legend.dataset.pick)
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
        other
          .querySelector('[data-relic]')
          .style.setProperty('--n', key.style.getPropertyValue('--n'))
      }
      status.textContent = text
        ? `${name}: ${text} ${lit
            .filter($item => $item.matches('a[data-on]'))
            .map($item => $item.firstChild.textContent.trim())
            .join(', ')}.`
        : root.querySelector('[data-note][data-on]').textContent
      burn()
    }

    const openTrip = () => {
      show('trip', opener)
      // The first light is his job
      light(
        root.querySelector('a[data-uses]').dataset.uses.split(' '),
        legend.dataset.job
      )
      say(
        views.find(({ dataset }) => dataset.view === 'trip'),
        'NotChatbot'
      )
    }

    const behavior = () =>
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth'

    section.addEventListener('click', event => {
      const stop = event.target.closest('[data-go]')
      const key = stop
        ? keys.find(({ dataset }) => dataset.key === stop.dataset.go)
        : event.target.closest('[data-key]')
      const trip = event.target.closest('[data-trip-open]')
      if (trip) openTrip()
      else if (key) choose(key)
      else return
      // A button of the panel is gone: the focus goes to the same technology
      if (stop && panel.contains(stop)) key.focus({ preventScroll: true })
      // The list is under the panel: what it lights has to be in view
      if (trip || stop || !root.contains(key))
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
