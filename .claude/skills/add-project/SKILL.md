---
name: add-project
description: Agrega, edita, reordena o quita un proyecto del portafolio de Rodrigo (src/data/projects_es.json + projects_en.json + imágenes en src/assets/projects y public/projects). Usala siempre que el usuario pida sumar un proyecto nuevo, actualizar la descripción, las tecnologías, los links, el estado o las capturas de un proyecto existente, destacar uno o cambiar el orden de la galería, aunque no nombre los archivos.
---

# Agregar o editar un proyecto del portafolio

Un proyecto vive en 5 lugares que tienen que quedar coherentes. Si falta uno, la card o la página de detalle se rompen en build o muestran contenido vacío.

| Qué | Dónde |
| --- | --- |
| Datos en español | `src/data/projects_es.json` |
| Datos en inglés | `src/data/projects_en.json` (mismo índice que es) |
| Todas las capturas | `src/assets/projects/<dir>/<dir>_N.webp` |
| Portada (solo la 1ª) | `public/projects/<dir>/<dir>_1.webp` |
| Imagen para compartir | `public/projects/<dir>/og.jpg` (la dibuja `npm run og`) |

## 1. Juntar la información

Pedí lo que falte, sin inventar. Lo mínimo: nombre, qué problema resuelve, para quién, stack, año, estado, links (repo y demo) y capturas. Si el usuario da un repo o una URL, leelos para sacar el stack real y lo aprendido. Si no hay capturas, pedilas: no se puede publicar un proyecto sin al menos una imagen.

## 2. Imágenes

- `<dir>`: snake_case corto y estable (`bp_importados`, `omni_resto`). No depende del título.
- `npm run images -- <dir> captura1.png captura2.jpg` convierte a WebP, nombra, copia la portada a `public/` e imprime el bloque `images` para los JSON. Con `--dry-run` muestra qué haría.
- La primera imagen es la portada: elegí la más representativa (home, vista principal).
- Antes de sumarla, mirá la captura: sin datos de clientes ni información interna. El repo es público.
- Qué captura sirve, tamaños y pesos: skill `imagenes-portafolio`.
- La galería detecta en build las capturas verticales (alto/ancho > 1.5) y les cambia el layout de la card; también genera solas las versiones responsive (srcset). Subí la imagen original en buena resolución, sin achicarla a mano.

## 3. Entrada en el JSON (es y en)

```json
{
  "title": "Nombre | Subtítulo que explica qué es",
  "description": "1 o 2 oraciones: qué es, para quién, qué resuelve.",
  "what_i_learned": ["Logro técnico concreto con la tecnología usada", "..."],
  "features": "Características principales en una frase o lista separada por comas",
  "date": "2025",
  "technologies": ["Next.js", "TypeScript", "PostgreSQL"],
  "status": "Completo",
  "deploy": { "page": "Vercel", "demo": "https://..." },
  "github": "",
  "accent": "#a6d1e6",
  "highlights": [{ "value": "+200", "label": "productos en el catálogo" }],
  "images": [
    { "src": "/projects/<dir>/<dir>_1.webp", "alt": "Nombre - Vista principal" }
  ]
}
```

