# CLAUDE.md

@AGENTS.md

Todo lo de arriba (stack, mapa, reglas de contenido, trampas) aplica. Esta sección agrega solo lo específico de Claude Code.

## Cómo trabajar acá

- Hablale al usuario en español. El contenido del sitio siempre se edita en **es y en a la vez**; nunca dejes un idioma para "después".
- Ante un pedido de contenido ("agregá este proyecto", "actualizá mi experiencia", "cambiá mi cargo"), usá las skills del proyecto antes de tocar archivos a mano:
  - `/add-project`: alta, edición o reorden de proyectos (JSON es/en + imágenes en `src/assets` y `public`).
  - `/update-profile`: cargo, años de experiencia, trabajos, estudios, cursos, stack y textos SEO.
- Cerrá todo cambio con `npm run check`. Si tocaste estilos, componentes o animaciones, además `npm run check:browser` y **mirá las capturas** en los dos estilos (clásico y pixel), los dos temas, los dos idiomas, desktop y mobile (la página de proyecto cambia de layout por debajo de 1100px). El detalle está en la skill `verificar-cambios`. Si `node_modules` no existe, pedile al usuario que corra `! npm install` (no instales nada sin permiso).
- El repo es **público**: nada de datos de clientes, ni información interna de otros proyectos, en código, capturas, skills o PRs.
- No hagas push a `main` sin pedido explícito: eso dispara el deploy de producción en Vercel.

## Qué skill usar

Primero la **propia**: conoce el repo, sus decisiones y sus trampas. La genérica se suma solo si la propia no alcanza. No cargues varias del mismo tema: se repiten entre sí.

| Tema | Propia (primero) | Genérica (si hace falta) |
| --- | --- | --- |
| Proyectos | `add-project` | |
| Perfil, experiencia, stack | `update-profile` | |
| Qué mostrar, recorridos, textos de interfaz | `ux-portafolio` | `web-design-guidelines` para revisar contra una lista |
| Programar secciones, estilos, animaciones | `diseno-portafolio` | `frontend-design` para una dirección visual nueva |
| Imágenes y vista previa al compartir | `imagenes-portafolio` | |
| SEO, JSON-LD, visibilidad en IA | `seo-ia-portafolio` | `schema` (un tipo nuevo), `ai-seo` (estrategia de IA), `seo-audit` (diagnóstico de posicionamiento), `site-architecture` (páginas o URLs nuevas) |
| Accesibilidad | `diseno-portafolio` | `better-accessibility` al escribir UI, `accessibility` para auditar contra WCAG 2.2 |
| Performance | `imagenes-portafolio` | `core-web-vitals` para LCP/CLS/INP, `performance` para el resto |
| Astro 7 | | `astro`, y el MCP `astro-docs` |
| La galería (Preact) | `diseno-portafolio` | `vercel-react-best-practices` (ignorá Next.js/RSC) |
| Verificar y mostrar un cambio | `verificar-cambios` | `web-quality-audit`, `best-practices` antes de un release grande |

`seo` y `seo-geo` quedan cubiertas por las de arriba. Las genéricas vienen de `npx skills` (fuentes y hashes en `skills-lock.json`; actualizar con `npx skills update -p`): **no las edites**, lo propio del repo va en las propias.

Si están instaladas en tu Claude Code: `emil-design-eng` (pulido de animaciones), `cloudflare:web-perf` (medir producción) y `deploy-to-vercel` con el MCP `vercel-personal`.

## Agentes y auditoría

| Para | Qué |
| --- | --- |
| Revisar un diff antes de commitear | agente `revisor-portafolio` |
| Auditoría completa | comando `/auditar-web`: mide una vez y lanza los cinco auditores en paralelo |
| Una sola área (solo reportan, no editan) | `auditor-ui-ux`, `auditor-seo`, `auditor-accesibilidad`, `auditor-performance`, `auditor-contenido` |

Los agentes viven en `.claude/agents/` y cargan solos la skill propia de su tema: no hace falta explicarles el repo.

## Hooks

Definidos en `.claude/settings.json`, corren solos al editar:

- `protect-files.mjs` frena la edición a mano del lockfile y de lo generado (`dist/`, `.astro/`, `.vercel/`).
- `format-file.mjs` pasa Prettier al archivo editado de `src/` o `scripts/`.

## Cuando aprendas algo

Una trampa nueva del repo va en la skill propia de su tema (o en "Trampas" de `AGENTS.md` si es general), en el mismo PR que la descubrió. Si se puede medir, va además en un script de `scripts/`. No dupliques: un dato, un lugar.

## Notas

- Los scripts de `seo-geo` usan la API paga de DataForSEO (`DATAFORSEO_LOGIN`/`DATAFORSEO_PASSWORD`). Sin credenciales, usá solo sus guías y referencias. No los corras sin que el usuario lo pida.
- No se instaló ninguna skill específica de Preact (las que hay tienen muy poca adopción).
- Sin Playwright a propósito: los chequeos manejan Chrome directo (`scripts/lib/chrome.mjs`), sin dependencias.

## Visibilidad para crawlers de IA

El sitio está en `*.vercel.app`, **no detrás de Cloudflare**, así que hoy no aplican AI Crawl Control, Markdown for Agents ni el robots.txt administrado con Content Signals: todos necesitan el dominio proxiado por Cloudflare (dominio propio con DNS en Cloudflare). Mientras tanto, la visibilidad se resuelve en el repo: `public/robots.txt` con bots de IA explícitos y la línea `Content-Signal`, `llms.txt`/`llms-full.txt` generados desde los JSON, versiones Markdown de las páginas y JSON-LD. Para la parte de Cloudflare, usá el plugin global `cloudflare` (skills `cloudflare`, `cf-cli`, `web-perf`).

## MCP

- `.mcp.json` registra el MCP oficial de la documentación de Astro (`astro-docs`). Consultalo antes de usar APIs de Astro que no conozcas bien: el proyecto está en Astro 7 y la API cambió mucho entre versiones (por ejemplo, `ViewTransitions` pasó a `ClientRouter`).
- Vercel: usá solo `vercel-personal` (este es un proyecto personal). Nunca la cuenta de trabajo.
