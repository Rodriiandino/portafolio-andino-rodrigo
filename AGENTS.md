# AGENTS.md

Portafolio personal de **Rodrigo Agustín Andino** (Licenciado en Informática, Tech Lead, Argentina).
Sitio estático bilingüe (es/en) hecho con Astro 7 + islas de Preact, desplegado en Vercel.

- Producción: https://portafolio-andino-rodrigo.vercel.app
- Repo: https://github.com/Rodriiandino/portafolio-andino-rodrigo (push a `main` = deploy en Vercel)
- El contenido (textos, proyectos, experiencia) es **dato**, no código: casi todo cambio cae en `src/data/*.json` o `src/i18n/ui.js`.

## Comandos

```bash
npm install            # node_modules no está versionado; instalar antes de build/dev
npm run dev            # http://localhost:4321  (es en /, en en /en)
npm run build          # astro build -> dist/ (estático, adapter Vercel)
npm run preview        # sirve el build
npm run check:content  # valida paridad es/en, slugs e imágenes. Correrlo tras CUALQUIER cambio de contenido
npm run check:site     # sobre dist/: links, hreflang, JSON-LD, llms.txt, sitemap, peso de la home
npm run check          # content + lint + build + site. La verificación completa sin navegador
npm run check:browser  # check:ui (medidas) + check:reveal (animaciones) + check:project (páginas de proyecto) en Chrome; levanta el build solo
npm run with:preview -- "npm run capture -- --lang=es"  # capturas en .captures/
npm run images -- <dir> a.png b.jpg   # capturas de un proyecto -> WebP en su lugar
npm run pixel          # redibuja todo lo dibujado por código: lo pixelado (src/assets/pixel), las escenas planas del clásico y la hoja de logos
npm run pixel -- vivero  # solo la portada pixel de un proyecto
npm run og             # redibuja las imágenes para compartir (og-image*.jpg y el og.jpg de cada proyecto)
npm run lint           # ESLint 10 (flat config: eslint.config.js) con reglas de Astro
npm run format         # prettier (comillas simples, sin punto y coma, sin trailing commas)
```

No hay tests unitarios. La verificación mínima es `npm run check`; para cambios de UI, además `npm run check:browser` y mirar las capturas. Qué corre cada comando y cuál alcanza para cada cambio: `.claude/skills/verificar-cambios/SKILL.md`.

Node: `engines.node` = `24.x` (Astro 7 pide >= 22.23.4; Vercel toma esta versión del `package.json`). `.node-version` fija la misma para mise/nvm/fnm: si cambia una, cambiar la otra.

`overrides` en `package.json`: suben dependencias indirectas con vulnerabilidades que sus dueños (svgo, vite-prerender-plugin, el paquete de rutas de Vercel, node-pre-gyp) todavía no actualizaron. Al subir Astro o los adaptadores, probar sacarlos: si `npm audit` sigue en 0 sin uno, ya no hace falta. El de `tar` 8 no es compatible con los comandos de `node-pre-gyp` (instalar o empaquetar módulos nativos): vale solo dentro de `@vercel/nft`, que no los ejecuta.

### En la VPS («caja Coding»)

- Ver el sitio desde el celular: `t3-app up` (dev server en la IP de Tailscale, puerto 4321) y `t3-app down` al terminar. Se configura en `config/proyectos.yaml` de `t3-caja`.
- El build y **todo lo que abre Chrome** van con `t3-qa-pesado -- npm run …` (suelto, un pico de memoria mata el hilo).
- Los chequeos de navegador usan el Chrome de T3 y sin sandbox (la caja bloquea los user namespaces; solo abren el build local): antes, `export CHROME_PATH=$(ls -d ~/.t3/tools/chrome-headless-shell/linux64/*/chrome-headless-shell | tail -1) CHROME_ARGS=--no-sandbox`.
- `check:browser` y `with:preview` cierran el servidor solos. `astro preview` a mano puede quedar en segundo plano: `npx astro preview stop`.
- La caja no tiene fuente de emojis: en las capturas salen como un cuadradito, o como un símbolo común (`↗`).

## Stack

