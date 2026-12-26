export default function bento() {
  const handleOrbit = () => {
    const $orbit = document.querySelector('[data-orbit]')
    if (!$orbit) return
    const $quote = $orbit.nextElementSibling
    $orbit.addEventListener('click', () => {
      const on = $orbit.getAttribute('aria-pressed') !== 'true'
      $orbit.setAttribute('aria-pressed', String(on))
      $quote.textContent = on ? $quote.dataset.text : ''
    })
  }
  document.addEventListener('astro:page-load', handleOrbit)

  let timeInterval

  const handleClock = () => {
    const $hour = document.getElementById('hour')
    const $day = document.getElementById('day')
    const $date = document.getElementById('date')

    if (!$hour || !$day || !$date) return

    const locale = document.documentElement.lang === 'es' ? 'es-AR' : 'en-US'

    const show = () => {
      const now = new Date()
      // Midnight may come with the page open
      window.__syncMoon()
      $hour.textContent = now.toLocaleTimeString(locale, {
        hour: 'numeric',
        minute: 'numeric',
        hourCycle: 'h12'
      })
      $day.textContent = now.toLocaleDateString(locale, { weekday: 'long' })
      $date.textContent = now.toLocaleDateString(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
      // Machine-readable value: the visible text is localized
      for (const $time of [$hour, $day, $date])
        $time.dateTime = now.toISOString()
    }

    clearInterval(timeInterval)
    show()
    timeInterval = setInterval(show, 10000)
  }

  document.addEventListener('astro:page-load', handleClock)
  // The clock only exists on the home page: stop it before ClientRouter
  // swaps in another page (handleClock restarts it on return)
  document.addEventListener('astro:before-swap', () => {
    clearInterval(timeInterval)
    timeInterval = undefined
  })
}
