---
name: verificar-cambios
description: Qué comando corre para comprobar cada tipo de cambio en el portafolio de Rodrigo y qué agarra cada uno — check:content, lint, build, check:site (HTML compilado), check:ui (medidas en Chrome), check:reveal (animaciones), check:project (páginas de proyecto) y capture (capturas en los dos temas, idiomas y tamaños). Usala SIEMPRE antes de decir que algo quedó listo, antes de commitear o abrir un PR, después de actualizar dependencias, y cuando algo "anda en dev pero no en producción", no aparece, o hay que mostrar cómo quedó una pantalla.
---

# Verificar un cambio

No hay tests unitarios: la verificación son estos comandos. Van de más barato a
más caro. Corré los que correspondan al cambio, no todos siempre.

| Comando | Tarda | Qué agarra que los otros no |
| --- | --- | --- |
| `npm run check:content` | 1 s | Un idioma sin el otro, slugs repetidos, imágenes que faltan |
| `npm run lint` | segundos | Errores de JS y de accesibilidad en el marcado |
| `npm run build` | segundos | Imports rotos, `getStaticPaths`, APIs de Astro mal usadas |
| `npm run check:site` | 1 s | En el HTML **compilado**: links, anclas e imágenes rotas, `id` repetidos, canonical, hreflang recíproco, JSON-LD que apunta a la nada, `llms.txt` y sitemap completos, todos los proyectos enlazados desde la home, la 404, animación ligada al scroll que lightningcss rompió, peso de la home |
| `npm run check:ui` | ~2 min | En Chrome: contenido cortado de 320 a 1920 px en los dos estilos, contraste AA en las cinco apariencias (`LOOKS` en `scripts/lib/chrome.mjs`), zonas táctiles chicas, controles sin nombre, imágenes que no cargan, tipografía que no es la del sitio |
| `npm run check:reveal` | ~2 min; en partes a la vez con `-- --part=home`, `pages` o `behavior` | Entradas por scroll en la home, un proyecto y el 404, cards que se inclinan, línea de carga, ClientRouter, movimiento reducido, sin JS, foco, header y nav, "Ver todos", filtros, el panel de Tecnologías, el de apariencia y la luna de sangre |
| `npm run check:project` | ~2 min | En las 32 páginas de proyecto (las de español en el estilo clásico, las de inglés en el pixel): que la portada encaje en el visor y que responda cada bloque interactivo. Además miniaturas, lightbox, tira y pantalla apaisada en celular, ida y vuelta, movimiento reducido, sin JS |
| `npm run capture` | ~1 min | Nada por sí solo: saca las capturas para **mirarlas** |

`npm run check` encadena los cuatro primeros. Los cuatro últimos
necesitan el sitio servido, y un comando lo levanta y lo baja solo:

```bash
npm run build
npm run check:browser                                    # check:ui + check:reveal + check:project
npm run with:preview -- "npm run capture -- --lang=es"   # cualquier otro
```

## Qué correr según lo que tocaste

| Cambio | Mínimo |
| --- | --- |
| Textos, proyectos, experiencia | `check:content`, `build`, `check:site` |
| Estilos, componentes, layout | `check`, `check:ui` y **mirar** `capture` |
| `data-reveal`, `reveal.js`, header, nav, `<html>`, ClientRouter | lo anterior + `check:reveal` |
| Página de proyecto, visor, un bloque interactivo, `accent`/`toy` | `check`, `check:ui`, `check:project` y **mirar** `capture` |
| La galería (Preact) | lo anterior: `check:reveal` prueba "Ver todos" y los filtros |
| Colores, `scripts/pixel`, `blood-moon.js` | `npm run pixel` si cambió el arte, `check`, `check:ui`, `check:reveal` y **mirar** `capture` |
| El panel de Tecnologías, `stack.js`, `technologies` de un proyecto | `check`, `check:ui`, `check:reveal` y **mirar** `capture` |
| SEO, JSON-LD, `llms.txt`, rutas | `check` |
| Dependencias | todo |
| Solo documentación o skills | nada de esto |

## Mirar las capturas

Un chequeo en verde no dice que quedó bien: dice que no está roto. Para un cambio
visual sacá solo lo que cambió y abrí las imágenes con Read:

```bash
npm run with:preview -- "npm run capture -- --only=projects --lang=es"
```

Quedan en `.captures/` (fuera de git) con nombres como
`home-mobile-dark-projects.png`. Mirá los dos estilos: clásico (`light`, `dark`) y pixel (`dawn`, `night`, `blood`), desktop y mobile. Con `--theme=night` sale uno solo. Para el
antes y después, sacá las del `main` con `--out=.captures/antes`.

## Trampas

- **El Chrome de los chequeos no tiene mouse.** Una regla con `(hover: none)` a secas
  se activa ahí y las capturas de desktop mienten: sumale `(pointer: coarse)`.
- **Dev no es producción.** Vite minifica el CSS en el build y puede romper reglas
  que en dev andan. Todo se comprueba sobre el build.
- **Un cuadradito en una captura es un emoji que se coló** (a la VPS le falta esa fuente).
  El sitio no lleva ninguno, ni `↗`, que en el iPhone se vuelve emoji: `check:site` lo frena.
- **El contraste sobre fotos o degradados no se calcula**: `check:ui` lo saltea.
  Ahí la única prueba es la captura.
- **El panel del navegador oculto no pinta frames.** Lo animado se ve vacío sin que
  haya bug. Confirmá con `check:reveal`.
- **Un aviso (`!`) no corta, un error (`✗`) sí.** Los avisos conocidos están bien
  como están o esperan una decisión: no los "arregles" de paso en otro cambio.

## Si algo se rompió y ningún comando lo vio

Agregá el chequeo junto con el arreglo, en el script más barato que lo pueda ver
(contenido → HTML compilado → navegador). Después comprobá que **falla** con el
bug puesto: un chequeo que nunca viste fallar no prueba nada.

## En la VPS

Lo pesado va de a uno y con tope de memoria, **Chrome incluido** (suelto, un pico de
memoria mata el hilo entero):

```bash
export CHROME_PATH=$(ls -d ~/.t3/tools/chrome-headless-shell/linux64/*/chrome-headless-shell | tail -1)
export CHROME_ARGS=--no-sandbox
t3-qa-pesado -- npm run build
t3-qa-pesado -- npm run check:browser
```

## Al cerrar

Decí qué corriste y qué dio, con los números. Si algo no se pudo probar, decilo
también.
