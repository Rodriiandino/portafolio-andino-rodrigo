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

  // What time it is where Rodrigo is, and how far from the visitor's. Argentina
  // has no daylight saving: always three hours behind UTC
  const ZONE = 'America/Argentina/Buenos_Aires'
  const ZONE_MINUTES = 180
  const [SUNRISE, SUNSET] = [6.5, 19.5]

  const handleClock = () => {
    const $clock = document.querySelector('[data-clock]')
    if (!$clock) return

    const locale = document.documentElement.lang === 'es' ? 'es-AR' : 'en-US'
    const $lights = document.querySelectorAll('[data-light]')

    const show = () => {
      const now = new Date()
      // Midnight may come with the page open
      window.__syncMoon()
      const ahead = (now.getTimezoneOffset() - ZONE_MINUTES) / 60
      const { same, ahead: more, behind: less } = $clock.dataset
      $clock.textContent = (!ahead ? same : ahead > 0 ? more : less)
        .replace(
          '{time}',
          now.toLocaleTimeString(locale, {
            hour: 'numeric',
            minute: 'numeric',
            hourCycle: 'h12',
            timeZone: ZONE
          })
        )
        .replace('{n}', Math.abs(ahead).toLocaleString(locale))

      const hour = (now.getTime() / 36e5 - ZONE_MINUTES / 60) % 24
      const day = hour >= SUNRISE && hour < SUNSET
      const length = SUNSET - SUNRISE
      const at = day
        ? (hour - SUNRISE) / length
        : ((hour - SUNSET + 24) % 24) / (24 - length)
      for (const $light of $lights) {
        $light.hidden = ($light.dataset.light === 'sun') !== day
        $light.style.setProperty('--at', at.toFixed(3))
        $light.style.setProperty('--low', Math.abs(at * 2 - 1).toFixed(3))
      }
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