| Capa | Tecnología |
| --- | --- |
| Framework | Astro 7 (`output: 'static'`, `@astrojs/vercel`), `ClientRouter` (view transitions) |
| Islas | Preact 10 (`.jsx`). Solo `ProjectsGallery` se hidrata (`client:visible`). **No subir a Preact 11**: con `@astrojs/preact` 6.1 la isla no hidrata y no da ningún error |
| Estilos | CSS plano: `<style>` scoped en cada `.astro` + tokens globales en `src/layouts/Layout.astro`. **Sin Tailwind** |
| Fuente | Todo: `@fontsource-variable/onest`, solo subset latin: `@font-face` inline + `preload` en `Layout.astro` (no reimportar el paquete completo). En el estilo pixel, los títulos usan Jacquard 24 (`--font-title`; `src/assets/fonts`, letras latinas, licencia OFL): se descarga solo ahí |
| Galería | PhotoSwipe 5 (`src/load-gallery.js`, importado solo desde `Project.astro`; se inicializa en `astro:page-load` y avisa con `gallery:change` qué imagen quedó) |
| SEO | `src/components/SEO.astro`, `@astrojs/sitemap` con i18n, `public/robots.txt` |
| Lenguaje | JS + TS en el frontmatter de `.astro` (`astro/tsconfigs/base`, `jsxImportSource: preact`) |

## Mapa

