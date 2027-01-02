---
name: ux-portafolio
description: Criterio de experiencia de usuario del portafolio de Rodrigo — para quién es, qué tiene que lograr cada sección, los recorridos que hay que probar en desktop y celular, y cómo se escriben los textos de interfaz en español rioplatense e inglés. Usala al diseñar o rediseñar una sección, decidir qué va primero, escribir o cambiar un botón, un título o un texto visible, o cuando se pida que el sitio convenza más, sea más claro, más fácil de usar o genere más contactos. Para cómo programarlo, seguí con diseno-portafolio.
---

# UX del portafolio

`diseno-portafolio` dice **cómo** se programa la interfaz. Esta, **qué** tiene que
lograr. Primero esta, después aquella.

## Para quién es

| Quién | Cuánto se queda | Qué busca |
| --- | --- | --- |
| Reclutador/a | Menos de un minuto, a menudo en el celular | Cargo, años, stack, CV, LinkedIn |
| Líder técnico | Unos minutos, en desktop | Proyectos reales, decisiones técnicas, código |
| Posible cliente | Un par de minutos, en el celular | Si hizo algo parecido y cómo escribirle |
| Asistente de IA | Una lectura del HTML o del `.md` | Hechos claros (skill `seo-ia-portafolio`) |

Cuando dos ideas compiten, gana la que ayuda a la primera fila en el celular.

## Qué tiene que lograr cada parte

- **Bento (primera pantalla):** quién es, qué hace, cómo contactarlo y el CV, sin
  scrollear. Es lo único que ve todo el mundo: cada tarjeta dice algo de Rodrigo
  (salvo la luna, que es un guiño). No hay una «ficha» aparte para quien contrata:
  Rodrigo la descartó, la información va acá.
- **Experiencia:** que se pueda recorrer salteando: cargo, empresa y fechas se leen
  de un vistazo; el detalle es para quien quiere más.
- **Proyectos:** saber **qué es** cada uno. En desktop la portada se ve limpia y el
  texto aparece al pasar el mouse: **decisión estética de Rodrigo, no la discutas**.
  En táctil y con teclado, el nombre se ve siempre.
- **Página de proyecto:** qué es, qué hizo él y los links a la demo y al código. La
  elegimos con Rodrigo: la portada a pantalla completa recibe, la primera pantalla ya
  tiene los links, y el panel cuenta el resto junto a las imágenes. Un bloque propio
  (`toy`) muestra qué hace. Termina en contacto y "Continuará…" con el que sigue.
- **Tecnologías:** confirmar el stack de un vistazo y probarlo: las nueve principales
  se ven sin tocar nada, y elegir una muestra dónde la usó. La pieza NotChatbot cuenta qué construye en su
  trabajo, con lo que conecta. Nunca niveles ni barras.
- **Contacto:** escribirle con un toque.

## Reglas que no se negocian

1. **Nada importante depende del hover** (salvo las cards, ver arriba). En una pantalla táctil no existe, y eso
   incluye tablets de más de 768 px. El ancho no dice si hay mouse: se pregunta con
   `@media (hover: hover)`.
2. **Una acción principal por pantalla.** Si todo resalta, nada resalta.
3. **Zonas táctiles** de 44×44 px para lo principal; 24×24 es el piso de la norma y
   lo que exige `check:ui`.
4. **Lo que hace algo parece que hace algo**, y lo que no, no. Un link externo avisa.
5. **Todo estado tiene respuesta**: filtro sin resultados, imagen que no carga,
   botón apretado, foco de teclado.
6. **Volver no pierde el lugar.** Del detalle se vuelve a la galería, no al inicio.
7. **El movimiento explica o no va.** Corto, una vez, y nunca demora leer.
8. **Los guiños no se explican ni estorban** (la luna que no es una luna, la luna de
   sangre). Quien no los encuentra no se pierde nada del perfil.
9. **Los dos temas y los dos idiomas son el mismo producto**, no uno bueno y otro
   traducido.
10. **Primero lo profesional.** Se entra en el estilo clásico; el pixel fantasy es una
    elección de quien visita, con el mismo contenido y las mismas funciones.

## Textos de interfaz

- **Español rioplatense**, de vos, natural: "Descargá el CV", "¿Tenés una idea?".
  Sin signos de más ni frases de relleno.
- **Inglés profesional**, escrito de cero. "Resume" para el CV; sin traducir modismos.
- **Un botón dice qué pasa al tocarlo**: "Ver código", no "Más". Sin puntos
  suspensivos salvo que algo esté cargando.
- El mismo concepto, siempre la misma palabra, en el nav, el título y el botón.
- El inglés suele ser más corto y el español más largo: probá el botón con el largo.
- Van en `src/i18n/ui.js`, en `es` y `en` a la vez. **No inventes logros ni números**
  sobre Rodrigo: preguntale.

## Recorridos para probar

Hacelos en 390 px y en desktop, con capturas (skill `verificar-cambios`) y no de
memoria. Si alguno cuesta más de lo que dice, hay algo para arreglar.

1. **CV en 10 segundos:** entrar y descargarlo sin scrollear en desktop, y con un
   solo gesto en el celular.
2. **¿Qué es esto?:** en el celular y en una tablet, ver la galería y decir de qué
   trata cada proyecto.
3. **Del interés al código:** abrir un proyecto, entender qué hizo y llegar al repo
   o la demo.
4. **Escribirle:** desde cualquier punto de la página, hasta el mail o LinkedIn.
5. **Con teclado:** los cuatro anteriores solo con Tab, Enter y Escape.
6. **Cambiar de idioma y de tema** y seguir donde estaba.

## Antes de rediseñar

1. Capturas del estado actual (`npm run capture`).
2. Decí en una oración **qué problema de quién** se resuelve. Si no sale, no hace falta.
3. Lo mínimo que lo resuelve, con los tokens y componentes que ya están. El bento, el
   celeste, las cards redondeadas y los paisajes pixelados (en su estilo) son la identidad: se afinan,
   no se cambian de paso.
4. Si cambia la identidad o el orden de las secciones, mostrale la idea a Rodrigo
   antes de programarla.

Para explorar una dirección visual nueva, sumá `frontend-design`. Para revisar contra
una lista externa, `web-design-guidelines`.
