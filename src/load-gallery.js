import PhotoSwipeLightbox from 'photoswipe/lightbox'
import 'photoswipe/style.css'
import { useTranslations } from './i18n/utils'

// Imported only by the project page (page/Project.astro), so PhotoSwipe's CSS
// and lightbox code are not shipped to the home page.
let lightbox = null

function initGallery() {
  // Drop the instance from the previous page so clicks never open two
  // lightboxes, and do nothing on pages without a gallery
  lightbox?.destroy()
  lightbox = null
  if (!document.querySelector('#my-gallery')) return

  // Localized titles/labels for the lightbox controls (PhotoSwipe defaults to English)
  const t = useTranslations(document.documentElement.lang || 'es')

  lightbox = new PhotoSwipeLightbox({
    gallery: '#my-gallery',
    children: 'a',
    // It would go back to the first image opened, which may be hidden by now
    returnFocus: false,
    pswpModule: () => import('photoswipe'),
    closeTitle: t('gallery.close'),
    zoomTitle: t('gallery.zoom'),
    arrowPrevTitle: t('gallery.prev'),
    arrowNextTitle: t('gallery.next'),
    errorMsg: t('gallery.error')
  })

  // Each picture is there twice, one per style: it grows from the one on screen
  const onScreen = ({ element }) =>
    [...(element?.querySelectorAll('img') ?? [])].find(image =>
      image.checkVisibility()
    )
  lightbox.addFilter('thumbEl', (thumb, data) => onScreen(data) ?? thumb)
  lightbox.addFilter(
    'placeholderSrc',
    (src, { data }) => onScreen(data)?.currentSrc || src
  )

  lightbox.on('uiRegister', function () {
    lightbox.pswp.ui.registerElement({
      name: 'download-button',
      order: 8,
      isButton: true,
      tagName: 'a',
      title: t('gallery.download'),

      // SVG with outline
      html: {
        isCustomSVG: true,
        inner:
          '<path d="M20.5 14.3 17.1 18V10h-2.2v7.9l-3.4-3.6L10 16l6 6.1 6-6.1ZM23 23H9v2h14Z" id="pswp__icn-download"/>',
        outlineID: 'pswp__icn-download'
      },

      onInit: (el, pswp) => {
        el.setAttribute('download', '')
        el.setAttribute('target', '_blank')
        el.setAttribute('rel', 'noopener')

        pswp.on('change', () => {
          el.href = pswp.currSlide.data.src
        })
      }
    })
  })

  // The page follows the lightbox, so closing it lands on the same image
  let current = 0
  lightbox.on('change', () => {
    current = lightbox.pswp.currIndex
    document.dispatchEvent(
      new CustomEvent('gallery:change', { detail: current })
    )
  })
  lightbox.on('destroy', () => {
    document
      .querySelectorAll('#my-gallery > a')
      [current]?.focus({ preventScroll: true })
  })

  // PhotoSwipe leaves the dialog without a name and describes its parts in
  // English
  lightbox.on('afterInit', () => {
    const { element } = lightbox.pswp
    element.setAttribute('aria-label', t('gallery.label'))
    element.querySelector('.pswp__counter')?.setAttribute('role', 'status')
    for (const role of ['carousel', 'slide'])
      element
        .querySelectorAll(`[aria-roledescription="${role}"]`)
        .forEach(part =>
          part.setAttribute('aria-roledescription', t(`gallery.${role}`))
        )
  })

  lightbox.init()
}

// astro:page-load also fires on the first load (after module scripts run), and
// ClientRouter awaits this module before dispatching it on navigations, so the
// listener alone covers every case
document.addEventListener('astro:page-load', initGallery)