```
src/
  pages/
    index.astro, en/index.astro           -> ambos renderizan components/page/Page.astro
    projects/[title].astro                -> detalle es (getStaticPaths sobre projects_es.json)
    en/projects/[title].astro             -> detalle en (getStaticPaths sobre projects_en.json)
    revisor-de-codigo-con-ia.astro        -> qué es el revisor de código con IA (+ en/ai-code-reviewer.astro y sus .md)
    404.astro                             -> error, bilingüe y con noindex
    llms.txt.ts, llms-full.txt.ts         -> /llms.txt y /llms-full.txt (GEO, generados de los JSON)
    index.md.ts, en/index.md.ts           -> /index.md y /en/index.md (perfil completo en Markdown)
    projects/[title].md.ts (+ en/)        -> /projects/<slug>.md por proyecto e idioma
  styles/frames.css                       -> (pixel) el marco de toda tarjeta, botón y etiqueta
  lib/
    blood-moon.js                         -> cuándo sale la luna de sangre (corre en el navegador, impresa en el <head>)
    site.js                               -> URLs, canonical/hreflang, JSON-LD (Person, ProfilePage, WebSite, proyectos) y datos de contacto/redes
    pixel-cover.js                        -> la portada dibujada de cada proyecto en el estilo pixel
    markdown.js                           -> generadores de llms.txt, llms-full.txt y las versiones .md
  components/
    Phrase.astro                          -> la frase del bento: cada verbo abre un panel (textos en i18n/phrase.js)
    Way.astro                             -> el camino, sobre la lista de Experiencia: qué pasó a la par de qué. Ancho, o a lo alto en el celular
    Study.astro                           -> la sala de cada estudio y curso: qué se aprendió ahí. En desktop se apilan como un edificio
    Horizon.astro                         -> (pixel) el cielo detrás del bento y el paisaje donde termina la primera pantalla
    Appearance.astro                      -> el panel del botón de sol/luna: claro/oscuro y clásico/pixel fantasy
    Arrow.astro                           -> una flecha (`out`, `right`, `up`) dibujada en cada estilo
    PixelIcon.astro                       -> un dibujo de scripts/pixel/logos.mjs como SVG en el HTML (solo se ve en el estilo pixel)
    SectionTitle.astro                    -> título de sección, con el ícono y la letra de cada estilo
    SEO.astro                             -> <head>: meta, OG, hreflang, link text/markdown y JSON-LD (usa lib/site.js)
    page/Page.astro                       -> home + <title>/<meta description> por idioma (hardcodeados)
    page/Project.astro                    -> página de proyecto: portada a pantalla completa, visor + panel, "Continuará…"
    page/Reviewer.astro                   -> la página del revisor de código: qué hace y un ejemplo inventado para tocar
    project/Bar.astro                     -> volver, idioma y apariencia, arriba de toda página que no es la home
    project/BlockTitle.astro              -> título de un bloque de la página de proyecto: ícono + letra gótica
    project/Toy.astro, project/toys/*     -> el bloque interactivo propio de cada proyecto (uno por `toy`)
    Bento, Experience, Skills, Contact, Nav, Header, Footer (.astro)
    Projects/ProjectsGallery.jsx, ProjectsGalleryCard.jsx (Preact) + styles/*.css
    dom/*.js                              -> JS vanilla de cada sección (apariencia, nav, bento) + reveal.js (entradas por scroll), tilt.js (cards que se inclinan) y navigation.js (línea de carga)
    dom/phrase.js, way.js                 -> ubicar los paneles de la frase; el camino: abre el detalle al que lleva
    dom/project-stage.js                  -> la portada que se achica con el scroll hasta el visor (desktop)
    dom/project-viewer.js                 -> visor: miniaturas en desktop, tira que se desliza en mobile
    dom/stack-panel.js                    -> la hoguera de Tecnologías: elegir una reliquia enciende dónde la usó; abre y cierra las salas de la torre en el celular
    dom/cover-transition.js, on-toy.js    -> transición card -> portada; arranque de cada bloque interactivo
    icons/icons.jsx, utils/convert_title_to_url.js, utils/responsive_image.js (srcset en build)
  data/
    projects_es.json / projects_en.json   -> proyectos (mismo orden en ambos)
    experience_es.json / experience_en.json
    skills.js                             -> todas las tecnologías por área (nombre y, si se dibuja, SVG inline)
    stack.js                              -> las nueve principales de Tecnologías en sus tres estantes (`shelves`), el trabajo, la tesis, de dónde sale cada luz y las paradas del viaje de un mensaje
    tower.js                              -> los dibujos de Tecnologías: la sala de cada área, en orden, y las cuatro escenas anchas (`STAGES`)
    bento.js                              -> dónde está cada dibujo del bento en su imagen
    way.js                                -> el camino: lugares, años, lo que pasó mientras tanto y sus dos formas
    study.js                              -> las salas de los estudios y cursos, en el orden del dibujo
  i18n/ui.js, i18n/utils.js               -> strings de UI + useTranslations(lang)
  i18n/stack.js                           -> Tecnologías: nombre de cada área, la frase de cada una y el viaje, misma forma en es y en
  i18n/phrase.js                          -> los paneles de la frase del bento, misma forma en es y en
  i18n/reviewer.js                        -> textos del revisor de código, misma forma en es y en
  i18n/toys.js                            -> textos de los bloques interactivos, misma forma en es y en
  assets/                                 -> imágenes optimizadas (bento, contacto, projects/*)
public/                                   -> favicons, og-image, portadas de proyectos, manifest, robots
scripts/check-content.mjs                 -> validador de contenido
scripts/check-site.mjs                    -> validador del HTML compilado
scripts/check-ui.mjs, check-reveal.mjs    -> medidas de interfaz y animaciones en Chrome headless
scripts/check-project.mjs                 -> páginas de proyecto: portada, visor, bloques, lightbox, celular
scripts/capture.mjs                       -> capturas por sección, tema, idioma y tamaño
scripts/with-preview.mjs                  -> sirve el build, corre comandos contra él y lo cierra
scripts/og-image.mjs                      -> imágenes 1200x630 para compartir: una por idioma y una por proyecto
scripts/pixel/covers/*.mjs                -> la portada pixel de cada proyecto (se dibuja con paint.mjs)
scripts/pixel/bento.mjs                   -> las escenas del bento: el mar y el barco, el escritorio y el CV, los Andes, la rama del búho
scripts/pixel/tower.mjs                   -> las salas de Tecnologías: un solo dibujo por área
scripts/logos/tiles.mjs, marks.json       -> el logo de cada tecnología en el clásico: una ficha con el color y la marca reales (salen juntas en src/assets/logos*.webp)
scripts/pixel/shore.mjs, port.mjs         -> donde termina la página, el barco del bento que llega: al puerto (clásico) o a su castillo (pixel)
scripts/pixel/stage.mjs                   -> las escenas anchas de Tecnologías: el viaje de un mensaje, el revisor de código, los pods y el taller de los agentes
scripts/pixel/brush.mjs                   -> los dos pinceles de salas y escenas (pixel animado y plano) y las piezas que comparten
scripts/pixel/jobs.mjs                    -> las salas de los trabajos en Experiencia: un solo dibujo para los dos estilos
scripts/pixel/props.mjs, flat.mjs         -> plantas, libros, pantallas y demás piezas de los mundos de Experiencia: en pixel y, planas, para el clásico
scripts/pixel-art.mjs, pixel/*.mjs        -> dibuja el pixel art por código: paletas, sprites, escenas, logos y los dos retratos (desde las fotos)
scripts/add-images.mjs                    -> capturas a WebP, nombradas y ubicadas
scripts/lib/chrome.mjs                    -> control de Chrome por CDP, sin dependencias
.claude/                                  -> skills, agentes, comando /auditar-web y hooks
```

