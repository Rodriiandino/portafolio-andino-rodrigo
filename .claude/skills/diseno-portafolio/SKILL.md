---
name: diseno-portafolio
description: Cómo escribir UI en el portafolio de Rodrigo sin romper sus convenciones — los tokens del tema invertido de Layout.astro, el sistema de animaciones de entrada por scroll (data-reveal + IntersectionObserver), las animaciones ligadas al scroll del header y del nav inferior, los scripts compatibles con ClientRouter, la isla de Preact de la galería y cómo verificar todo en un navegador real. Usala SIEMPRE que haya que crear o modificar una sección, un componente, un estilo, una animación, un color o el layout responsive, y también cuando algo "anda en dev pero no en producción", un script deja de funcionar al navegar entre páginas, o un contenido no aparece al hacer scroll.
---

# Escribir interfaz en el portafolio

Astro 7 estático + CSS plano (sin Tailwind) + una sola isla de Preact (la
galería de proyectos). El sitio tiene siete mecanismos propios que no se
deducen leyendo un componente suelto. Esta skill trata de esos siete.

Para decidir **qué** mostrar y con qué texto, antes pasá por `ux-portafolio`. Para
imágenes, `imagenes-portafolio`.

## 1. Los colores son tokens semánticos, y el tema está invertido

Los tokens viven en `src/layouts/Layout.astro` (`:root` y `[data-theme='light']`).
En el tema claro **intercambian valores**: `--white` pasa a ser oscuro,
`--light-background` también, etc. Por eso un componente escribe
`color: var(--white)` y queda legible en los dos temas.

- Usá siempre las variables (`--white`, `--black`, `--light-blue`, `--sky-blue`,
  `--grey`…), nunca colores literales.
- **Son dos estilos y cinco paletas.** El **clásico** (claro y oscuro) es la primera
  impresión: sobrio, para quien contrata. El **pixel fantasy** lo activa quien quiere,
  desde el botón de sol/luna: amanecer (claro), noche azul (oscuro) y luna de sangre,
  que reemplaza al oscuro ciertas noches (`src/lib/blood-moon.js`). Un token nuevo va en
  las cinco. `--ember` es solo para lo elegido o encendido, no un segundo color de marca.
- **El CSS base de un componente es el clásico.** Lo pixel va aparte, bajo
  `[data-style='pixel']` (`:global([data-style='pixel']) .clase` en un `<style>` con
  scope). Dos íconos en un lugar: `data-icons` en el padre, adentro el SVG clásico y el
  `PixelIcon`. Algo de un solo estilo: `classic-only` o `pixel-only`.
- Botones, chips y links con forma de botón: `border-radius: var(--radius-control)`
  (píldora en el clásico, esquina corta en el pixel). Títulos: `var(--font-title)`.
- No "arregles" los nombres: habría que migrar todos los componentes juntos.
- Tamaños de texto: la escala fluida `--step--2` … `--step-5` (`clamp()`), ya
  responsive. Sombras: `--shadow-elevation-low | medium | high`.

Todo cambio visual se revisa en **los dos estilos, sus paletas y los dos idiomas** (`/` y `/en`),
en desktop y en mobile.

## 2. Las entradas por scroll son un atributo: `data-reveal`

Para que un bloque aparezca al hacer scroll alcanza con marcarlo:

```astro
<h2 data-reveal='up'>…</h2>
<li class='timeline__item' data-reveal='up'>…</li>
<div class='contact__img' data-reveal='left'>…</div>
```

Valores: `up`, `down`, `left`, `right` (dirección del **movimiento**: `left`
entra desde la derecha), `fade`, `zoom`, `rise` (sube más y crece: cards),
`title` (se escribe de izquierda a derecha y el ícono salta; ya lo llevan
`SectionTitle` y `BlockTitle`) y `stagger` (va en el contenedor de una lista
corta: entran sus **hijos** en cascada, con un solo elemento observado).

Lo demás que se mueve, y dónde está:

