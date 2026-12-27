---
name: imagenes-portafolio
description: Cómo entran y se sirven las imágenes del portafolio de Rodrigo — convertir capturas a WebP con npm run images, dónde va cada archivo, qué srcset y sizes usa cada pantalla, cuál es la imagen del LCP y qué necesita una og:image para verse bien al compartir. Usala cuando haya que sumar, cambiar u optimizar capturas o fotos, cuando el usuario mande un PNG o JPG, cuando una imagen se ve borrosa, pesada, cortada o no carga, o cuando el link compartido por WhatsApp o LinkedIn sale sin vista previa o recortado.
---

# Imágenes del portafolio

En un portafolio las capturas son el contenido, y también casi todo el peso.

## Sumar capturas a un proyecto

```bash
npm run images -- mi_proyecto ~/home.png ~/panel.jpg --dry-run   # ver qué haría
npm run images -- mi_proyecto ~/home.png ~/panel.jpg             # escribir
```

Convierte a WebP, limita a 2000 px de ancho, respeta la rotación del celular,
nombra `<dir>_1.webp`, `<dir>_2.webp`…, copia la portada a `public/` e imprime el
bloque para los dos JSON. Los `alt` van vacíos a propósito: escribilos en es y en.

- `<dir>` es snake_case y **no depende del título** (`omni_resto`).
- El orden de los archivos es el orden del visor. **El primero es la portada**, que
  en la página de proyecto se ve a pantalla completa: lo importante, lejos de los
  bordes, porque en el celular se recorta a los costados.
- Si el proyecto ya tiene imágenes, no pisa nada sin `--replace`. Mirá antes qué
  hay: con menos archivos nuevos que viejos, los que sobran quedan.

No achiques a mano ni conviertas dos veces: cada recompresión pierde calidad.
Usá siempre el original.

## Qué captura sirve

- La portada cuenta qué es el proyecto en un vistazo: pantalla principal con
  contenido real, nunca un login ni una tabla vacía.
- **Sin datos de clientes**: nombres, teléfonos, mails, precios internos, tokens
  en la URL. Este repo y sus imágenes son públicos, y quedan en la historia de
  git. Si hay algo así, pedí otra captura.
- 1400 px de ancho o más; el script avisa si es menos de 1000.
- Si alto/ancho > 1,5, la card pasa sola al formato vertical.

## Dónde vive cada cosa

| Imagen | Archivo | Quién la optimiza |
| --- | --- | --- |
| Todas las capturas | `src/assets/projects/<dir>/` | Astro, en el build |
| Portada para compartir | `public/projects/<dir>/<dir>_1.webp` | Nadie: sale tal cual |
| Fotos del bento y de contacto | `src/assets/main/` | Astro, en el build (estilo clásico). Para el pixel, `npm run pixel` las redibuja en `src/assets/pixel/portrait*.webp` |
| Portada de cada proyecto en el estilo pixel | `src/assets/pixel/covers/` | `npm run pixel -- <nombre>`, desde `scripts/pixel/covers/<nombre>.mjs`. Se dibuja, no se achica la captura: `add-project/portada-pixel.md` |
| Pixel art (escenas, reliquias, íconos) | `src/assets/pixel/` | Nadie: lo dibuja `npm run pixel`, no se edita a mano |
| Fondo del bento, íconos | `public/` | Nadie |

Todo lo que se muestra en una página va en `src/assets`. `public/` es para lo que
necesita una URL fija.

## Tamaños que se sirven

`getResponsiveImage` (`src/components/utils/responsive_image.js`) arma el `srcset`:
las versiones más chicas que el original, y el original al final sin recomprimir.

| Dónde | Anchos | `sizes` |
| --- | --- | --- |
| Card de la galería | 480, 720, 960, 1440 | 480 px (860 la destacada); en mobile, casi todo el ancho |
| Detalle | 700, 1400 | hasta 700 px |
| Lightbox | el original | — |

Si cambia el ancho con que se ve una imagen, cambiá `sizes` en el mismo commit.
Un `sizes` viejo hace bajar una imagen más grande de lo necesario o una borrosa,
y no da ningún error.

## LCP y saltos de layout

| Página | LCP | Cómo está |
| --- | --- | --- |
| Home | Retrato del bento | `loading='eager'`, `fetchpriority='high'` |
| Proyecto | Primera captura | igual |

Todo lo demás, `loading='lazy'`. Una sola imagen con prioridad alta por página:
si son dos, ninguna la tiene. Nunca `data-reveal` sobre la del LCP. Toda `<img>`
lleva `width` y `height`; `check:site` avisa si falta.

## Imagen para compartir (`og:image`)

- La home usa `public/og-image.jpg` (es) y `og-image-en.jpg` (en). **No se editan a
  mano**: `npm run og` las dibuja con el nombre, el cargo y la foto actuales. Corrélo
  cuando cambie alguno.
- Cada proyecto usa `public/projects/<dir>/og.jpg`: su portada entera en 1200×630,
  sobre ella misma desenfocada. También sale de `npm run og`: corrélo al sumar un
  proyecto o cambiar una portada (`check:content` avisa si falta, no si quedó vieja).
- Antes de subir una captura, acercate a diplomas, carnets y formularios: el DNI o un
  teléfono se leen al 100 %. Tapalos con color plano, no con un desenfoque leve.
- `public/img/rodrigo-andino.webp` es el retrato para buscadores (JSON-LD). Si cambia
  la foto del bento, cambiala también.
- El recorte habitual es **1,91:1 (1200×630)**. Lo que queda arriba y abajo de esa
  franja se corta: nada importante cerca de los bordes.
- Menos de 600 KB, o WhatsApp puede no mostrarla.
- Las redes guardan la vista previa vieja. Tras cambiarla, refrescá con el Post
  Inspector de LinkedIn.

## Texto alternativo

Qué se ve y para qué sirve, no "captura de pantalla": `Omni Resto - Mapa de mesas
con el estado de cada pedido`. En el idioma de cada JSON. Lo decorativo, `alt=''`.

## Verificar

`npm run check` (archivos, `alt`, medidas) y las capturas de `verificar-cambios`.