## Reglas de contenido (lo que se rompe si no las seguís)

**Proyectos** (`src/data/projects_{es,en}.json`)
- Ambos archivos tienen los mismos proyectos **en el mismo orden**: el índice `i` en es es la traducción del índice `i` en en. La galería muestra primero los destacados y después el orden del array (lo más nuevo primero), 6 por defecto. Ojo: `sortAndFilterProjects` ordena por `images[0].height/width`, campos que no existen en el JSON, así que todos valen 1 y el sort estable conserva el orden del array.
- Campos: `title, description, what_i_learned[], features, date, technologies[], status, deploy{page, demo}, github, images[{src, alt}], accent` y, opcionales, `toy` y `highlights[{value, label}]`. `accent` es el color de su página (hex, igual en es y en); `toy`, el nombre de su bloque interactivo y de su emblema (`EMBLEMS` en `scripts/pixel/logos.mjs`); `highlights`, números **que ya digan sus textos**, nunca inventados. Sin `github`/`demo` → `""`, nunca `null`.
- El slug de la URL sale del `title` vía `convert_title_to_url.js` (minúsculas, espacios → `-`, se descarta todo lo que no sea `[a-z0-9-]`). **Renombrar un título cambia su URL** y rompe links/SEO; `PUBLISHED`, en ese archivo, conserva la URL ya publicada cuando solo se corrige una tilde. El slug es y en son distintos porque los títulos están traducidos.
- Imágenes en **dos lugares** con la misma ruta relativa:
  - `src/assets/projects/<dir>/<dir>_N.webp`: todas. La página de detalle las resuelve con `import.meta.glob`.
  - `public/projects/<dir>/<dir>_1.webp`: **solo la portada** (primera imagen). Al lado va `og.jpg`, la vista previa al compartir, que genera `npm run og`. La card de la galería usa la versión optimizada que `Projects.astro` genera desde `src/assets` en el build.
  - En el JSON, `src` siempre es `/projects/<dir>/<archivo>.webp`.
- Formato `.webp`. `Projects.astro` calcula en build el srcset, el width/height y la clase `vertical` (alto/ancho > 1.5) de cada portada; a la isla solo le pasa los campos que usa.
- El proyecto destacado está hardcodeado por título en `ProjectsGallery.jsx` (`highlightedProjects`). Si lo renombrás, actualizalo ahí.
- `archived: true` (opcional, igual en es y en) oculta un proyecto viejo o de práctica: solo aparece al activar "Incluir prácticas" en la galería, con la etiqueta "Práctica". Su página de detalle sigue existiendo. Hoy: Hotel Alura, Inmobiliaria, Pokedex, Conversor y Encriptador.
- Nombres de tecnologías: el filtro agrupa por string exacto, así que reutilizá los existentes (`Tailwind CSS`, `Next.js`…).

**Experiencia** (`src/data/experience_{es,en}.json`): `[ {education[], workExperience[]}, {professionalCourses[]} ]`, ítems `{date, title, complementary, description, link}`. Mismo largo y orden en es y en. `id` (opcional, igual en los dos) es el ancla `#exp-<id>` a la que llevan el camino y la frase del bento. `scene` (opcional, igual en los dos) es la sala que se dibuja a su lado (`src/data/study.js`): cosas que su texto ya dice, no inventadas.

**El camino** (`src/data/way.js` + `way.*` en `ui.js`): los años van a escala desde 2021. Rodrigo no quiere que se lea como una carrera en línea recta: el vivero **no es una etapa**, corre a la par de todo hasta que entró a NotChatbot (2025), igual que la carrera. Lo que pasó en simultáneo va en `meanwhile`, nunca como un lugar más. Tiene dos formas y **siempre se ve entero, sin scroll de costado** (Rodrigo lo descartó: «muy pobre»). Ancho: tres pisos, los lugares sobre la ruta, el vivero en el suelo y la carrera debajo, con un cable que sube hasta la torre de hoy. A lo alto, por debajo de 640 px: los años suben, cada piso es un año y lo que pasó a la par queda en el mismo piso; la escuela técnica es la base. Alguien lo recorre en los dos estilos (`walker` en `way.mjs`, `walkerClassic` en `way-classic.mjs`): en el celular sube y baja la escalera con el scroll. Los dibujos (`scripts/pixel/way*.mjs`, dos por estilo) usan esas fechas: al cambiar una, `npm run pixel`.