Reglas:
- Insertá en **el mismo índice** en ambos archivos. Lo más nuevo o relevante va primero. La galería muestra primero los destacados y después el resto en el orden del array; arranca mostrando 6, así que el índice 0-5 es lo que se ve sin hacer clic en "Ver todos".
- `features` dice qué es en pocas palabras y arma el `<title>` para Google (`Nombre: features | Rodrigo Andino`, 65 caracteres como máximo). Dos proyectos con el mismo nombre necesitan `features` distintos.
- La primera oración de `description` es la que se ve en Google: que se entienda sola y no pase de ~155 caracteres.
- `accent` (obligatorio, igual en es y en): el color de su página, sacado de la portada y **claro**, porque lleva texto oscuro encima. El tema claro lo oscurece solo.
- `technologies`: sacalas de las dependencias reales del repo (`package.json`, `pom.xml`), no de memoria: encienden su luz en la sección Tecnologías. Next.js implica también `React`. Si una no está en `skills.js`, sumala ahí (`check:content` avisa).
- `highlights` (opcional): uno a tres números que ya estén en sus textos o que haya confirmado Rodrigo. Sin números, no pongas el campo.
- `toy` (opcional): su bloque interactivo. Se puede reusar uno que ya exista; para crear otro, skill `diseno-portafolio` ("Sumar un bloque interactivo"). Sin `toy`, la página se ve completa igual. Un `toy` nuevo lleva también su emblema de 16×16 en `EMBLEMS` (`scripts/pixel/logos.mjs`), que va sobre el título; una tecnología sin logo en `LOGOS` sale con una runa.
- `github` solo si el repo es público: un repo privado le da 404 a quien toca "Código". Probá el link sin sesión.
- Al sumar o cambiar un proyecto, poné el día en `CONTENT_UPDATED` (`src/lib/site.js`).
- `title` define la URL (`/projects/<slug>` y `/en/projects/<slug>`). Al **editar** un proyecto existente, no cambies el título salvo pedido explícito: rompe links y SEO. Si el usuario lo pide igual, sumá las redirecciones de `seo-ia-portafolio` ("Cambiar una URL").
- `technologies` usa los mismos nombres que ya existen en otros proyectos (`Next.js`, no `NextJS`): el filtro de la galería agrupa por string exacto. Revisá los existentes con `node -e 'console.log([...new Set(require("./src/data/projects_es.json").flatMap(p=>p.technologies))].sort())'`.
- `status` en el idioma de cada archivo: `Completo` ↔ `Complete`, `En Progreso` ↔ `In Progress` (son los únicos valores). `deploy.page`: `Vercel`, `Netlify`, `GitHub Pages`, `No Deploy` ↔ `Not Deployed`, `Aplicación de Escritorio` ↔ `Desktop Application`.
- `github` y `deploy.demo` vacíos van como `""`, idénticos en es y en.
- `src` de las imágenes idénticos en es y en; los `alt` sí se traducen.
- `what_i_learned`: 4 a 10 ítems, en tono de logro técnico (qué y con qué), igual que los existentes. Proyectos de clientes reales: sin datos sensibles.

## 4. La portada pixel

Todo proyecto nuevo lleva su dibujo para el estilo pixel. Lo hacés vos, por código, mirando su captura: seguí [portada-pixel.md](portada-pixel.md). Mostrale el resultado a Rodrigo antes de cerrar.

## 5. Archivar un proyecto viejo o de práctica (opcional)

Agregá `"archived": true` en el mismo índice de es y en. Queda oculto por defecto y solo se ve con el interruptor "Incluir prácticas", con la etiqueta "Práctica". Es preferible a borrarlo, porque no rompe su URL.

## 6. Destacar un proyecto (opcional)

`src/components/Projects/ProjectsGallery.jsx` → `highlightedProjects` contiene **títulos exactos** (los de es y los de en, si difieren). Si renombrás un proyecto destacado, actualizalo ahí.

## 7. Verificar

```bash
npm run check           # contenido, lint, build y el HTML compilado
npm run with:preview -- "npm run capture -- --only=projects" "npm run capture -- --path=/projects/<slug>/"
```

Mirá las capturas de `.captures/`: la card en es y en, y la página del proyecto, en claro y oscuro (skill `verificar-cambios`).

## Quitar un proyecto

Borralo del mismo índice en ambos JSON, sacalo de `highlightedProjects` si estaba, y borrá `src/assets/projects/<dir>/`, `public/projects/<dir>/` y su portada pixel (`scripts/pixel/covers/` y `src/assets/pixel/covers/`) (mostrá al usuario qué se borra antes de hacerlo). Sus dos URL quedan muertas: agregá las redirecciones a `/#projects` y `/en/#projects` (skill `seo-ia-portafolio`). Corré `npm run check`. Si el proyecto solo es viejo, archivarlo no rompe nada.
