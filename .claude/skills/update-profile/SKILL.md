---
name: update-profile
description: Actualiza el perfil profesional de Rodrigo en el portafolio, de forma consistente en es y en y en todos los lugares donde se repite. Cubre cargo/título, años de experiencia, bio, trabajos, estudios, cursos, stack de tecnologías, links de contacto/CV y metadatos SEO. Usala cuando el usuario diga que cambió de trabajo, de rol, terminó una carrera o un curso, quiere sumar una tecnología, actualizar el CV o "refrescar" su perfil, aunque no nombre archivos.
---

# Actualizar el perfil profesional

El perfil está repartido en varios archivos y cada texto existe en dos idiomas. El error típico es actualizar un lugar y dejar otro con el cargo o los años viejos.

## Dónde vive cada cosa

| Dato | Archivos |
| --- | --- |
| Nombre, cargo, bio corta | `src/i18n/ui.js` → `bento.title`, `bento.subtitle`, `bento.description` |
| La tarjeta «Hoy» del bento (trabajo actual) | `src/i18n/ui.js` → `bento.job`, `bento.jobText` |
| Bio larga de Experiencia | `src/i18n/ui.js` → `experience.description` |
| Texto de Contacto | `src/i18n/ui.js` → `contact.paragraph.1..4`, `contact.btn` |
| Trabajos y estudios | `src/data/experience_{es,en}.json` → `[0].workExperience`, `[0].education` |
| Cursos | `src/data/experience_{es,en}.json` → `[1].professionalCourses` |
| La sala dibujada al lado de un trabajo, un estudio o un curso (qué se hizo o se aprendió ahí) | `scene` en su ítem de `experience_*.json` (igual en es y en) y `src/data/study.js`; se dibuja en `scripts/pixel/study.mjs` y `study-classic.mjs`; las de los trabajos, una sola vez para los dos estilos, en `jobs.mjs`. Sin `scene`, el ítem va sin dibujo |
| El camino sobre Experiencia (qué pasó a la par de qué) | `src/data/way.js` y `way.*` en `ui.js`; el trabajo actual lleva `id: notchatbot` en `experience_*.json`: si cambia, mover el `id` |
| Lo que cuenta cada verbo de la frase del bento, y sus favoritos | `src/i18n/phrase.js` |
| Tecnologías (sección Skills) | `src/data/skills.js`: una lista por área (`{ name, icon }`, SVG inline con `stroke="CurrentColor"`; `icon` lo usan las páginas de proyecto). Las nueve de los estantes, en `shelves` de `src/data/stack.js`. Su logo: `scripts/pixel/logos.mjs` y `scripts/logos/tiles.mjs` |
| Trabajo actual en el panel de Tecnologías | `skills.light.job` en `ui.js`; las listas `job` (nombradas en `experience_*.json` o confirmadas por Rodrigo), `portfolio` (las que usa este repo), `thesis` (las que usa su repo) y `trip` (el viaje de un mensaje) de `src/data/stack.js`; las frases y los nombres de las áreas, en `src/i18n/stack.js` |
| `<title>` y description de la home | `src/components/page/Page.astro` → `locales.es` / `locales.en` |
| Keywords, og:site_name, alt de OG | `src/components/SEO.astro` |
| CV | Un PDF por idioma en Google Drive: reemplazá el archivo ahí ("Administrar versiones") y el link sigue igual. Los links, en `CV_URL` de `src/lib/site.js` |
| Redes, email | `src/components/Bento.astro`, `Contact.astro`, `Footer.astro` (hardcodeados, repetidos) **y** `SOCIAL`, `EMAIL` en `src/lib/site.js` (de ahí salen el JSON-LD y `llms.txt`) |
| README | `README.md` |

## Proceso

1. **Inventario antes de editar.** Buscá el valor viejo en todo el repo para no dejar restos:
   ```bash
   grep -rn "Full Stack Developer\|años de experiencia\|years of experience" src README.md
   ```
   (adaptá la búsqueda al dato que cambia: cargo anterior, empresa, cantidad de años, URL vieja).