**El bento**: cada tarjeta dice algo que le sirve a quien contrata. La acción principal (LinkedIn) y el mail van en la tarjeta del nombre, a la vista al entrar. «Hoy» (`bento.job*` en `ui.js`) es su trabajo actual: el barco que timonea. Argentina muestra la hora de allá y cuántas horas lo separan de quien visita, con el sol o la luna donde están a esa hora (`dom/bento.js`; lo prueba `check:reveal`). El búho lleva a la página del revisor. **Cada tarjeta ilustrada es una ventana a un lugar**, de borde a borde, no un dibujo suelto al lado de un texto (Rodrigo: «queda raro»): en pixel, con el mismo cielo que hay detrás de la página; en el clásico, la misma escena plana y con lo de hoy (hoja, lámpara y faro en lugar de pergamino, vela y castillo). El CV es el dibujo: sus letras son texto escrito encima y miden en `--px`. Cada escena (`.place`) es más ancha que cualquier tarjeta: con más lugar se ve más. Donde va un texto, el cielo no tiene estrellas (`clear`). Todo en una sola imagen por apariencia, no en el HTML, que ya está en su tope de peso.

**El final de la página** es un lugar, también en el celular: el barco del bento llega, en pixel a su castillo y en el clásico a un puerto con un buzón, y el footer es su agua (`.ending` y `--sea` en `Footer.astro`).

**La frase del bento** (`src/i18n/phrase.js`): cada verbo entre corchetes abre su panel. `favorites` es para lo que Rodrigo elija contar (un libro, un disco, un juego): vacío no se ve, y no se inventa. En pixel, debajo está su isla, con algo por cada verbo (`isle` en `bento.mjs`).

**Tecnologías** (`src/data/skills.js` + `src/data/stack.js`): se puede elegir cualquier tecnología de `skills.js` que encienda algo: los proyectos no archivados cuyo `technologies` incluye ese nombre exacto (o uno que lo implica: `implies`; su código público enciende Git y GitHub), el trabajo (`job`, lo que dice `experience_*.json`), este portafolio (`portfolio`, lo que usa este repo) y la tesis (`thesis`, lo que usa su repo). Una tecnología de un proyecto que falta en `skills.js` hace avisar a `check:content`. Sin niveles, porcentajes ni años. Un proyecto nuevo suma su luz solo. Lo que las luces no cuentan es una frase de `src/i18n/stack.js`: para qué está, nunca el detalle de lo que hizo Rodrigo en cada una (no lo quiere: siempre se queda corto). Lo que se destaca (`feats`: el revisor de código que creó, los pods con GPU, el desarrollo con agentes de IA) va en tarjetas bajo el panel, cada una con su escena; la de los agentes enlaza a `.claude/` de este repo, que es la prueba. Las nueve principales van en tres estantes (`shelves`, con su nombre en `i18n/stack.js`). Detrás de la tecnología elegida se ve la sala de su área. La pieza **NotChatbot** es la primera y está abierta al entrar: muestra el viaje de un mensaje (`trip`, con un pájaro que lo lleva del palomar al castillo y a las tiendas) y enciende lo que usa ahí. Un programa que ningún dato ubica (VSCode, Figma) va en `tools`, con lo que hace en él: toda tecnología se puede tocar. Cada tecnología lleva su logo en los dos estilos, con el mismo `--n`: en pixel, su dibujo; en el clásico, una ficha como las de las apps del celular, con sus colores reales (Rodrigo: los íconos de un solo color sobre un estante «quedan feos»). Sin las dos, `check:content` da error. El resto de la lista es **la torre** (`src/data/tower.js`): cada área tiene su sala dibujada, encendida mientras algo de adentro va con lo elegido. En el celular son los pisos de una sola torre y arrancan cerrados (Rodrigo: había que bajar mucho), con sus íconos a la vista; al tocar una tecnología, lo que hay para decir sale ahí mismo. Un área nueva necesita su sala en `scripts/pixel/tower.mjs`. Sumar varias del trabajo de una vez: skill `update-profile`.

