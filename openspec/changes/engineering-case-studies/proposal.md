# Proposal

## Why

El portafolio actual muestra proyectos de producto y trayectoria laboral, pero no permite a un Engineering Manager evaluar cómo se abordan problemas técnicos complejos: qué restricciones existían, qué decisiones se tomaron, cuál fue la contribución individual y qué impacto verificable hubo. Hace falta una sección de casos de estudio de ingeniería que responda esas preguntas, empezando por LADERA, un proyecto con repositorio público, demo en vivo y pruebas de carga reproducibles.

## What Changes

- Nueva sección bilingüe (EN/ES) **Engineering Case Studies** con una sección destacada en el home, un índice de casos y una página individual por caso.
- Modelo de datos tipado para casos de estudio con los bloques narrativos: Overview, Business Context, Engineering Challenge, My Contribution, Technical Constraints, Architecture, Alternatives, Trade-offs, Implementation, Validation, Impact, Lessons Learned y Related Architecture.
- Filtros por categoría de ingeniería (Scalability, Architecture, Infrastructure, entre otras), visibles cuando exista más de un caso o categoría publicada.
- Primer caso publicado: **LADERA**, plataforma de e-commerce con seis microservicios, arquitectura orientada a eventos, Saga, Transactional Outbox, observabilidad distribuida y mediciones de carga con k6. Las cifras se presentan siempre con su contexto de medición (local, directo al servicio o vía gateway) y se enlazan al repositorio, la demo y la metodología reproducible.
- Cada caso incluye enlaces a repositorio, demo o documentación cuando existan, casos relacionados, patrones de arquitectura relacionados y un CTA de contacto profesional.
- SEO bilingüe para las nuevas rutas: canonical, hreflang, Open Graph, Twitter Card, JSON-LD y entrada en el sitemap.
- La sección existente de Projects se mantiene sin cambios; ambos tipos de contenido conviven.

## Capabilities

### New Capabilities

- `engineering-case-studies`: colección bilingüe de casos de estudio de ingeniería, con sección destacada en el home, índice filtrable por categoría, páginas de detalle narrativas, relaciones con patrones de arquitectura y casos relacionados, SEO y sitemap.

### Modified Capabilities

_(ninguna)_

## Impact

- **Datos**: nuevo archivo de datos para casos de estudio (tipo, categorías, secciones narrativas, enlaces, patrones relacionados y assets).
- **Páginas nuevas**: índice y detalle en `/case-studies` y `/es/case-studies`, con rutas por slug.
- **Componentes y estilos**: componentes de tarjeta y detalle de caso, sección destacada en el home, estilos en `src/styles/portfolio.css` respetando el design system existente.
- **SEO y navegación**: `src/components/Seo.astro`, `src/pages/sitemap.xml.ts`, `Header`, `Footer` y el home bilingüe.
- **Assets**: capturas de LADERA para las tarjetas y el detalle del caso.
- **Copy**: todo texto visible en inglés y español.
- **Dependencias**: ninguna nueva; se reutilizan Astro y los patrones actuales del sitio estático.
- **Fuera de alcance para esta iteración**: publicar casos de estudio profesionales adicionales (Mercado Libre, Bolsiyo, Cobre, IES, Wabot, Order AI Agent), diagramas interactivos y backend o base de datos.
