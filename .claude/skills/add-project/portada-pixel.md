# Dibujar la portada pixel de un proyecto

En el estilo pixel, cada proyecto es **un lugar del mismo mundo** que el castillo de la home. No es la captura achicada: eso ya se probó y se ve como una imagen de mala calidad. Se dibuja por código, sin servicios de imágenes ni costo, y da siempre el mismo resultado.

## El pedido

> Mirá la primera captura del proyecto y leé su descripción. Pensá qué lugar u objeto lo cuenta de un vistazo a alguien que no lo conoce: una tienda para un e-commerce, una taberna con comandas para un restaurante, una excavadora para una empresa de suelos. Dibujalo en pixel art con los colores de la captura, luz propia y detalle, y sumá uno o dos elementos que estén en la captura (el logo, una flor, los colores de los botones).

## Pasos

1. Abrí la captura (`src/assets/projects/<dir>/<nombre>_1.webp`) y dos portadas ya hechas parecidas, el dibujo y su código. Buenas para copiar la forma: `rimoldi.mjs` (objeto grande), `bp_importados.mjs` (edificio), `omni_resto.mjs` (interior), `rsdesign.mjs` (objeto con luz).
2. Escribí `scripts/pixel/covers/<nombre>.mjs`, donde `<nombre>` es el de la primera imagen sin `_1`. Exporta una función que recibe el lienzo de 240×240.
3. `npm run pixel -- <nombre>` y **mirá** `src/assets/pixel/covers/<nombre>.webp`. Corregí y repetí: la primera versión siempre tiene algo cortado, tapado o torcido.
4. `npm run check:content` deja de avisar que falta.

## Reglas del dibujo

- **Lo importante al centro**, entre x 45-195 e y 45-170: las cards recortan los costados y, en la página del proyecto, el borde izquierdo (desktop) y el tercio de abajo (celular) se funden con el título. Abajo va el suelo, una mesa o agua.
- **Orden**: fondo, luz ambiente (`glow`), lo lejano, el objeto principal, el suelo, los detalles de adelante.
- **Rampas de 4 a 6 colores** por material, de oscuro a claro, con el oscuro hacia el azul o el violeta y no hacia el gris. La luz viene de arriba a la izquierda.
- **Todo objeto va dentro de `figure(p, q => …, contorno)`**, con un contorno casi negro de su mismo tono: se lee sobre cualquier fondo.
- **Una sola escala de píxel**: nada de agrandar un sprite dentro de la escena. `text` admite `scale` porque es un cartel.
- **Textos**: pocos y grandes, solo nombres o palabras que ya estén en el proyecto. Nada de datos inventados ni de clientes. Si falta una letra, se suma a `FONT`.
- `traveler` es el encapuchado de la home: va chico, en el suelo, si el lugar es exterior o grande. Une todas las portadas.
- Personas reales, no: ni retratos ni parecidos.

Las herramientas (`rect`, `ellipse`, `poly`, `line`, `curve`, `ramp`, `figure`, `glow`, `tint`, `land`, `stars`, `text`, `traveler`) están en `scripts/pixel/paint.mjs`, con su explicación.