2. **Editá es y en juntos.** Para cada texto en español, escribí la versión en inglés en el mismo cambio, con el mismo significado. No una traducción literal: inglés profesional y natural.
3. **Experiencia**: ítems `{date, title, complementary, description, link}`. `complementary` = empresa o institución. Lo más reciente primero. Fechas como en los ítems existentes: `"02/2026 - Actualidad"` ↔ `"02/2026 - Present"` (o solo año: `"2021 - 2025"`). Al cambiar de rol en la misma empresa, cerrá el ítem anterior (`"05/2025 - 02/2026"`) y agregá uno nuevo arriba, como ya se hizo con NotChatbot. Mismo largo y orden en es y en.
4. **SEO coherente**: si cambia el cargo o los años, actualizá también `Page.astro` (title de ~60 caracteres como máximo, description de ~155) y las keywords de `SEO.astro`. El title sigue el patrón `Rodrigo Andino | <Cargo> | <especialidad>`.
5. **Tecnología nueva en Skills**: agregá `{ name }` en la categoría correcta de `skills.js` (sale en "También trabajé con" y en `llms.txt`; se puede elegir en el panel si la usa un proyecto, el trabajo o la tesis). Dibujá su logo en los dos estilos, o `check:content` da error: 16×16 en `LOGOS` (`scripts/pixel/logos.mjs`) y, para el clásico, su color en `COLORS` de `scripts/logos/tiles.mjs` con su marca en `marks.json` (un path de 24×24 de Simple Icons, CC0) o un trazo en `LINES`; después, `npm run pixel`. Si pasa a ser una de las nueve del panel, va en `shelves` de `stack.js` (tres estantes de tres: reemplaza a otra). Si además aparece en un proyecto, su `icon` es un SVG 24x24 de trazo (`stroke="CurrentColor"`, `stroke-width="1.7"`, `class="responsive-svg"`), para que respete el tema. Sin `id` ni `clipPath` (se repetirían en la página), con `aria-hidden="true"` y los trazos con 2 decimales. Si va en el stack del bento, sumala a `STACK` en `Bento.astro` y en `scripts/og-image.mjs`.
   **Varias de su trabajo de una vez** (Rodrigo pasa una lista): por cada una, con su nombre oficial,
   1. un renglón en su área de `skills.js`. Área nueva (pagos, logística…) = lista nueva ahí, su nombre en `areas` de `src/i18n/stack.js` y su sala: un renglón en `src/data/tower.js`, el dibujo en `scripts/pixel/tower.mjs` y `npm run pixel`;
   2. su nombre en `job` (`stack.js`): con eso ya enciende la luz de NotChatbot y se puede tocar;
   3. sin el detalle de qué hizo en cada una: Rodrigo no lo quiere, porque cualquier lista se queda corta. Los canales y las tiendas toman solos la frase de su área (`areaNotes` de `src/i18n/stack.js`); en `notes`, solo para qué está. Lo que **creó** y quiere mostrar es un logro y va aparte, como el revisor de código (`feats` ahí mismo y en `stack.js`, y su frase en `experience_*.json`);
   4. afuera lo muy básico y lo que solo se planificó;
   5. solo si es un canal o una tienda del CRM, su lugar en `trip`, con `icon`;
   6. su dibujo en `LOGOS` y `npm run pixel` (sin dibujo sale la runa).

   `check:content` avisa de lo que falte. Antes de escribir: el repo es público. Nada de clientes, números internos, seguridad ni lo que no se haya anunciado, y lo que venga «a confirmar» se le pregunta.
6. **Resumen para asistentes de IA**: `profile.facts` en `ui.js` (es y en) abre `llms.txt` y los `.md`. Si cambia el cargo, el trabajo o el título, actualizalo.
7. **Fecha e imagen para compartir**: poné el día en `CONTENT_UPDATED` (`src/lib/site.js`) y, si cambió el nombre, el cargo o la foto, corré `npm run og` (en la VPS, con `t3-qa-pesado` y las variables de Chrome) y revisá `name` y `description` en `public/site.webmanifest`.
8. **Links repetidos** (LinkedIn, GitHub, email): cambialos en todos los componentes que los usan; buscá con `grep -rn "<url vieja>" src`.

## Tono

Primera persona, profesional y concreta: logros y responsabilidades con tecnologías, sin relleno ("apasionado", "proactivo") salvo que el usuario lo pida. Respetá el estilo de los textos existentes. No inventes métricas ni logros: si el usuario no los dio, preguntá.

## Verificar

```bash
npm run check
npm run with:preview -- "npm run capture -- --only=main-content" "npm run capture -- --only=experience"
```

Leé `dist/llms.txt`: es lo que un asistente de IA va a contestar sobre Rodrigo. En las capturas de `.captures/` revisá `/` y `/en`: el bento (que no desborde con textos largos en mobile), la línea de tiempo de Experiencia y el `<title>` de la pestaña.
