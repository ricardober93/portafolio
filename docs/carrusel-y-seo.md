# Carrusel de destacados y SEO bilingüe

Alcance y plan aprobados.

## Problema y propuesta

En la portada, cambiar entre Kampeón y Timón requiere seleccionar un nombre. Permitir también deslizar la tarjeta en móvil y conservar el acceso directo por nombre. Revisar la cobertura del SEO existente en todas las rutas públicas del portafolio.

## Criterios de aceptación

- [x] La portada EN y ES muestra una tarjeta a la vez, con Kampeón al inicio, sin avance automático. El nombre activo acompaña el desplazamiento.
- [x] Se puede cambiar de proyecto por nombre, gesto horizontal y teclado, con foco visible, estado accesible y respeto por la preferencia de movimiento reducido.
- [x] Deslizar no abre enlaces. Al pulsar, Kampeón abre el detalle en el idioma actual y Timón su sitio externo. Ambos enlaces y textos están en el HTML inicial.
- [x] Se conservan las imágenes y el estilo actual sin desbordamiento de página en móvil ni escritorio.
- [x] Cada página indexable tiene título y descripción propios en su idioma, canonical correcto, alternativos EN/ES recíprocos y etiquetas sociales localizadas. Los datos estructurados corresponden al contenido visible.
- [x] El sitemap coincide con las rutas indexables del build. Se revisa robots.txt y se excluyen del sitemap las redirecciones, referencias y páginas 404. Referencias y 404 conservan noindex.

## Impacto y riesgos

Afecta a la portada y a los metadatos compartidos del sitio. Se reutilizan los recursos actuales y se traducen los controles. Revisar especialmente el gesto vertical, la carga de la primera imagen y los enlaces entre idiomas.

## Fuera de alcance

Nuevos proyectos, rediseño de la galería inferior, cambios en el sitio externo de Timón, analítica y configuración de Search Console.

## Plan de implementación

### 1. Registrar el estado inicial

- [x] Ejecutar npm run verify y comparar las rutas HTML generadas en dist con el sitemap. Registrar por idioma títulos, descripciones, canonical, hreflang, robots, etiquetas sociales y JSON-LD para identificar omisiones y duplicados.
- [x] Capturar la portada en móvil y escritorio para comparar dimensiones y carga de la imagen principal.

### 2. Convertir el selector en carrusel

- [x] En src/components/Portfolio.astro, agrupar los dos enlaces en una pista horizontal. Conservar los nombres como controles, el contenido bilingüe y la prioridad de carga de Kampeón. Mantener ambos enlaces navegables sin JavaScript.
- [x] En src/styles/portfolio.css, reemplazar las reglas que ocultan la tarjeta inactiva por desplazamiento horizontal nativo con CSS scroll snap. Ajustar el ancho a una tarjeta por vista, conservar el foco visible y desactivar transiciones con movimiento reducido.
- [x] En Portfolio.astro, añadir un script mínimo para sincronizar el selector y la tarjeta visible al navegar por nombre, teclado o gesto. Evitar que el cambio de tarjeta desplace la página o robe el foco. Sin dependencias nuevas.

### 3. Corregir el SEO según la auditoría

- [x] Revisar src/components/Seo.astro, src/layouts/BaseLayout.astro y src/components/Portfolio.astro. Corregir la generación de URL e idiomas donde falle y localizar el texto alternativo de la imagen social, hoy fijo en inglés.
- [x] Ajustar únicamente las páginas y datos con problemas en src/pages/ y src/data/ (site.ts, work.ts y case-studies.ts). Comprobar que el perfil, los proyectos y los artículos tengan datos estructurados coherentes con su contenido y que las imágenes tengan alternativas adecuadas.
- [x] Contrastar src/pages/sitemap.xml.ts y public/robots.txt con las rutas publicadas. Corregir discrepancias y conservar las exclusiones aprobadas.

### 4. Verificar y revisar

- [x] Repetir npm run verify y comparar el HTML de todas las rutas con el inventario inicial. Verificar enlaces alternativos recíprocos, destinos existentes, JSON-LD válido y coincidencia entre sitemap y páginas indexables.
- [x] Probar ambas portadas a 390 y 1440 px con gesto táctil, clic y teclado. Comprobar el desplazamiento vertical, los enlaces, el indicador activo, el movimiento reducido y el acceso sin JavaScript. Comparar con las capturas iniciales y revisar la galería inferior.
- [x] Solicitar revisión independiente del diff contra los criterios aprobados, corregir hallazgos y repetir las pruebas afectadas. Entregar resultados sin commit ni push.

### Resultados locales

El build generó 54 páginas. Las 48 indexables coinciden con el sitemap. Se eliminaron 16 títulos duplicados entre idiomas y se validó la sintaxis de 40 bloques JSON-LD. No se requirieron cambios en robots.txt ni en el sitemap.

Playwright en Chromium a 390 y 1440 px confirmó los destinos y el foco en ambos idiomas. Se probó en español el gesto táctil emulado, el desplazamiento vertical, el movimiento reducido y la selección sin JavaScript. La revisión independiente detectó el foco incorrecto al pulsar Tab tras elegir Timón. Se corrigió y se verificó en ambos tamaños e idiomas.
