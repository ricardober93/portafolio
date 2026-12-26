# Spec Delta

## Purpose

Publicar casos de estudio de ingeniería bilingües que expliquen problemas reales, restricciones, decisiones técnicas, contribución individual e impacto verificable, con una colección navegable y páginas de detalle narrativas.

## ADDED Requirements

### Requirement: Sección destacada en el home

El home SHALL mostrar una sección de Engineering Case Studies con los casos destacados, incluyendo empresa, título, descripción breve y competencias técnicas, y un enlace al índice completo de casos.

#### Scenario: Home con casos publicados
- **WHEN** un visitante carga el home en inglés o español
- **THEN** ve la sección de casos de estudio con las tarjetas de los casos publicados y un enlace a la página índice localizada

#### Scenario: Home sin casos publicados
- **WHEN** no hay casos publicados en los datos
- **THEN** la sección del home no se renderiza y no quedan enlaces vacíos

### Requirement: Índice de casos con filtro por categoría

El índice SHALL listar todos los casos publicados y SHALL permitir filtrarlos por categoría de ingeniería. Los controles de filtro MUST mostrarse solo cuando exista más de un caso publicado con más de una categoría.

#### Scenario: Filtrado por categoría
- **WHEN** existen al menos dos categorías publicadas y el visitante selecciona una categoría
- **THEN** el índice muestra solo los casos de esa categoría y permite volver a ver todos

#### Scenario: Un solo caso publicado
- **WHEN** solo existe un caso o una categoría publicada
- **THEN** el índice muestra el caso sin controles de filtro visibles

### Requirement: Tarjeta de caso de estudio

Cada tarjeta SHALL mostrar empresa, título, descripción breve y competencias técnicas del caso, y SHALL enlazar a la página individual del caso en el idioma activo.

#### Scenario: Tarjeta en el índice
- **WHEN** el visitante ve una tarjeta de caso de estudio
- **THEN** la tarjeta presenta empresa, título, descripción, competencias y un enlace al detalle localizado

### Requirement: Página individual de caso de estudio

Cada caso publicado SHALL tener una página propia en `/case-studies/<slug>/` y `/es/case-studies/<slug>/` con los bloques narrativos: Overview, Business Context, Engineering Challenge, My Contribution, Technical Constraints, Architecture, Alternatives, Trade-offs, Implementation, Validation, Impact, Lessons Learned y Related Architecture.

#### Scenario: Detalle completo en ambos idiomas
- **WHEN** el visitante abre la página de un caso en inglés o español
- **THEN** ve todos los bloques narrativos en el idioma activo con sus títulos localizados

#### Scenario: Caso inexistente
- **WHEN** el visitante solicita un slug que no existe
- **THEN** el sitio responde con la página 404 existente

### Requirement: Diagramas técnicos opcionales

La página de detalle SHALL mostrar un diagrama técnico cuando el caso defina uno, con texto alternativo y descripción accesibles.

#### Scenario: Caso con diagrama
- **WHEN** el caso define un diagrama técnico
- **THEN** la página lo muestra con su texto alternativo y descripción en el idioma activo

#### Scenario: Caso sin diagrama
- **WHEN** el caso no define un diagrama
- **THEN** la página omite el bloque de diagrama sin dejar espacios vacíos

### Requirement: Contribución individual diferenciada

La página de detalle SHALL separar explícitamente la contribución individual del autor de los resultados colectivos del equipo o la organización.

#### Scenario: Lectura de contribución
- **WHEN** el visitante lee el bloque My Contribution
- **THEN** distingue qué hizo el autor de lo que fue resultado del equipo u organización

### Requirement: Resultados cuantitativos verificables

Las métricas publicadas MUST ser verificables y MUST incluir el contexto de medición (entorno, alcance y condiciones) junto con un enlace a la evidencia cuando exista.

#### Scenario: Métrica con contexto y evidencia
- **WHEN** la página muestra un resultado cuantitativo
- **THEN** cada métrica incluye su contexto de medición y el caso enlaza a la metodología o evidencia reproducible

#### Scenario: Sin métricas sin respaldo
- **WHEN** un caso no tiene evidencia para una cifra
- **THEN** esa cifra no se publica como resultado

### Requirement: Enlaces a repositorio, demo y documentación

Cada caso SHALL permitir enlazar repositorio público, demo y documentación cuando estén disponibles, mostrando solo los enlaces definidos.

#### Scenario: Enlaces del caso
- **WHEN** el caso define enlaces externos
- **THEN** la página los muestra como enlaces accesibles que se abren en una pestaña nueva

### Requirement: Patrones de arquitectura relacionados

La página de detalle SHALL mostrar los patrones de Software Architecture relacionados con el caso.

#### Scenario: Patrones relacionados
- **WHEN** el visitante llega al bloque Related Architecture
- **THEN** ve la lista de patrones relacionados definidos para el caso

### Requirement: Contenido bilingüe

Todo el contenido visible de la sección, el índice y las páginas de detalle MUST existir en inglés y español.

#### Scenario: Cambio de idioma
- **WHEN** el visitante cambia entre EN y ES en el índice o en un detalle
- **THEN** navega a la misma vista en el otro idioma con todo el texto traducido

### Requirement: Casos relacionados

La página de detalle SHALL mostrar casos relacionados al final cuando existan otros casos publicados relacionados.

#### Scenario: Con casos relacionados
- **WHEN** el caso tiene otros casos relacionados publicados
- **THEN** se muestran al final de la lectura con enlaces a sus páginas localizadas

#### Scenario: Sin casos relacionados
- **WHEN** no hay otros casos relacionados publicados
- **THEN** el bloque de casos relacionados se omite

### Requirement: CTA de contacto profesional

El índice y las páginas de detalle SHALL incluir un llamado a la acción que enlace a la página de contacto en el idioma activo.

#### Scenario: CTA de contacto
- **WHEN** el visitante llega al final del índice o de un caso
- **THEN** ve un CTA que lo lleva a `/contact/` o `/es/contact/` según el idioma

### Requirement: SEO y sitemap de casos de estudio

El índice y cada detalle SHALL incluir canonical, hreflang EN/ES, Open Graph, Twitter Card y JSON-LD, y sus rutas MUST aparecer en el sitemap bilingüe.

#### Scenario: Metadatos y sitemap
- **WHEN** se construye el sitio
- **THEN** las rutas del índice y de cada caso en ambos idiomas aparecen en el sitemap con sus alternates y las páginas incluyen los metadatos SEO

### Requirement: Primer caso LADERA

La primera versión SHALL publicar el caso LADERA con los bloques narrativos completos, métricas contextualizadas de las pruebas de carga y enlaces al repositorio, la demo y la metodología reproducible.

#### Scenario: Caso LADERA publicado
- **WHEN** el visitante abre `/case-studies/ladera/` o `/es/case-studies/ladera/`
- **THEN** ve el caso completo con las cifras de carga acompañadas de su contexto de medición y enlaces a GitHub y a la demo

### Requirement: Convivencia con Projects

La sección existente de Projects y sus rutas MUST mantenerse sin cambios funcionales al publicar Engineering Case Studies.

#### Scenario: Rutas existentes intactas
- **WHEN** el visitante navega a `/projects/` o a un proyecto existente
- **THEN** la página sigue funcionando y el nuevo caso de estudio vive bajo `/case-studies/`
