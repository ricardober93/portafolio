# Proyectos y casos de ingeniería • Propuesta para aprobación

## 1. Especificación

Hoy las listas de aplicaciones y proyectos secundarios separan los destacados de los casos. Un cliente debe poder abrir un producto y un equipo técnico debe poder evaluar una decisión de arquitectura desde la primera pantalla.

### Dirección visual y recorrido

Conservar crema, tinta, acento naranja y tipografías actuales. Usar una composición editorial con capturas grandes, títulos breves y espacio en blanco. Abrir con Ricardo Bermudez, Software Engineer & Product Builder, una frase de valor y dos enlaces visibles a productos y casos. Integrar una captura de KAMPEÓN en la apertura.

1. Mostrar KAMPEÓN como pieza principal y VERA y Balota en paralelo debajo. Cada producto explica el problema, el aporte y cómo verlo. En móvil se apilan.
2. Colocar LADERA y Nexo inmediatamente después. Mostrar una pregunta técnica, un fragmento legible del diagrama y un enlace al análisis. Abrir cada caso con un resumen de problema, decisión y evidencia. Mantener las 13 secciones con índice por anclas y diagramas ampliables.
3. Conservar apps en producción y otros proyectos en listas compactas. Enlazar Nexo al caso y a GitHub. Mantener experiencia cronológica, método de trabajo, perfil y contacto.
4. Usar transiciones discretas en capturas y enlaces, foco visible y movimiento reducido según preferencias.

### Nexo — ¿Qué pasa si el proveedor autoriza el pago pero la respuesta se pierde?

Motor de pagos simulados. No mueve dinero real. Presentar el monolito modular en Go con puertos y adaptadores por módulo, PostgreSQL, API, worker de recuperación y tres proveedores simulados. Separar el mapa de componentes de la secuencia de autorización.

Explicar creación y autorización como operaciones distintas con claves de idempotencia. Mostrar evaluación de riesgo, selección ordenada de proveedores, registro del intento y llamada externa fuera de la transacción. Contrastar un resultado confirmado con UNKNOWN. El worker consulta el estado del intento original antes de resolverlo. Mostrar cómo la captura conserva el proveedor de autorización y cómo se comprueba que la resolución no duplique el asiento.

Cubrir contexto, reto, aporte verificable, restricciones, arquitectura, alternativas, compromisos, implementación, validación, impacto, aprendizajes y patrones relacionados, además del resumen. Distinguir alternativas analizadas para el artículo de decisiones registradas en el ADR. No atribuir cifras de negocio ni pruebas ejecutadas sin evidencia.

Fuentes de la revisión en [GitHub](https://github.com/ricardober93/nexo/tree/7736654fd60759acdea8841573e1aa2aa5041e67)

- docs/adr/0001-monolito-modular-hexagonal.md y README.md
- internal/payments/application/payment_service.go y recovery.go
- tests/integration/routing_multi_provider_test.go, idempotency_recovery_test.go, risk_authorize_test.go y recovery_unknown_test.go

### Aceptación

- [ ] Home, índice, fichas y diagramas disponibles en EN y ES con enlaces equivalentes.
- [ ] Tres destacados y dos casos accesibles directamente desde la portada. Conservar rutas, enlaces a apps, SEO y sitemap.
- [ ] Nexo sigue el esquema de LADERA, con fuentes enlazadas y límites de simulación explícitos.
- [ ] Navegación por teclado, diagramas legibles y sin desbordamiento horizontal en móvil y escritorio.

Fuera de alcance quedan cambios en Nexo, TIMÓN, GitHub personal, CV y backend. Riesgo principal de diseño: repetir información entre listas y fichas. Reservar las listas para acceso rápido y las fichas para explicar decisiones.

## 2. Plan propuesto

1. En rama de feature, reorganizar portada y fichas en src/components/Portfolio.astro, src/data/work.ts y src/styles/portfolio.css.
2. Añadir Nexo en src/data/case-studies.ts y diagramas bilingües en public/. Verificar cada afirmación contra el código y las pruebas.
3. Ajustar CaseStudiesGrid.tsx, CaseStudyCard.astro y plantillas de casos en ambos idiomas. Comprobar enlaces, metadatos y sitemap.
4. Ejecutar npm run verify, revisar a 320, 390 y 1360 px, contrastar ambos idiomas y solicitar revisión independiente del diff. Presentar vista previa antes de publicar.
