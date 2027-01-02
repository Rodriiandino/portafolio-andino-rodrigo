// Opening a project makes its picture grow into the cover of the page: from a
// card of the gallery or from "to be continued" at the end of another project.
// The browser needs one element with the name on each side, so the picture gets
// it only when its own link is followed.

const NAME = 'project-cover'
const LINKS = '.item__title a, .next__link'
const HOLDERS = '.projects__gallery-item, [data-next-project]'
// Longer than this and waiting is worse than seeing it arrive
const PATIENCE = 700

export default function coverTransition() {
  let picture
  document.addEventListener('astro:before-preparation', event => {
    document
      .querySelector('[data-cover-box]')
      ?.style.setProperty('view-transition-name', 'none')

    // Two links followed in a row: only the last one keeps the name
    picture?.style.removeProperty('view-transition-name')
    // Each one is there twice, one per style
    picture = [
      ...(event.sourceElement
        ?.closest?.(LINKS)
        ?.closest(HOLDERS)
        ?.querySelectorAll('img') ?? [])
    ].find(image => image.checkVisibility())
    picture?.style.setProperty('view-transition-name', NAME)

    // The page changes when its cover can be painted, not before: otherwise the
    // picture grows into an empty box and appears later
    const load = event.loader
    const from = picture?.currentSrc
    event.loader = async () => {
      await load()
      await prepareCover(event.newDocument, from)
    }
  })
}

async function prepareCover(page, from) {
  const box = page.querySelector('[data-cover-box]')
  if (!box) return
  // Behind it, the picture that was followed, already downloaded: a slow
  // connection shows it until the large one arrives
  if (from) box.style.background = `url("${from}") center / cover`

  const pixel = document.documentElement.dataset.style === 'pixel'
  const cover =
    (pixel && box.querySelector('.pixel-only')) || box.querySelector('img')
  const image = new Image()
  image.sizes = cover.sizes
  image.srcset = cover.srcset
  image.src = cover.getAttribute('src')
  await Promise.race([
    image.decode().catch(() => {}),
    new Promise(done => setTimeout(done, PATIENCE))
  ])
}
