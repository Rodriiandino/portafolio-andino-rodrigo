// Gear of the skills section. The panel has one view on at a time (`data-view`):
// where a technology was used, the trip of a message through NotChatbot, which
// is the one served open, or what he works with in a program. The last two light
// up their technologies in the list (`data-lit`), and each `data-go` leads to
// the lights of its own. The sentences of the main ones are in the HTML; this
// moves the marks, writes the sentence of the others and stirs the fire.
//
// The rest are in the rooms of a tower (`data-room`), lit while something in them
// goes with the chosen one. On small screens the rooms are closed: they open one
// by one, and what there is to say about a technology is said right there.
let observer
const narrow = window.matchMedia('(max-width: 899px)')
const still = window.matchMedia('(prefers-reduced-motion: reduce)')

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

    const rooms = [...section.querySelectorAll('[data-room]')]
    const all = section.querySelector('[data-all]')
    const here = section.querySelector('[data-here]')
    const roomOf = key => key.closest('[data-room]')

    // Runs a change that moves the rooms, and lets them slide from where they
    // were: each one comes out from under the next
    const slide = change => {
      if (!narrow.matches || still.matches) return change()
      const before = rooms.map($room => $room.getBoundingClientRect().top)
      change()
      rooms.forEach(($room, i) => {
        const from = before[i] - $room.getBoundingClientRect().top
        if (Math.abs(from) > 1)
          $room.animate(
            { translate: [`0 ${from}px`, '0 0'] },
            { duration: 380, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
          )
      })
    }

    // A closed room shows its technologies, but they cannot be pressed yet
    const syncRooms = () => {
      for (const $room of rooms) {
        const open = $room.hasAttribute('data-open')
        $room.querySelector('ul').inert = narrow.matches && !open
        $room
          .querySelector('[aria-expanded]')
          .setAttribute('aria-expanded', String(open))
      }
      const close = rooms.every($room => $room.hasAttribute('data-open'))
      if (close !== all.hasAttribute('data-close')) {
        all.toggleAttribute('data-close', close)
        const { textContent } = all
        all.textContent = all.dataset.other
        all.dataset.other = textContent.trim()
      }
    }
    const openRooms = (list, open) => {
      list.forEach($room => $room.toggleAttribute('data-open', open))
      syncRooms()
    }
    syncRooms()
    narrow.onchange = syncRooms

    const stage = root.querySelector('[data-stage]')

    // The animation ends by itself, and starts again only if it left the page
    const burn = () => {
      for (const $item of [fire, stage]) {
        $item.removeAttribute('data-burn')
        void $item.offsetWidth
        $item.setAttribute('data-burn', '')
      }
    }

    // Behind the name of a technology, the room of its area
    const setStage = key => {
      const area = key.dataset.area ?? roomOf(key).dataset.room
      stage.style.setProperty(
        '--i',
        rooms.findIndex(({ dataset }) => dataset.room === area)
      )
    }

    const show = (view, pressed) => {
      views.forEach($view =>
        $view.toggleAttribute('data-on', $view.dataset.view === view)
      )
      for (const $key of [opener, ...keys])
        $key.setAttribute('aria-pressed', String($key === pressed))
      stage.toggleAttribute('data-on', view !== 'trip')
      if (view !== 'trip') setStage(pressed)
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
      const areas = keys
        .filter(
          $key =>
            $key.hasAttribute('data-lit') ||
            $key.getAttribute('aria-pressed') === 'true'
        )
        .map($key => $key.dataset.area ?? roomOf($key).dataset.room)
      rooms.forEach($room =>
        $room.toggleAttribute('data-lit', areas.includes($room.dataset.room))
      )
    }

    // The sentence of a technology, in its room
    const sayHere = (key, text) => {
      here.hidden = !key
      if (!key) return
      here.firstElementChild.textContent = text
      roomOf(key).append(here)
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

    const behavior = () => (still.matches ? 'instant' : 'smooth')
    const toPanel = () =>
      panel.scrollIntoView({ block: 'nearest', behavior: behavior() })

    section.addEventListener('click', event => {
      const { target } = event
      if (target.closest('[data-see]')) return toPanel()
      if (target.closest('[data-all]'))
        return slide(() => openRooms(rooms, !all.hasAttribute('data-close')))
      if (target.closest('.room__open')) {
        const $room = roomOf(target)
        return slide(() => openRooms([$room], !$room.hasAttribute('data-open')))
      }
      const stop = event.target.closest('[data-go]')
      const key = stop
        ? keys.find(({ dataset }) => dataset.key === stop.dataset.go)
        : event.target.closest('[data-key]')
      const trip = event.target.closest('[data-trip-open]')
      if (trip) openTrip()
      else if (key) choose(key)
      else return
      // On small screens, one of a room is told there; the rest, in the panel
      const inRoom = key && !root.contains(key)
      if (stop && inRoom) openRooms([roomOf(key)], true)
      const told = narrow.matches && inRoom && !stop
      slide(() =>
        sayHere(
          told && key,
          told &&
            (key.dataset.text ??
              panel.querySelector(`[data-on] [data-trip-note]`)?.textContent)
        )
      )
      // A button of the panel is gone: the focus goes to the same technology
      if (stop && panel.contains(stop)) key.focus({ preventScroll: true })
      // The list is under the panel, and on small screens so are the nine: what
      // it lights has to be in view
      if (!told && (trip || stop || inRoom || narrow.matches)) toPanel()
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
        if (roomOf(key)) openRooms([roomOf(key)], true)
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