| Qué | Dónde |
| --- | --- |
| Primera pantalla de un proyecto (nombre, botones, foto que se asienta) | CSS en `Project.astro`, sin JS. El nombre no parte de invisible: puede ser el LCP |
| Imagen de «Continuará…» que se acerca y línea de Experiencia que crece | `view-timeline` con longhands; sin soporte, quedan quietas en su lugar |
| Cards que se inclinan hacia el mouse | `data-tilt` + `dom/tilt.js`. Un solo bucle por cuadro, sin transición de CSS: con cada movimiento volvía a empezar y se sentía trabado. A saltos en pixel también se probó: Rodrigo lo sintió como lag |
| Luces de Tecnologías que prenden de a una | CSS en `Skills.astro`, con `--i` |
| Línea de carga si la página siguiente tarda más de 150 ms | `html[data-loading]` + `dom/navigation.js` |
| El camino de Experiencia: el mundo aparece mientras alguien lo camina, una vez | CSS en `Way.astro`, con `data-revealed`, en la forma ancha |
| El camino en el celular: el personaje trepa y baja a la altura de lo que se lee | CSS en `Way.astro`: `position: sticky` en la escalera y los pasos con `view-timeline`. Sin JS |
| Las salas de los estudios prenden la luz al llegar | CSS en `Study.astro`, con `data-revealed` |
| Los verbos de la frase se encienden de a uno al entrar, una vez | CSS en `Phrase.astro` |
| 404: los números caen y el del medio se balancea | CSS en `404.astro` |

El catálogo sale de los portafolios de Trinidad y RSDesign, escrito en CSS: no hace
falta ninguna dependencia de animación. En el estilo pixel, lo chico va con
`steps()`. Nada se repite para siempre: más de 5 s pide un botón de pausa (WCAG 2.2.2).

El contrato tiene dos mitades y no hace falta tocar ninguna para usarlo:

- **CSS** (`Layout.astro`, bloque "Scroll reveal"): oculta
  `[data-reveal]:not([data-revealed])` **solo** bajo `html.js` y con
  `prefers-reduced-motion: no-preference`, y corre el keyframe cuando el
  elemento recibe `data-revealed`. Sin JS, con movimiento reducido o al
  imprimir, el contenido simplemente está.
- **JS** (`src/components/dom/reveal.js`): un `IntersectionObserver`
  (`threshold: 0.1`, `rootMargin` de 100 px por abajo, para que al verse ya
  esté a mitad de camino) pone `data-revealed` una sola vez por elemento.

Reglas que se rompen en silencio:

- **El escalonado es por tanda, no por posición en la página.** Los elementos
  que el observador ve entrar juntos cascadean en orden del DOM, 70 ms por
  paso, con tope de 3 pasos. Uno que entra solo aparece sin espera. Atar el
  retardo a la posición global hace que la espera crezca con el scroll
  (pasó en `Rodriiandino/rsdesign`, de donde sale este sistema: la tarjeta 27
  de `/proyectos` tardaba 2,5 s en aparecer). En mobile (≤ 768 px) no hay
  escalonado.
- **El estado vive en atributos, nunca en clases.** Preact maneja el `class` de
  las cards y borraría una clase agregada desde afuera en el próximo render.
- **Contenido que se renderiza después de la carga entra solo**: un
  `MutationObserver` observa los `[data-reveal]` que se agreguen después de cargar.
  No hace falta cablear nada.
- **Los keyframes animan `translate`/`scale`, no `transform`, y solo tienen
  `from`.** Con `animation-fill-mode: backwards`, al terminar el elemento vuelve
  a sus propios estilos: los `transform` de hover siguen funcionando. Si
  agregás un keyframe nuevo, respetá las tres cosas. La excepción es un
  elemento que en hover anima la **misma** propiedad individual (`scale` con
  `zoom`): durante la entrada, la animación la pisa.
- **Lo filtrado no se desmonta: lleva `hidden`.** Los 16 proyectos están
  siempre en el HTML (los leen los buscadores y los asistentes); los filtros solo
  muestran y esconden. Un `[data-reveal]` con `hidden` se revela
  recién cuando aparece. `Layout.astro` tiene `[hidden] { display: none !important }`
  porque un `display` propio le ganaría a la regla del navegador.
- **El foco de teclado revela al instante** (`data-revealed='instant'`, sin
  animación). Esa regla tiene la misma especificidad que las de animación y va
  después: si la movés arriba, pierde y el foco anima de nuevo (ya pasó).
- **No marques contenido de arriba del todo** (el bento): ocultarlo atrasa el
  LCP y ya tiene su propia animación de carga.
