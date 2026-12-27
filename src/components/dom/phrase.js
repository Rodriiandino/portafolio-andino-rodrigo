// Panels of the verbs in the phrase of the bento (Phrase.astro). The browser
// opens and closes them; this puts each one next to its word, and does what the
// ones about the site itself offer.
import { choose } from './appearance.js'

const GAP = 10

// Over or under the whole phrase, so the other verbs stay in reach, and centered
// on the chosen one as far as the window allows
const place = ($room, $verb) => {
  const { top, bottom } = $verb.closest('p').getBoundingClientRect()
  const { left, width } = $verb.getBoundingClientRect()
  const { clientWidth, clientHeight } = document.documentElement
  const above = top > clientHeight - bottom
  // Still closed: its size is the one of the styles (--width)
  const room = $room.offsetWidth || Math.min(328, clientWidth - 32)
  const start = left + width / 2 - room / 2
  $room.dataset.side = above ? 'top' : 'bottom'
  $room.style.setProperty(
    '--top',
    `${Math.round(scrollY + (above ? top - GAP : bottom + GAP))}px`
  )
  $room.style.setProperty(
    '--left',
    `${Math.round(Math.max(16, Math.min(start, clientWidth - room - 16)))}px`
  )
}

export default function phrase() {
  let $room
  let $verb
  const update = () => $room && place($room, $verb)

  document.addEventListener('astro:page-load', () => {
    $room = undefined
    for (const $button of document.querySelectorAll(
      '[popovertarget^="phrase-"]'
    )) {
      const $panel = document.getElementById(
        $button.getAttribute('popovertarget')
      )
      $panel.addEventListener('beforetoggle', ({ newState }) => {
        const open = newState === 'open'
        $button.toggleAttribute('data-open', open)
        if (open) {
          $room = $panel
          $verb = $button
          update()
        } else if ($room === $panel) $room = undefined
      })
      $panel.addEventListener('click', ({ target }) => {
        if (target.closest('a')) return $panel.hidePopover()
        const $switch = target.closest('[data-switch]')
        if (!$switch) return
        const { style, theme } = document.documentElement.dataset
        if ($switch.dataset.switch === 'style')
          choose('style', style === 'pixel' ? 'classic' : 'pixel', $switch)
        else choose('theme', theme === 'dark' ? 'light' : 'dark', $switch)
      })
    }
  })
  // Also sent by a change of style, which moves the words
  window.addEventListener('resize', update)
}
