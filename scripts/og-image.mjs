// Draws the picture shown when someone shares the site (1200x630, one per
// language) from the current name, role and stack, so it never falls behind the
// profile. Run it after changing bento.title, bento.subtitle or the photo.
//
// It also turns the cover of every project into its own (public/projects/<dir>/
// og.jpg): whole, over itself out of focus, since some covers are tall.
//
// Usage: npm run og        writes public/og-image.jpg and og-image-en.jpg
// CHROME_PATH and CHROME_ARGS: see scripts/lib/chrome.mjs.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import projects from '../src/data/projects_es.json' with { type: 'json' }
import { launchChrome, sleep } from './lib/chrome.mjs'
import { skillsData } from '../src/data/skills.js'
import { ui } from '../src/i18n/ui.js'

const OUTPUT = { es: 'public/og-image.jpg', en: 'public/og-image-en.jpg' }
const STACK = [
  'TypeScript',
  'React',
  'Next.js',
  'Java',
  'Spring Boot',
  'Convex'
]
const HOST = 'portafolio-andino-rodrigo.vercel.app'

const root = new URL('../', import.meta.url)
const dataUrl = (path, type) =>
  `data:${type};base64,${readFileSync(new URL(path, root)).toString('base64')}`

const font = dataUrl(
  'node_modules/@fontsource-variable/onest/files/onest-latin-wght-normal.woff2',
  'font/woff2'
)
const photo = dataUrl('src/assets/main/bento-img.webp', 'image/webp')
const icons = Object.values(skillsData)
  .flat()
  .filter(skill => STACK.includes(skill.name))
  .map(skill => skill.icon)
  .join('')

const SIZE = { width: 1200, height: 630 }
const MARGIN = 30
for (const { images } of projects) {
  const cover = fileURLToPath(new URL(`src/assets${images[0].src}`, root))
  const { data: picture, info } = await sharp(cover)
    .resize(SIZE.width - 2 * MARGIN, SIZE.height - 2 * MARGIN, {
      fit: 'inside'
    })
    .png()
    .toBuffer({ resolveWithObject: true })
  const corners = Buffer.from(
    `<svg width="${info.width}" height="${info.height}"><rect width="100%" height="100%" rx="22"/></svg>`
  )
  const front = await sharp(picture)
    .composite([{ input: corners, blend: 'dest-in' }])
    .png()
    .toBuffer()
  const file = `public${images[0].src.replace(/[^/]+$/, 'og.jpg')}`
  const { size } = await sharp(cover)
    .resize(SIZE)
    .blur(28)
    .modulate({ brightness: 0.55 })
    .composite([{ input: front }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(fileURLToPath(new URL(file, root)))
  console.log(`og-image: ${file} (${Math.round(size / 1024)} KB)`)
}

// Literal colors: the values of the dark theme in Layout.astro
const html = locale => `<!doctype html><html lang="${locale}"><style>
  @font-face { font-family: Onest; src: url(${font}); font-weight: 100 900 }
  * { box-sizing: border-box; margin: 0 }
  body { width: 1200px; height: 630px; padding: 40px; display: grid;
    grid-template-columns: 1fr 390px; gap: 28px; font-family: Onest;
    color: #f3f4f6; background: #1f2937 }
  div { border-radius: 36px; overflow: hidden;
    background: linear-gradient(180deg, #06283d 33%, #181823);
    box-shadow: 0 0 0 5px #1f2937, 0 8px 22px 4px #a6d1e640 }
  .text { padding: 48px; display: flex; flex-direction: column;
    justify-content: center; gap: 26px }
  h1 { font-size: 66px; line-height: 1.05; font-weight: 800;
    text-transform: uppercase }
  p { font-size: 35px; line-height: 1.25; font-weight: 600; color: #a6d1e6 }
  .icons { display: flex; gap: 20px }
  .icons svg { width: 54px; height: 54px }
  small { font-size: 23px; font-weight: 500; opacity: .85 }
  img { width: 100%; height: 100%; object-fit: cover; object-position: top;
    display: block }
</style><body>
  <div class="text">
    <h1>${ui[locale]['bento.title']}</h1>
    <p>${ui[locale]['bento.subtitle']}</p>
    <span class="icons">${icons}</span>
    <small>${HOST}</small>
  </div>
  <div><img src="${photo}"></div>
</body></html>`

const browser = await launchChrome()
try {
  await browser.viewport(1200, 630)
  for (const [locale, file] of Object.entries(OUTPUT)) {
    await browser.evaluate(
      `document.open(); document.write(${JSON.stringify(html(locale))}); document.close()`
    )
    await browser.evaluate('document.fonts.ready.then(() => true)')
    await sleep(300)
    const { data } = await browser.send('Page.captureScreenshot', {
      format: 'jpeg',
      quality: 86
    })
    writeFileSync(new URL(file, root), Buffer.from(data, 'base64'))
    console.log(
      `og-image: ${file} (${Math.round((data.length * 0.75) / 1024)} KB)`
    )
  }
} finally {
  await browser.close()
}