- **No anides `data-reveal`**: el hijo esperaría al padre y animaría dos veces
  la misma zona.

## 3. Header y nav inferior: animaciones ligadas al scroll

`Header.astro` y `Nav.astro` usan `animation-timeline: scroll()`: el header se
desvanece y el nav inferior sube en los primeros 300 px de scroll (el nav, en
200 px por debajo de 850 px de ancho).

**Escribí siempre los longhands** (`animation-name`, `animation-timing-function`,
`animation-fill-mode`, `animation-timeline`), nunca el shorthand `animation`
junto a `animation-timeline`. Vite 8 minifica con lightningcss, que fusiona
ambos en `animation: linear both fadeOut scroll()`, un valor inválido que el
navegador descarta entero: en dev funciona y en producción el header no se
esconde nunca (fue el bug del PR #15). Para un `view()` vale lo mismo.

Si tocás esto, revisá el CSS **compilado**, no el fuente:

```bash
npm run build
grep -rhoE 'animation[^;}]*scroll\(\)[^;}]*' .vercel/output/static | sort -u
```

### Que no se sienta lag

La regla está en "Trampas" de `AGENTS.md`: solo propiedades que mueve el
compositor. Cómo se resolvió acá cada caso, para copiarlo:

- **Texto que se ilumina** (`verb-hint`): la luz es un `::after` que cambia de
  `opacity`; el color del texto no se anima.
- **Cuadros de un sprite** (`burn`, `way-step`): la tira entera va en un
  `::before` ancho que se corre con `transform` dentro de una caja con
  `overflow: clip`; no se mueve `background-position`.
- **Un SVG**: `transform`, no `scale`/`translate`/`rotate` sueltos (el
  compositor no los toma en SVG).
- **`pointer-events` junto a un scroll** (`project-stage.js`): desde el evento de
  scroll. Un solo keyframe no compuesto deja toda la animación en el hilo
  principal.
- **Portadas**: ninguna pantalla baja el original si pasa de 1920 px
  (`Projects.astro`); decodificarlo trababa el scroll.

Para medirlo, una traza de Chrome mientras se baja: en reposo no tiene que haber
eventos `Paint`, y ningún evento `Animation` con `compositeFailed`.

## 4. Todo script del cliente escucha `astro:page-load`

El sitio usa `<ClientRouter />`: al navegar no se recarga el documento y
`DOMContentLoaded` corre una sola vez en toda la sesión. Listeners, observers e
intervalos se enganchan en `astro:page-load`, y lo que quede corriendo se corta
en `astro:before-swap` (como el reloj de `bento.js` o el observador de
`reveal.js`). Ojo con duplicar listeners sobre elementos que persisten.

**Lo que el JS deja en `<html>` no sobrevive al swap.** ClientRouter copia los
atributos del `<html>` entrante, que llega tal cual lo mandó el servidor. Por
eso el script inline del `<head>` de `Layout.astro` repone en
`astro:before-swap` la clase `js` (sin ella el contenido revelado parpadea) y el
tema (`dark` + `data-theme`, si no la página vuelve a claro hasta el
`page-load`). Si agregás otra marca en `<html>`, reponela ahí mismo.

Un estilo que dependa de algo que pone el JS se prueba **navegando por un
link**, nunca recargando: recargar siempre funciona y esconde el bug.

## 5. La galería es la única isla, y es Preact 10

`ProjectsGallery.jsx` (+ `ProjectsGalleryCard.jsx`) se hidrata con
`client:visible`. No subas a Preact 11: con `@astrojs/preact` 6.1 la isla no
hidrata y no da error. `Projects.astro` calcula en build el `srcset`, el
`width`/`height` y la clase `vertical` de cada portada y solo pasa a la isla los
campos que usa; mantené ese recorte. Para hooks y renders, la skill
`vercel-react-best-practices` aplica casi entera a Preact.

## 6. La página de proyecto

`Project.astro` es una sola plantilla; cada proyecto la hace suya con tres campos
del JSON: `accent`, `toy` y `highlights`.

- **El color sale de `accent`.** `--accent-solid` es el color tal cual (bordes,
  brillos y botones, con `--accent-ink` encima). Para **texto** usá siempre
  `--accent`: en el tema claro lo oscurece hasta que se pueda leer.
- **La portada se mueve con el scroll, nunca con un reloj** (`project-stage.js`,
  desde 1101 px). Solo anima `transform` y `opacity`, y mide el visor para caer
  exactamente encima: si cambiás el tamaño o el `padding` del visor no hay que
  tocar nada, pero `check:project` tiene que seguir en verde.
- **En el celular nada viaja**: la portada queda quieta, el contenido sube por
  encima y las imágenes son una tira con el scroll propio del navegador
  (`scroll-snap`). No le agregues gestos a mano.
- **La imagen del visor sigue la sección que se está leyendo** (`data-shot`) hasta
  que la persona elige una; desde ahí manda ella.
- **Un elemento con `view-transition-name` no se centra con `translate`**: hay
  navegadores que lo aplican dos veces y la imagen llega corrida. `top`/`left` con `calc`.
- **La página cambia cuando la portada ya se puede pintar** (`cover-transition.js` la
  espera, 700 ms como mucho): si no, la card crece hacia una caja vacía.
- **`view-transition-name: project-cover`** une la card con la portada. Tiene que
  haber uno solo por página: `cover-transition.js` se lo pone a la card recién
  cuando se la toca.

### Sumar un bloque interactivo

Un juguete chico que muestra qué hace el proyecto. Máximo 1 KB de JS.

1. `src/components/project/toys/Nombre.astro`: recibe `copy` e `images`. Sus
   scripts arrancan con `onToy('nombre', root => …)`, que ya resuelve ClientRouter.
2. Textos en `src/i18n/toys.js`, en es y en (`check:content` compara la forma).
3. Registralo en `Toy.astro` (los estilos comunes `.toy*` están ahí) y poné
   `"toy": "nombre"` en los dos JSON.
4. Una línea en `TOYS`, en `scripts/check-project.mjs`: qué se toca y qué cambia.

Que se entienda sin instrucciones, que ande con teclado, que un resultado que
cambia esté en una región `aria-live` y que no parezca un formulario real.

## 7. El estilo pixel fantasy y la hoguera de Tecnologías

Es la parte personal del sitio, y se elige: dark fantasy y Star Wars, en pixel art y con los
colores de la paleta. **Rodrigo lo pidió sutil**: acompaña al contenido, no compite.

- **El arte se dibuja por código** (`scripts/pixel/`, `npm run pixel`), una vez por
  paleta, y se sirve como fondo CSS con `image-rendering: pixelated`, siempre a un
  múltiplo entero de su tamaño: a 1,5x los píxeles salen desparejos.
- **Es decoración**: va como fondo o con `aria-hidden`, nunca con un dato que no esté
  también en texto. Nada de estrellas ni tramado detrás de un párrafo.
- **Lugares:** las escenas de las tarjetas del bento (`scripts/pixel/bento.mjs`), el horizonte que tienen debajo, la hoguera de Tecnologías, las salas
  de Experiencia, el castillo del footer (`port.mjs`; en el clásico, el puerto de `shore.mjs`), la tarjeta de la luna (al tocarla es una estación) y un ícono por título.
  Una sección nueva suma su ícono en `sprites.mjs`; no hace falta otra escena.
- **Los marcos salen de `src/styles/frames.css`**: esquina escalonada, labio en sombra, todo con
  `box-shadow` (un `clip-path` sobre algo que se mueve cuesta una capa). Sumá la clase a la
  lista que toque (tarjeta, botón, etiqueta) y cambiá solo `--ring`, `--low` o `--inner`. El
  marco se dibuja por fuera: necesita su `margin` y que nadie lo recorte con `overflow`.
  Trampa: un selector compuesto (`.a .b`) dentro del `:is()` sube el peso de **toda** la lista y
  deja sin efecto las variantes de más abajo; va aparte, separado por coma.
- **La letra gótica es solo para títulos**: secciones (`SectionTitle.astro`), nombre del
  proyecto y sus bloques (`BlockTitle.astro`). Nunca texto corrido ni botones.
- **Íconos: `PixelIcon.astro`** con un dibujo de `scripts/pixel/logos.mjs` (16×16, una
  letra por píxel; `x` toma el color del texto). Van a un múltiplo de 18 px (16 más el
  contorno): 18, 36, 54, 72. Los de colores traen su contorno oscuro solos.
- **Los retratos salen de las fotos** de `src/assets/main` con `portrait.mjs`: pocos
  colores, la mayoría para la cara. Si cambia una foto, ajustá el recorte (`crop`,
  `face`) en `pixel-art.mjs`, corré `npm run pixel` y mirá los ojos y la boca de cerca.
- **La portada de cada proyecto es un lugar de este mundo**, dibujado a partir de su
  captura (`scripts/pixel/covers/`): la tienda, la cantera, el invernadero. Achicar la
  captura ya se probó y Rodrigo lo rechazó. Cómo se hace una:
  `.claude/skills/add-project/portada-pixel.md`. Las demás imágenes del proyecto son
  las capturas reales, y la portada abre la suya al tocarla.
- **En la página de proyecto**, en los dos estilos, en desktop la portada va a la derecha y
  el título a su izquierda (`--side`), tan grande como deja su palabra más larga
  (`--longest`). La unión se deshace: en puntos de imprenta en el clásico
  (`halftone-*.svg`) y en píxeles en el otro (`dissolve-*.webp`). En el celular la portada
  es el cielo y el suelo sube detrás del título: `--paper`, con el color del proyecto, o
  `land-*`. `--tint` dice cuánto color; más que eso y el subtítulo no se lee en el oscuro. `project-stage.js` se vuelve a armar al cambiar de estilo, porque
  la portada tiene otro lugar en cada uno.
- **La portada va dos veces en el HTML**, `classic-only` y `pixel-only`, con
  `loading='lazy'`: la escondida no se descarga. Para buscar «la imagen» desde JS, la
  que cumple `checkVisibility()`.
- **Los controles son de un juego, no de una web**: el nav de abajo es una barra de
  objetos con una casilla por sección, y chips, interruptor y botones tienen esquinas
  cortas y se encienden en `--ember`. Un control nuevo sigue eso.
- **Lo que se mueve** (llamas, agua) usa `steps()` y se queda quieto con movimiento
  reducido.

En Tecnologías (`Skills.astro`), cada una de las nueve principales es una reliquia en un estante (en
el clásico, la ficha de una app sobre una superficie limpia), y las demás son botones con su dibujo en la torre de abajo; elegir cualquiera enciende, con su `accent`, los proyectos donde la usó. Los íconos de «Mi stack», en el
bento, abren su reliquia (`data-tech`).

- **La torre:** cada área tiene su sala en `scripts/pixel/tower.mjs`, dibujada una sola
  vez con dos pinceles (pixel con 4 cuadros, y plano para el clásico). Las cosas van
  desde la columna 52: a la izquierda, sobre la pared, va el nombre. Se mueve la tira de
  cuadros con `transform` y por tandas de menos de 5 s. Por debajo de 900 px son pisos
  cerrados: la misma lista, en una línea e `inert`. Al abrir no se anima el alto: los
  pisos de abajo se deslizan desde donde estaban (`slide` en `stack-panel.js`).
- **Las escenas anchas** (`scripts/pixel/stage.mjs`, 200×46, 4 cuadros) son tres: el viaje, el
  revisor y los pods. Usan los mismos pinceles que la torre (`brush.mjs`) y la misma clase
  (`.scene`, más `.scene--wide`). En el celular se ven unas 150 columnas del centro: lo
  importante va entre la 25 y la 175. Por debajo de 380 px el píxel baja a 1,5.
- **Las paredes** (`--wall`, `--bricks`, `--plank`…) salen de la clase `walls`, definida en
  `Skills.astro`. La usan también el bento (Mi Stack, el CV) y las salas de los estudios.
- **Un fondo del clásico no puede ser del color de lo que va encima**: la piedra plana es casi
  `--dark-blue`, el fondo de las cards. Detrás de un dibujo va `--wall`.
- **Todo sale de los datos** (`stack.js`, `technologies`, `experience_*.json`) en el
  build. `stack-panel.js` mueve `data-on`, escribe la frase de las que no son reliquia y aviva el fuego.
- **El panel tiene una vista por vez** (`data-view`): la del viaje de un mensaje por NotChatbot
  (`data-trip-open`, **abierta al entrar**: lo pidió Rodrigo), la de dónde usó una tecnología, y
  la de un programa (VSCode, Figma…). Viaje y programa encienden sus tecnologías en las nueve y
  en la lista (`data-lit`), y la leyenda junto al título dice por qué.
- **Toda tecnología se puede tocar.** Un nombre suelto entre botones se ve como un error. Si nada
  dice dónde la usó, va en `tools` de `stack.js` con lo que hace ahí: `check:content` avisa.
- **Lo que se destaca de su trabajo** (`feats`) va bajo el panel, siempre a la vista: el revisor
  de código, con enlaces a los productos del mismo tipo, y los pods con GPU.
- **Los logos van con los colores vivos de `K`** (`v u U i I a y z q Q j J`). Los suaves son para
  las escenas: en un logo se ven pálidos.
- **En el clásico, los logos son fichas** (`scripts/logos/tiles.mjs`): `logos.webp` (180 px) para las
  primeras `BIG` de la hoja, que se ven grandes, y `logos-small.webp` (72 px) para todas. Van como
  imagen y no como SVG en el HTML, que está en su tope de peso. Siempre con su color: lo elegido se
  marca con el borde y el fondo de su superficie, nunca apagando el logo.
- **`relics.webp`** trae todos los dibujos de `logos.mjs`, la runa primero: el lugar de cada
  uno lo da `relicIndex(name)`, nunca un número a mano.
- **Nada cambia de alto ni de lugar al elegir.** Las frases comparten una celda, y las vistas
  otra, así el panel mide siempre lo que el más alto. `check:reveal` lo comprueba.

## 8. Lo que se rompe sin avisar

- **Las cards de proyectos muestran título y datos al pasar el mouse. Lo decidió
  Rodrigo por estética: no lo cambies ni lo propongas.** Lo que sí se cuida: con el
  foco de teclado también aparecen, en pantallas táctiles
  (`(hover: none) and (pointer: coarse)`) y en el celular se ven siempre, y el texto
  está siempre en el HTML.
- **Fuera de eso, nada importante solo en `:hover`.** En una pantalla táctil no existe, y hay
  tablets de más de 768 px. Preguntá por el mouse con `@media (hover: hover)`, no
  por el ancho, y repetí el estado en `:focus-within`.
- **`<html>` y `<main>` esconden el desborde horizontal**: algo que se sale del
  ancho no hace aparecer una barra, queda cortado. Lo encuentra `check:ui`.
- **Enlace que cubre la card** (`.item__title a::after`): el enlace no puede tener
  `transform`, porque pasa a contener al `::after` y la zona se achica al título.
- **`<details>` abierto por CSS en desktop** (Experiencia) usa `::details-content`
  dentro de `@supports selector(…)`: sin soporte queda el botón, nunca un texto
  inaccesible.
- **Íconos SVG sin `id`.** Un ícono se usa varias veces por página y el `id` (de un
  `clipPath` o un degradado) queda repetido. Los recortes que exporta Figma casi
  siempre sobran: borralos.
- **Zonas táctiles** de 24 px como mínimo y 44 px para lo principal.
- **Texto de 12 px o más.** `em` dentro de `em` se multiplica: medí el resultado.

## Verificar

```bash
npm run check                   # contenido, lint, build y HTML compilado
npm run check:browser           # check:ui + check:reveal + check:project
npm run with:preview -- "npm run capture -- --only=projects"
```

Qué corre cada uno y cuándo alcanza con menos está en `verificar-cambios`. Un
cambio visual no está listo hasta que miraste las capturas.

`check:reveal` (`scripts/check-reveal.mjs`) maneja un Chrome headless por el
protocolo de DevTools, sin instalar nada: recorre la home en es/en, desktop y
mobile, prueba "Ver todos", una ida y vuelta con ClientRouter, movimiento
reducido, sin JS, el foco de teclado y el header/nav. Correlo después de
cualquier cambio en `data-reveal`, `reveal.js`, el bloque de CSS o las
animaciones del header y el nav.

Para mirar a ojo, el preview del navegador (`.claude/launch.json`). Ojo: si el
panel del navegador está oculto, la pestaña casi no pinta frames (≈3 fps, sin
`requestAnimationFrame`) y el observador no dispara: un "no aparece" visto ahí
no prueba nada. Confirmalo con `check:reveal`.
