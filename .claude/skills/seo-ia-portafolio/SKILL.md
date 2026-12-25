---
name: seo-ia-portafolio
description: Mapa del SEO y de la visibilidad en asistentes de IA (GEO) del portafolio de Rodrigo — dónde sale cada meta, el canonical, el hreflang es/en, el JSON-LD enlazado por @id, el sitemap, robots.txt, llms.txt y las versiones Markdown, qué reglas cumple cada página y qué ya se decidió no hacer. Usala SIEMPRE que se toque title, description, datos estructurados, rutas, slugs, Open Graph o textos del perfil, cuando se pida aparecer mejor en Google o LinkedIn, y cuando se pregunte si ChatGPT, Claude, Gemini o Perplexity lo encuentran, lo entienden y lo citan bien.
---

# SEO y visibilidad en IA

Las skills genéricas (`seo`, `schema`, `ai-seo`) explican la teoría. Esta dice cómo
está resuelto **acá**. Leela primero y cargá una genérica solo si falta algo.

## A quién hay que servirle

1. Quien busca **su nombre**: reclutadores y clientes que ya lo oyeron nombrar.
2. Quien busca **un perfil**: "tech lead RAG argentina", "desarrollador Next.js IA".
3. **Un asistente** al que le preguntan por él, que tiene que contestar bien con
   una sola lectura.
4. Quien recibe **el link** por WhatsApp o LinkedIn.

## De dónde sale cada cosa

Casi nada se escribe a mano: se genera de los JSON y de `ui.js`. Para cambiar un
dato, cambiá la fuente.

| Qué | Dónde se edita |
| --- | --- |
| Title y description de la home | `src/components/page/Page.astro` |
| Title y description de un proyecto | Salen de `title` y `description` en `src/data/projects_*.json` (`Project.astro` los arma) |
| Canonical, hreflang, JSON-LD | `src/lib/site.js` |
| El `<head>` | `src/components/SEO.astro` |
| Cargo, bio | `bento.*` en `src/i18n/ui.js` y el primer trabajo de `experience_*.json` |
| Redes, email, CV para buscadores | `SOCIAL`, `EMAIL`, `CV_URL` en `src/lib/site.js` |
| `llms.txt`, `llms-full.txt`, los `.md` | `src/lib/markdown.js` |
| Sitemap | `astro.config.mjs` |
| Bots | `public/robots.txt` |
| Página de error | `src/pages/404.astro`: una sola, bilingüe y con `noindex` |
| Imagen al compartir | `npm run og` (skill `imagenes-portafolio`) |
| Cabecera `Link` hacia el Markdown | `vercel.json` |

## Reglas de cada página

- Un `<h1>`, y los títulos sin saltos de nivel.
- **Title** único, de 65 caracteres como máximo. El de un proyecto lo arma
  `projectSeoTitle` (`site.js`): nombre corto + `features` + `| Rodrigo Andino` si
  entra. El título visible y el slug siguen siendo el `title` completo. Por eso dos
  proyectos con el mismo nombre necesitan `features` distintos.
- **Description** de 70 a 160, con qué es y para quién. La de un proyecto son las
  primeras oraciones enteras de su `description` (`fitSentences`): si la primera es
  larguísima, se corta con "…". No la repitas entre páginas.
- **Todo proyecto está enlazado desde la home en el HTML servido**, aunque la galería
  lo tenga escondido, y cada página de proyecto enlaza al siguiente
  (el último, al primero), a la galería y al autor.
- **Canonical absoluto con barra final**, igual que el sitemap y el hreflang.
- **hreflang** es, en y x-default (= es), recíproco. Los proyectos se emparejan
  **por índice**: si el orden de los dos JSON difiere, apunta a otro proyecto.
- Cada HTML enlaza su `.md`, y `llms.txt` lista todas las páginas.

`npm run check:site` verifica todo eso en el HTML compilado. No lo revises a mano.

## JSON-LD: un grafo, no fichas sueltas

Los nodos se conectan por `@id`. Una sola persona, `/#person`:

- **Home:** `ProfilePage` → `mainEntity` → `Person`, más `WebSite`.
- **Proyecto:** `WebPage` → `SoftwareSourceCode` (con repo) o `CreativeWork`, con
  `author` → `/#person`, más `BreadcrumbList`.
- `worksFor` es el **primer** ítem de `workExperience`: el trabajo actual va primero.
- `sameAs` son los perfiles reales. Es lo que más ayuda a que un buscador entienda
  que este Rodrigo Andino es ese de GitHub y LinkedIn.

- `dateModified` del perfil y `lastmod` del sitemap salen de `CONTENT_UPDATED`
  (`site.js`). Se cambia a mano cuando cambia el contenido, nunca con la fecha del
  build: Google ignora una fecha que se mueve sola.
- En `image` va una URL que exista en `public/`: de cada proyecto, solo la portada.

Marcá solo lo que la página muestra. Sin campos vacíos ni inventados.

## Que un asistente lo cite bien

Un asistente lee texto, muchas veces sin ejecutar JavaScript, y se queda con frases
que se entienden solas.

- **Frases autosuficientes**, con sujeto y dato: "Rodrigo Andino es Tech Lead en…"
  se puede citar; "Me apasiona crear soluciones" no dice nada.
- **Hechos comprobables**: tecnologías, fechas, qué resolvió, link al repo o demo.
  Un número solo si es real y lo dio él.
- **Lo mismo en todos lados**: si el sitio, LinkedIn y GitHub dicen cargos
  distintos, el asistente elige cualquiera.
- **Todo en el HTML servido.** Nada importante solo dentro de la isla de Preact, de
  una imagen o detrás de un click.

`robots.txt` permite a propósito búsqueda, respuestas y entrenamiento
(`Content-Signal: search=yes, ai-input=yes, ai-train=yes`): a un portafolio le
conviene que lo conozcan. No bloquees bots sin que Rodrigo lo pida.

Para probarlo de verdad, después de publicar: preguntarle a cada asistente "¿Quién
es Rodrigo Andino, tech lead de Argentina?" y "¿Qué proyectos hizo con RAG?", y
comparar con `/llms.txt`. Lo que conteste mal suele faltar o estar ambiguo ahí.

## Cambiar una URL

El slug sale del `title`. Renombrar un proyecto cambia dos URL (es y en) y pierde lo
que Google ya sabía de ellas. Si vale la pena, en el mismo cambio agregá en
`vercel.json` una redirección permanente por idioma:

```json
"redirects": [
  { "source": "/projects/slug-viejo(/?)", "destination": "/projects/slug-nuevo/", "permanent": true }
]
```

El `(/?)` importa: la URL indexada termina en barra. Por eso no sirven los
`redirects` de `astro.config.mjs`, que en este sitio salen solo sin la barra
(comprobado en el build). En local no se puede probar: hacelo en el preview de
Vercel del PR, con y sin barra. Sumá también el `.md` si estaba enlazado.

## Ya decidido: no lo propongas de nuevo

- **Sin `FAQPage` ni reseñas**: no hay preguntas ni opiniones en la página.
- **La `meta keywords`** no la usa Google. Está, y no hace falta tocarla salvo que
  cambie el cargo.
- **Los slugs sin acentos** (`diseo`, `gestin`) son feos pero están indexados.
  Corregirlos es un proyecto con redirecciones, no un arreglo al pasar.
- **Contenido con `data-reveal`** está en el HTML y se ve sin JS: no es cloaking.
- **Dominio propio**: mientras sea `*.vercel.app`, no aplica nada de Cloudflare. Si
  se suma uno, cambian `site` en `astro.config.mjs`, `SITE_URL`, `robots.txt` y
  `scripts/check-site.mjs`, más la redirección del dominio viejo.

## Después de publicar

Search Console y Bing Webmaster ya están verificados (hay archivos en `public/`; no
los borres). Para una página nueva: pedir indexación ahí, y probar el link en el
Rich Results Test y en el Post Inspector de LinkedIn. Las cuentas son de Rodrigo:
pasale los pasos.
