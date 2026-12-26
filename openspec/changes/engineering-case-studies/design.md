# Design

## Context

Ver `proposal.md` para la motivación. El sitio es Astro estático con i18n por prefijo (`/` en inglés, `/es/` en español) y dos superficies visuales:

- Home: `Portfolio.astro` + `portfolio.css`, con su propia navegación y estilos.
- Páginas secundarias: `BaseLayout.astro` + `global.css` + datos de `site.ts`, con `Seo.astro` y sitemap generado en build.

La sección Projects ya existe y no se toca. El nuevo caso LADERA también se añadió a Projects como proyecto de producto; Engineering Case Studies es una taxonomía separada y más profunda.

## Goals / Non-Goals

**Goals:**
- Publicar una colección de casos de estudio con índice, detalle y sección en el home.
- Mantener el contenido tipado, bilingüe y separado del código de presentación.
- Hacer que las métricas sean verificables mostrando contexto de medición y enlaces a evidencia.
- Reutilizar los patrones existentes de i18n, SEO y estilos sin dependencias nuevas.

**Non-Goals:**
- Publicar casos adicionales de otras empresas en esta iteración.
- Añadir búsqueda, paginación o CMS.
- Editar la sección Projects o sus páginas.
- Añadir backend, base de datos o autenticación.

## Decisions

1. **Datos en `src/data/case-studies.ts`**
   - Exporta tipos (`CaseStudy`, `CaseStudySection`, `CaseStudyMetric`, etc.), el array `caseStudies` y el copy de UI localizado (`caseStudiesCopy`).
   - Alternativa descartada: meter todo en `site.ts` (archivo ya grande y con otro dominio) o archivos Markdown por caso (requiere integración de contenido y complica el tipado bilingüe).

2. **Rutas espejo de Projects**
   - `src/pages/case-studies/index.astro`, `src/pages/case-studies/[slug].astro` y sus equivalentes en `src/pages/es/case-studies/`.
   - Se usa `getStaticPaths` con los casos publicados. El 404 lo resuelve la página existente.
   - Alternativa descartada: rutas dinámicas con parámetro de idioma; el sitio ya usa carpetas `/es` y `localizeHref`.

3. **Detalle basado en bloques narrativos**
   - Cada caso define `sections` como lista ordenada de bloques localizados; el detalle renderiza un layout editorial con anclas y metadatos laterales (empresa, rol, periodo, stack, categorías).
   - `contribution` se separa de `outcomes` para cumplir la diferenciación individual/colectiva.
   - `metrics` es una lista de `{ value, label, context }` localizada; las cifras solo se muestran si tienen contexto.
   - `diagram` es opcional (`src`, `alt`, `caption` localizados).

4. **Filtros con isla Preact mínima**
   - `CaseStudiesGrid.tsx` recibe los casos y categorías localizados. Si hay una sola categoría renderiza la grilla estática; si hay varias hidrata filtros con `client:load`.
   - Alternativa descartada: filtrar con CSS o query params; no escala ni es accesible.

5. **Home con sección propia**
   - Se añade una sección `#case-studies` en `Portfolio.astro` con las tarjetas destacadas y enlace al índice localizado, más estilos en `portfolio.css`.
   - La navegación principal de `site.ts` añade el enlace al índice para que Header, menú móvil y Footer lo hereden.

6. **Unidad visual con el portafolio**
   - Las páginas de casos de estudio usan `CaseStudiesLayout.astro` y `case-studies.css` con el mismo lenguaje visual del home: DM Sans, fondo `#fcfbf8`, acento `#b74724`, ancho `min(1120px, 88%)`, header/footer simples y tarjetas redondeadas.
   - Alternativa descartada: reutilizar `BaseLayout`/`global.css` (Archivo Black e Inter), que rompía la continuidad visual entre la sección del home y sus páginas de detalle.

7. **SEO y sitemap**
   - El detalle pasa JSON-LD `Article`/`CreativeWork` a `CaseStudiesLayout`, que delega en `Seo.astro` canonical, hreflang, OG y Twitter.
   - `sitemap.xml.ts` añade el índice y los slugs de casos en ambos idiomas.

7. **Primer caso: LADERA**
   - Contenido basado en el README y `docs/LOAD_TEST.md` del repositorio público.
   - Cada métrica declara su contexto (local, 1 réplica, directo al servicio o vía gateway) y enlaza a la metodología.
   - Diagrama de arquitectura como SVG estático en `public/case-studies/ladera-architecture.svg`.

8. **Assets**
   - Captura de LADERA en `public/case-studies/ladera.webp` para tarjetas y hero del detalle; si el asset no está disponible se mantiene un fallback tipográfico sin romper el build.

## Risks / Trade-offs

- [Contenido de LADERA con cifras mal contextualizadas] → Cada métrica incluye `context` y el caso enlaza a `docs/LOAD_TEST.md`; se prohíben cifras sin fuente.
- [Filtros sin uso con un solo caso] → Los controles solo se muestran con más de una categoría publicada.
- [Duplicación de páginas EN/ES] → Se sigue el patrón existente del repo; el coste es bajo y evita abstracciones prematuras.
- [Crecimiento del bundle por Preact] → La isla de filtros solo se hidrata en el índice cuando hay varias categorías.
- [La sección del home y la de Projects pueden solaparse] → Projects muestra producto; Case Studies muestra decisiones de ingeniería y enlaza a evidencia técnica.

## Migration Plan

- Cambio aditivo y estático: no hay migración de datos ni de rutas existentes.
- Rollback: revertir los archivos nuevos y las ediciones puntuales en `site.ts`, `Portfolio.astro`, `portfolio.css`, `sitemap.xml.ts` y navegación.

## Open Questions

- Ninguna que bloquee la implementación. Las capturas definitivas y nuevos casos se añaden como datos sin cambiar la arquitectura.
