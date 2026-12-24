# AGENTS.md

Guía para agentes que trabajan en este repositorio. Fuente de verdad del stack, las convenciones y el flujo de trabajo.

## Proyecto

Portafolio bilingüe (EN/ES) de Ricardo Bermudez construido con Astro 6 y Preact.

- `src/pages/index.astro` y `src/pages/es/index.astro`: home bilingüe (componente `Portfolio.astro`).
- `src/components/Portfolio.astro`: layout y contenido principal del home y de los casos de estudio.
- `src/data/work.ts`: datos de proyectos, experiencia y copy del home.
- `src/styles/portfolio.css`: estilos del home y de los casos de estudio.
- `src/pages/projects/*`: páginas de detalle de proyecto (EN/ES).
- `src/data/site.ts`, `src/pages/blog/*`, `src/pages/about.astro`, etc.: páginas secundarias con `BaseLayout`.
- `src/components/Seo.astro`: canonical, hreflang, Open Graph, Twitter Card y JSON-LD.
- `src/pages/sitemap.xml.ts`: sitemap bilingüe generado en build.
- `public/`: assets estáticos (CV, imágenes de proyectos, referencias, `og-image.png`, `robots.txt`, `favicon.svg`).
- `scripts/generate-og.swift`: regenera `public/og-image.png` (script en Swift).
- `docs/agentic-workflow.md`: diseño del workflow agéntico y diagrama Mermaid.
- `docs/feature-template.md`: plantilla de spec y plan para nuevas features.

## Comandos

```bash
npm install        # instalar dependencias
npm run dev        # servidor de desarrollo
npm run build      # build de producción
npm run verify     # build (gate de verificación)
```

## Flujo de trabajo por feature

Seguir el ciclo documentado en `docs/agentic-workflow.md`:

1. **Especificar** (`/spec`): crear spec con criterios de aceptación y fuera de alcance. No implementar sin aprobación humana.
2. **Planear** (`/plan`): proponer tareas pequeñas y archivos a tocar. Esperar aprobación.
3. **Implementar**: slices pequeños, commits atómicos, una rama por feature.
4. **Verificar** (`/verify`): ejecutar `npm run verify` y revisar visualmente los cambios de UI.
5. **Revisar** (`/review`): revisión independiente del diff contra la spec.
6. **Cerrar**: merge/deploy y retro corta; actualizar `AGENTS.md` o los comandos si hace falta.

## Reglas

- No implementar features sin spec aprobada. Si falta información, preguntar antes de inventar.
- Mantener el copy bilingüe: todo texto visible debe existir en inglés y español.
- Respetar el diseño existente: paleta, tipografía, espaciado y patrones de `portfolio.css`.
- Evitar dependencias nuevas salvo que sean necesarias y estén justificadas.
- No tocar archivos `._*` (AppleDouble) ni `public/Ricardo_Bermudez_Applied_AI_Engineer.pdf` sin pedirlo.
- Mantener el sitio estático: sin backend ni JS innecesario; Preact solo se hidrata donde hace falta.
- Cualquier script auxiliar debe escribirse en Swift, nunca en Python.
- No hacer commit ni push sin que el humano lo pida explícitamente.

## Definition of Done

- [ ] La feature cumple los criterios de aceptación de la spec.
- [ ] `npm run verify` pasa sin errores.
- [ ] El copy está en EN y ES.
- [ ] Revisión visual en desktop y mobile (si hay UI).
- [ ] Sin regresiones en rutas existentes.
- [ ] Diff revisado y commits claros.
