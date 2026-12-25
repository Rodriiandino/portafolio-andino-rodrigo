---
description: Auditoría completa del portafolio — contenido, SEO e IA, accesibilidad, performance y UI/UX en paralelo
argument-hint: '[alcance opcional: una sección, un proyecto, o vacío para todo el sitio]'
allowed-tools: Agent, Read, Grep, Glob, Bash, Skill
---

Corré una auditoría del portafolio sobre este alcance: **$ARGUMENTS**
(si está vacío, auditá el sitio entero, en los dos idiomas).

## 1. Medí una sola vez

Cargá la skill `verificar-cambios` (en la VPS estos comandos van con `t3-qa-pesado` y
las variables de Chrome) y corré:

```bash
npm run check
npm run with:preview -- "npm run -s check:ui" "npm run -s check:reveal" "npm run -s check:project" "npm run -s capture"
```

Guardá la salida: se la pasás a los auditores para que ninguno compile ni levante el
sitio otra vez. Si algo falla, no te detengas: es un hallazgo.

## 2. Lanzá los cinco auditores

**En un solo mensaje**, para que corran en paralelo:

1. `auditor-contenido` — paridad es/en, imágenes, slugs, perfil coherente.
2. `auditor-seo` — meta tags, hreflang, JSON-LD, `llms.txt`, cómo lo cita una IA.
3. `auditor-accesibilidad` — WCAG 2.2: teclado, foco, nombres, movimiento.
4. `auditor-performance` — LCP, imágenes, fuente, isla de Preact, JS de la home.
5. `auditor-ui-ux` — jerarquía, recorridos y textos, sobre las capturas de
   `.captures/`.

A cada uno pasale el alcance, la parte de la medición que le toca y dos
instrucciones: que **no edite archivos** y que **no compile ni levante servidores**.

## 3. Sintetizá

No pegues los informes uno detrás del otro.

- **Una causa raíz, un ítem**, aunque la hayan visto varios.
- **Verificá los más graves** vos, en el código o en la captura, antes de afirmarlos.
- **Ordenado por impacto sobre esfuerzo**, no por auditor.
- Separá lo que se arregla en minutos de lo que es un proyecto.
- Marcá en una línea lo que ya está bien resuelto.

Cerrá preguntando qué se aplica. No apliques cambios sin confirmación.
