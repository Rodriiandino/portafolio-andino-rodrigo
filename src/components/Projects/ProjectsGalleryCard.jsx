import './styles/projects-gallery-card.css'
import { IconCode, IconDemo } from '../icons/icons'
import { useTranslations } from '../../i18n/utils'

// Cover srcset, dimensions and `vertical` are computed at build time in
// Projects.astro, so the card renders its final layout before the image loads
export default function ProjectsGalleryCard({
  image,
  image_srcset,
  image_pixel,
  image_sizes,
  image_width,
  image_height,
  vertical,
  image_alt,
  title,
  title_url,
  description,
  link_code,
  link_demo,
  icons,
  highlight,
  archived,
  hidden,
  currentLocale = 'es'
}) {
  const t = useTranslations(currentLocale)

  return (
    <>
      <article
        class={`projects__gallery-item ${highlight ? 'highlight' : ''}${vertical ? ' vertical' : ''}`}
        data-reveal='rise'
        data-tilt=''
        hidden={hidden}
      >
        <img
          src={image}
          srcset={image_srcset}
          sizes={image_sizes}
          width={image_width}
          height={image_height}
          alt={image_alt}
          class={`gallery__img ${image_pixel ? 'classic-only' : ''}`}
          loading='lazy'
          decoding={'async'}
        />
        {image_pixel && (
          <img
            src={image_pixel}
            width='960'
            height='960'
            alt=''
            class='gallery__img pixel-only'
            loading='lazy'
            decoding='async'
          />
        )}
        {archived && (
          <span class='item__badge'>{t('projects.practiceBadge')}</span>
        )}
        <div class='gallery__item-info'>
          <h3 class='item__title'>
            <a href={title_url}>
              {title}
              <svg
                aria-hidden='true'
                focusable='false'
                class='item__title-icon'
                viewBox='0 0 18 18'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  opacity='0.5'
                  d='M5.67514 15.6194L5.32158 15.2659L16.097 4.49043L16.4506 4.84399L5.67514 15.6194Z'
                  stroke='currentColor'
                  stroke-width='1.5'
                  stroke-linecap='round'
                  stroke-linejoin='round'
                ></path>
                <path
                  d='M16.5641 12.8623L16.6274 4.31369L8.0788 4.37701'
                  stroke='currentColor'
                  stroke-width='2'
                  stroke-linecap='round'
                  stroke-linejoin='round'
                ></path>
              </svg>
            </a>
          </h3>
          <p class='item__description'>{description}</p>
          <footer class='item__footer'>
            <div class='footer__links'>
              {link_code && (
                <a
                  href={link_code}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={`${t('aria.codeOf')} ${title} (${t('a11y.newTab')})`}
                >
                  <IconCode className='item__code-icon' /> {t('link.code')}
                </a>
              )}
              {link_demo && (
                <a
                  href={link_demo}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={`${t('aria.demoOf')} ${title} (${t('a11y.newTab')})`}
                >
                  <IconDemo /> {t('link.demo')}
                </a>
              )}
            </div>
            <p class='footer__icons'>{icons}</p>
          </footer>
        </div>
      </article>
    </>
  )
}
