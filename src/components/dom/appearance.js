// Panel of the sun/moon button (Appearance.astro): light or dark, classic or
// pixel. The choice is painted before the first frame by the inline script of
// Layout.astro; this only changes it and remembers it.
const THEME_KEY = 'darkMode-portafolio-andino'
const STYLE_KEY = 'estilo-portafolio-andino'

const store = (key, value) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Private windows: the choice lasts as long as the page
  }
}

const apply = {
  theme(value) {
    const $html = document.documentElement
    $html.classList.toggle('dark', value === 'dark')
    $html.setAttribute('data-theme', value)
    store(THEME_KEY, String(value === 'dark'))
  },
  style(value) {
    const $html = document.documentElement
    if (value === 'pixel') $html.dataset.style = 'pixel'
    else delete $html.dataset.style
    store(STYLE_KEY, value)
  }
}

// The bar of the browser takes the color of the page
const syncBrowserBar = () => {
  const color = getComputedStyle(document.body).backgroundColor
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach($meta => $meta.setAttribute('content', color))
}

// Where the panel opens: next to the button that was pressed
const place = ($panel, $button) => {
  const { top, bottom, right } = $button.getBoundingClientRect()
  const { clientWidth, clientHeight } = document.documentElement
  const above = top > clientHeight / 2
  $panel.dataset.side = above ? 'bottom' : 'top'
  $panel.style.setProperty(
    '--edge',
    `${Math.round(above ? clientHeight - top + 14 : bottom + 10)}px`
  )
  $panel.style.setProperty('--right', `${Math.round(clientWidth - right)}px`)
}

export default function appearance() {
  const handleAppearance = () => {
    syncBrowserBar()
    const $panel = document.getElementById('appearance')
    if (!$panel) return
    const $html = document.documentElement
    let $origin

    const syncPanel = () => {
      const now = {
        theme: $html.dataset.theme,
        style: $html.dataset.style ?? 'classic'
      }
      $panel.querySelectorAll('input').forEach($input => {
        $input.checked = now[$input.name] === $input.value
      })
    }

    document.querySelectorAll('[data-appearance]').forEach($button =>
      $button.addEventListener('click', () => {
        $origin = $button
        place($panel, $button)
        syncPanel()
      })
    )

    $panel.addEventListener('change', ({ target }) => {
      const change = () => {
        apply[target.name](target.value)
        window.__syncMoon()
        syncBrowserBar()
        // The titles change size: whatever measured the page does it again
        window.dispatchEvent(new Event('resize'))
      }
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches
      if (still || !document.startViewTransition || !$origin) return change()

      const { left, top, width, height } = $origin.getBoundingClientRect()
      $html.style.setProperty('--switch-x', `${left + width / 2}px`)
      $html.style.setProperty('--switch-y', `${top + height / 2}px`)
      $html.dataset.switching =
        target.name === 'style'
          ? target.value
          : $html.dataset.style || 'classic'
      document
        .startViewTransition(change)
        .finished.finally(() => delete $html.dataset.switching)
    })
  }

  document.addEventListener('astro:page-load', handleAppearance)
}
