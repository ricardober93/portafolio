# Tasks

## 1. Datos y assets

- [x] 1.1 Crear `src/data/case-studies.ts` con tipos, copy de UI EN/ES, categorías y el caso LADERA completo (13 bloques narrativos, contribución individual separada, métricas con contexto de medición, enlaces, patrones y relaciones); verificar que el módulo exporta `caseStudies` y `caseStudiesCopy` sin errores de tipos
- [x] 1.2 Crear el diagrama estático `public/case-studies/ladera-architecture.svg` y verificar que existe y se referencia desde el caso LADERA
- [x] 1.3 Añadir la captura `public/case-studies/ladera.webp` y verificar que la tarjeta y el detalle la referencian con texto alternativo localizado

## 2. Componentes y páginas

- [x] 2.1 Crear `src/components/CaseStudyCard.astro` con empresa, título, descripción, competencias y enlace localizado; verificar que renderiza los campos del caso
- [x] 2.2 Crear la isla `src/components/CaseStudiesGrid.tsx` que muestra filtros solo con más de una categoría y filtra los casos; verificar que con una sola categoría renderiza la grilla estática sin controles
- [x] 2.3 Crear el índice en `src/pages/case-studies/index.astro` y `src/pages/es/case-studies/index.astro` con hero, grilla, CTA de contacto y SEO; verificar que el build genera `/case-studies/` y `/es/case-studies/`
- [x] 2.4 Crear el detalle en `src/pages/case-studies/[slug].astro` y `src/pages/es/case-studies/[slug].astro` con bloques narrativos, diagrama opcional, métricas contextualizadas, enlaces, patrones, casos relacionados y CTA; verificar que el build genera el detalle de LADERA en ambos idiomas

## 3. Home, navegación y sitemap

- [x] 3.1 Añadir la sección destacada de casos de estudio en `src/components/Portfolio.astro` y sus estilos en `src/styles/portfolio.css`; verificar que el home EN y ES muestra las tarjetas y el enlace al índice localizado
- [x] 3.2 Añadir el enlace de Case Studies / Casos de estudio a la navegación en `src/data/site.ts`; verificar que Header, menú móvil y estado activo funcionan en ambos idiomas
- [x] 3.3 Añadir las rutas del índice y de cada caso a `src/pages/sitemap.xml.ts`; verificar que el sitemap generado incluye las rutas EN/ES con sus alternates

## 4. Verificación de integración

- [x] 4.1 Ejecutar `npm run verify` y confirmar que el build termina sin errores y genera las rutas nuevas
- [x] 4.2 Revisar el HTML generado de índice y detalle en EN/ES: metadatos SEO, JSON-LD, contenido bilingüe, filtros ocultos con un solo caso, sección de relacionados omitida y métricas con contexto
- [x] 4.3 Revisar visualmente el home, el índice y el detalle de LADERA en desktop y mobile y corregir cualquier desajuste de layout

## Workflow follow-up

- Revisar el diff completo contra la spec antes de archivar.
- Archivar el cambio cuando la revisión esté aprobada.