**El revisor de código con IA** (`src/i18n/reviewer.js`): es una herramienta **interna** del trabajo. Se cuenta qué hace, nunca cómo está hecha, con qué corre, números, capturas ni nada de un cliente. El ejemplo es inventado y lo dice. Todo texto nuevo lo aprueba Rodrigo **antes de subirlo**: el repo es público.

**Strings de UI** (`src/i18n/ui.js`): toda key existe en `es` y en `en`. `t(key)` hace fallback silencioso al español, así que una key que falta en en muestra texto en español en el sitio en inglés sin dar ningún error.

**Perfil y SEO**: el cargo y los años de experiencia se repiten en varios lugares. Cuando cambia el perfil, revisarlos todos juntos: `ui.js` (`bento.*`, con `bento.job` y `bento.jobText`, `experience.description`, `contact.*`, `skills.light.job`), `i18n/stack.js`, `components/page/Page.astro` (title/description por idioma), `components/SEO.astro` (keywords, og:site_name, alt de imagen), `README.md`.

**SEO/GEO generado** (`src/lib/site.js` + `src/lib/markdown.js`): no hay texto duplicado a mano; todo sale de los JSON y de `ui.js` en build.
- JSON-LD: en la home, `ProfilePage` + `Person` (`@id` `/#person`) + `WebSite`; en cada proyecto, `WebPage` + `SoftwareSourceCode` (si tiene `github`) o `CreativeWork` + `BreadcrumbList`, con `author` apuntando a `/#person`. `jobTitle` y `worksFor` salen del **primer ítem** de `workExperience` (mantener el trabajo actual primero); `description` = `bento.description`; `alumniOf` = instituciones de `education`; `knowsAbout` = `skills.js` + tecnologías de los proyectos. Redes, email y link del CV viven en `SOCIAL`/`EMAIL`/`CV_URL` de `site.js` (redes y email se repiten en Bento/Contact/Footer: cambiarlos ahí también). El CV es un PDF por idioma en Drive: reemplazando el archivo ahí, el link no cambia.
- hreflang (head y sitemap): es/en/x-default; los proyectos se emparejan **por índice** entre `projects_es` y `projects_en`, por eso el orden tiene que coincidir. Canonical absoluto con barra final (igual que el sitemap).
- Endpoints estáticos: `/llms.txt`, `/llms-full.txt`, `/index.md`, `/en/index.md`, `/projects/<slug>.md`, `/en/projects/<slug>.md`. Cada página HTML enlaza su `.md` con `<link rel="alternate" type="text/markdown">`. Están excluidos del sitemap (`filter` en `astro.config.mjs`).
- `public/robots.txt`: permite todo, con grupos explícitos para bots de búsqueda/IA y `Content-Signal: search=yes, ai-input=yes, ai-train=yes`.

## Guías por tema (para cualquier agente)

Claude Code las carga solo. Si usás otro agente (Codex, Gemini), abrí la que corresponda **antes** de tocar nada: son archivos de texto.

| Vas a… | Leé `.claude/skills/<nombre>/SKILL.md` |
| --- | --- |
| Decidir qué mostrar, reordenar una sección, escribir un texto de interfaz | `ux-portafolio` |
| Programar una sección, un estilo o una animación | `diseno-portafolio` |
| Sumar o editar un proyecto | `add-project` |
| Actualizar cargo, trabajo, estudios o stack | `update-profile` |
| Sumar o cambiar imágenes | `imagenes-portafolio` |
| Tocar títulos, rutas, JSON-LD, `llms.txt` o robots | `seo-ia-portafolio` |
| Dar algo por terminado | `verificar-cambios` |

## Trampas

