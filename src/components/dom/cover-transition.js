// Opening a project makes its picture grow into the cover of the page: from a
// card of the gallery or from "to be continued" at the end of another project.
// The browser needs one element with the name on each side, so the picture gets
// it only when its own link is followed.

const NAME = 'project-cover'
const LINKS = '.item__title a, .next__link'
const HOLDERS = '.projects__gallery-item, [data-next-project]'

export default function coverTransition() {
  let picture
  document.addEventListener('astro:before-preparation', event => {
    document
      .querySelector('[data-cover-box]')
      ?.style.setProperty('view-transition-name', 'none')

    // Two links followed in a row: only the last one keeps the name
    picture?.style.removeProperty('view-transition-name')
    picture = event.sourceElement
      ?.closest?.(LINKS)
      ?.closest(HOLDERS)
      ?.querySelector('img')
    picture?.style.setProperty('view-transition-name', NAME)
  })
}
