// The made-up example of the reviewer page: each button leads to a state, and
// what belongs to the others is off. Everything is in the HTML from the start
export default function reviewer() {
  document.addEventListener('astro:page-load', () => {
    const root = document.querySelector('[data-review]')
    if (!root) return
    const parts = [...root.querySelectorAll('[data-when]')]
    const verdict = root.querySelector('[data-verdict]')

    root.addEventListener('click', ({ target }) => {
      const state = target.closest('button[data-to]')?.dataset.to
      if (!state) return
      root.dataset.review = state
      for (const part of parts)
        part.toggleAttribute(
          'data-off',
          !part.dataset.when.split(' ').includes(state)
        )
      // The button that was pressed is gone: the focus goes to the answer
      verdict.focus({ preventScroll: true })
    })
  })
}
