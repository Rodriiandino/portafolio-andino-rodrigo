// What a page change needs besides the swap of ClientRouter.

// Faster than this, a line would only flash
const PATIENCE = 150

/** A line on top while the next page takes its time (html[data-loading]). */
const loadingLine = () => {
  let timer
  const done = () => {
    clearTimeout(timer)
    document.documentElement.removeAttribute('data-loading')
  }
  document.addEventListener('astro:before-preparation', () => {
    clearTimeout(timer)
    timer = setTimeout(
      () => document.documentElement.setAttribute('data-loading', ''),
      PATIENCE
    )
  })
  document.addEventListener('astro:after-swap', done)
  document.addEventListener('astro:page-load', done)
}

/** Safari loses track of the scroll when a page change lands on an anchor
    ("back to projects"), and the page does not move until a script scrolls it:
    one pixel there and back. Only there: in Chrome it cuts the smooth scroll. */
const safariScroll = () => {
  if (!/^((?!chrome|chromium|android).)*safari/i.test(navigator.userAgent))
    return
  document.addEventListener('astro:before-swap', event => {
    if (!event.to.hash) return
    event.viewTransition?.finished.finally(() => {
      window.scrollBy({ top: 1, behavior: 'instant' })
      window.scrollBy({ top: -1, behavior: 'instant' })
    })
  })
}

export default function navigation() {
  loadingLine()
  safariScroll()
}