- **Animaciones ligadas al scroll: longhands, nunca el shorthand.** Vite 8 minifica con lightningcss, que fusiona `animation` + `animation-timeline: scroll()` en `animation: … scroll()`, un valor inválido que el navegador descarta: en dev anda y en producción el header no se esconde ni aparece el nav de abajo. Header y Nav usan `animation-name`/`-timing-function`/`-fill-mode`/`-timeline` por separado.
- **Se anima solo `transform`, `translate`, `scale`, `rotate`, `opacity` y `filter`.** Lo demás (`top`, `left`, `color`, `background-position`…) recalcula o repinta la página en cada cuadro, y se siente como lag al bajar. Un `clip-path` corto lleva al lado una animación de `opacity`, que le da su propia capa. Sin `backdrop-filter: blur()`: se rehace en cada cuadro; lo que va encima de otra cosa lleva fondo sólido. Lo frena `check:site`.
- **Entradas por scroll = `data-reveal='up|down|left|right|fade|zoom|rise|title|stagger'`.** `title` escribe el título de izquierda a derecha; `stagger` va en una lista y anima a sus hijos en cascada. El CSS (`Layout.astro`) oculta solo con `html.js` y sin movimiento reducido; `dom/reveal.js` pone `data-revealed` con un IntersectionObserver, escalona por tanda (70 ms, tope 3 pasos, sin escalonado en mobile) y toma solo los nodos que se agreguen después. Estado en atributos, no en clases (Preact las pisa). No marcar el bento (LCP) ni anidar `data-reveal`. Detalle en la skill `diseno-portafolio`.
- **`<html>` se reescribe en cada navegación.** ClientRouter copia los atributos del documento entrante: el script inline del `<head>` repone `js`, `dark`, `data-theme`, `data-style` y `data-moon` en `astro:before-swap`. Toda marca nueva en `<html>` va ahí.
- **Las redirecciones van en `vercel.json` con `(/?)` al final.** Los `redirects` de `astro.config.mjs` generan solo la versión sin barra, y la URL indexada la lleva.
- **`<html>` y `<main>` esconden el desborde horizontal**: lo que se sale del ancho queda cortado sin barra de scroll. En `<main>` es `overflow: clip`, no `hidden`: con `hidden` pasa a ser el contenedor de scroll y las animaciones con `view()` de adentro quedan fijas, sin error. Lo mide `check:ui`. La página de proyecto lo devuelve a `visible`: con `overflow` puesto, el `position: sticky` del visor no anda.
- **`rangeStart`/`rangeEnd` de una animación con `ScrollTimeline` van como texto (`'0px'`).** Chrome ignora `CSS.px()` ahí sin dar error, y la animación se estira a toda la página. `project-stage.js` lo comprueba y, si el rango no quedó, mueve la animación desde el evento de scroll.
- **Los proyectos y las tecnologías están siempre todos en el HTML**; los filtros de la galería solo ponen `hidden`. No volver a renderizar "solo los visibles": los buscadores y los asistentes dejan de verlos.
- **`CONTENT_UPDATED`** (`src/lib/site.js`) es la fecha del último cambio de contenido (sitemap y JSON-LD). Se edita a mano al cambiar un texto, un trabajo o un proyecto.
- **`compressHTML: true`** en `astro.config.mjs` es a propósito: el default de Astro 7 (`'jsx'`) borra los espacios entre elementos en línea (ícono + texto, links) y cambia el texto renderizado.
- **La galería puede romperse sin dar error.** Tras actualizar Astro, Preact o `@astrojs/preact`, verificá en el navegador que en `#projects` el botón "Ver Todos" muestre más proyectos y que el filtro por tecnología funcione (`check:reveal` lo prueba). Si `<astro-island>` sigue con el atributo `ssr`, no hidrató.
- **El panel del navegador oculto no pinta frames** (≈3 fps, sin `requestAnimationFrame`): lo animado puede verse vacío ahí sin que haya bug. Confirmá con `npm run check:reveal`.
- **Tema invertido**: en `Layout.astro`, los tokens bajo `[data-theme='light']` intercambian valores (`--white` es oscuro, `--light-background` es oscuro, etc.). Usá las variables semánticas (`--white`, `--black`, `--light-blue`…) tal como ya se usan; no inventes colores literales ni "arregles" los nombres sin migrar todos los componentes.
- **Ningún alto fijo donde hay texto.** El iPhone agranda solo algunos textos al alejar la página (lo frena `text-size-adjust` en `Layout.astro`) y cualquiera puede pedirlos más grandes: las filas del bento usan `minmax(alto, auto)`. Y ninguna última fila con un hueco: la tarjeta que sobra ocupa la fila entera. Las dos cosas las mide `check:ui`, de 320 a 1920 px.
- **Dos estilos, cinco apariencias.** El **clásico** es el que ve todo el mundo al entrar (claro y oscuro); el **pixel fantasy** se activa desde el botón de sol/luna (`Appearance.astro` + `dom/appearance.js`) y pone `data-style='pixel'` en `<html>`: amanecer (claro), noche azul (oscuro) y luna de sangre (`data-moon='blood'`, solo ahí). Links directos: `?estilo=pixel`, `?estilo=clasico`, `?luna=roja`, `?luna=normal`. **El CSS base es el clásico**; todo lo pixel va bajo `[data-style='pixel']`. Un color nuevo se define en las cinco.
- **Una tarjeta, un botón o una etiqueta en el estilo pixel no llevan borde, radio ni sombra propios**: el marco sale de `src/styles/frames.css`, con los colores `--frame*` de cada apariencia. Lo nuevo se suma a una de sus listas.
- **Los fondos de las escenas** (`ground` en `scripts/pixel/palettes.mjs`) son el `--dark-background` de cada paleta pixel: si cambia uno, cambiar el otro y correr `npm run pixel`, o se ve el borde.
- **Lo que es de un solo estilo** lleva `classic-only` o `pixel-only`; donde hay dos íconos, el padre lleva `data-icons` y adentro van el SVG clásico y su `PixelIcon`. Así el HTML es uno solo y los fondos de un estilo no se descargan en el otro.
- **Sin emojis en ningún lado** (Rodrigo: «quedan muy mal»), tampoco símbolos como `↗`: el iPhone los convierte en emoji y en la caja no se nota. Todo ícono se dibuja, uno por estilo; las flechas, con `Arrow.astro`. Lo frena `check:site`.
- **El header lleva `z-index` por encima de `.home`**: en el estilo pixel `.home` está posicionado y, sin eso, tapa los botones sin que se note a la vista. `check:reveal` mira qué hay encima del botón de apariencia.
- **Lo pesado del estilo pixel se precarga solo ahí**: la prop `pixelPreload` de `Layout.astro` lo pide desde el script del `<head>`. Un `<link rel="preload">` común lo bajaría también en el clásico.
- **La función de `blood-moon.js` no puede usar nada de afuera**: `Layout.astro` la imprime como texto en el `<head>`.
- **`src/assets/pixel` no se incrusta en el CSS** (`assetsInlineLimit` en `astro.config.mjs`): en base64 el CSS de la home pasa de 9 a 43 KB.
- **La portada de un proyecto en el estilo pixel es un dibujo**, no la captura achicada (Rodrigo lo descartó: «no es pixelar, es bajarle la calidad»). Cada proyecto nuevo lleva el suyo: `.claude/skills/add-project/portada-pixel.md`. Sin dibujo se ve la captura y `check:content` avisa.
- **El arte pixelado no pasa por `<Image>`**: recomprimido, los píxeles se ensucian. Va con `<img>`, como fondo CSS o, los íconos, con `PixelIcon.astro`.
- El tema se aplica antes del paint con un script inline (localStorage `darkMode-portafolio-andino` + `prefers-color-scheme`) y se repite en cada `astro:page-load`. Todo JS vanilla nuevo debe engancharse a `astro:page-load` (el sitio usa `ClientRouter`), no solo a `DOMContentLoaded`.
- Idioma: los componentes leen `Astro.currentLocale` (es por defecto, sin prefijo). Toda ruta nueva necesita su gemela en `src/pages/en/`.
- `site` en `astro.config.mjs`, `robots.txt` y el canonical de `SEO.astro` apuntan al dominio `vercel.app`. Si se suma un dominio propio, actualizar los tres.
- `.astro/` y `dist/` son generados; no editarlos.

## Estilo de código

- Prettier: 2 espacios, `singleQuote`, `jsxSingleQuote`, sin `;`, `trailingComma: none`, `arrowParens: avoid`, ancho 80.
- Clases en BEM (`project__aside`, `aside__title`). El CSS vive junto a su componente.
- Código e identificadores en inglés; el contenido visible es bilingüe (es/en). Commits con Conventional Commits (`feat:`, `fix:`, `chore:`…).
- Accesibilidad: links externos con `target='_blank' rel='noopener noreferrer'` y `aria-label` localizado; `alt` descriptivo en toda imagen.

## Deploy

Integración Git con Vercel (cuenta personal): push a `main` = deploy de producción. No hay CI. Antes de pushear: `npm run check`. Los deploys a producción y los cambios de dominio o DNS requieren pedido explícito del dueño.
