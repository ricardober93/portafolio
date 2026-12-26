import type { Locale, LocalizedText } from './site';

export type CaseStudyCategory =
  | 'scalability'
  | 'architecture'
  | 'infrastructure'
  | 'performance'
  | 'reliability'
  | 'ai';

export type CaseStudySectionId =
  | 'overview'
  | 'business-context'
  | 'engineering-challenge'
  | 'my-contribution'
  | 'technical-constraints'
  | 'architecture'
  | 'alternatives'
  | 'trade-offs'
  | 'implementation'
  | 'validation'
  | 'impact'
  | 'lessons-learned'
  | 'related-architecture';

export type CaseStudySection = {
  id: CaseStudySectionId;
  body: LocalizedText;
};

export type CaseStudyMetric = {
  value: string;
  label: LocalizedText;
  context: LocalizedText;
};

export type CaseStudyLink = {
  label: LocalizedText;
  href: string;
};

export type CaseStudyPattern = {
  name: string;
  description: LocalizedText;
};

export type CaseStudyDiagram = {
  src: LocalizedText;
  alt: LocalizedText;
  caption: LocalizedText;
};

export type CaseStudyImage = {
  src: string;
  alt: LocalizedText;
};

export type CaseStudy = {
  slug: string;
  company: string;
  title: LocalizedText;
  summary: LocalizedText;
  categories: CaseStudyCategory[];
  year: string;
  role: LocalizedText;
  period: LocalizedText;
  stack: string[];
  featured?: boolean;
  image?: CaseStudyImage;
  diagram?: CaseStudyDiagram;
  contribution: LocalizedText;
  outcomes: LocalizedText;
  sections: CaseStudySection[];
  metrics: CaseStudyMetric[];
  links: CaseStudyLink[];
  relatedPatterns: CaseStudyPattern[];
  relatedSlugs: string[];
};

export type CaseStudiesCopy = {
  eyebrow: string;
  homeEyebrow: string;
  homeTitle: string;
  homeLead: string;
  allCases: string;
  indexTitle: string;
  indexLead: string;
  explore: string;
  filterLabel: string;
  filterAll: string;
  backToCases: string;
  meta: {
    company: string;
    role: string;
    period: string;
    stack: string;
    categories: string;
    patterns: string;
    links: string;
    related: string;
  };
  contributionLabel: string;
  outcomesLabel: string;
  metricsLabel: string;
  diagramLabel: string;
  ctaEyebrow: string;
  ctaTitle: string;
  ctaAction: string;
  categories: Record<CaseStudyCategory, string>;
  sections: Record<CaseStudySectionId, string>;
};

const sectionTitles: Record<CaseStudySectionId, LocalizedText> = {
  overview: { en: 'Overview', es: 'Resumen' },
  'business-context': { en: 'Business Context', es: 'Contexto de negocio' },
  'engineering-challenge': { en: 'Engineering Challenge', es: 'Reto de ingeniería' },
  'my-contribution': { en: 'My Contribution', es: 'Mi contribución' },
  'technical-constraints': { en: 'Technical Constraints', es: 'Restricciones técnicas' },
  architecture: { en: 'Architecture', es: 'Arquitectura' },
  alternatives: { en: 'Alternatives', es: 'Alternativas' },
  'trade-offs': { en: 'Trade-offs', es: 'Trade-offs' },
  implementation: { en: 'Implementation', es: 'Implementación' },
  validation: { en: 'Validation', es: 'Validación' },
  impact: { en: 'Impact', es: 'Impacto' },
  'lessons-learned': { en: 'Lessons Learned', es: 'Aprendizajes' },
  'related-architecture': { en: 'Related Architecture', es: 'Arquitectura relacionada' },
};

const categoryLabels: Record<CaseStudyCategory, LocalizedText> = {
  scalability: { en: 'Scalability', es: 'Escalabilidad' },
  architecture: { en: 'Architecture', es: 'Arquitectura' },
  infrastructure: { en: 'Infrastructure', es: 'Infraestructura' },
  performance: { en: 'Performance', es: 'Rendimiento' },
  reliability: { en: 'Reliability', es: 'Confiabilidad' },
  ai: { en: 'AI Engineering', es: 'Ingeniería de IA' },
};

function sectionsFor(
  copy: Record<CaseStudySectionId, LocalizedText>,
): CaseStudySection[] {
  return (Object.keys(copy) as CaseStudySectionId[]).map((id) => ({
    id,
    body: copy[id],
  }));
}

const laderaSections = sectionsFor({
  overview: {
    en: 'LADERA is a fictional specialty-coffee store built as a production-style e-commerce platform. It ships as six services (user, catalog, cart, order, payment, notification) behind a Hono API gateway and an Astro SSR storefront, all started with a single docker compose up command.',
    es: 'LADERA es una tienda ficticia de café de especialidad construida como una plataforma de e-commerce de nivel producción. Se compone de seis servicios (user, catalog, cart, order, payment, notification) detrás de un API gateway en Hono y un storefront SSR en Astro, y se levanta completa con un solo comando docker compose up.',
  },
  'business-context': {
    en: 'The goal was to demonstrate end-to-end ownership of a system where consistency and failure handling matter: a cart that follows users across devices, checkout that cannot lose orders or payments, and transactional emails triggered by events. The storefront is fictional and uses test cards; no real charges are processed.',
    es: 'El objetivo era demostrar propiedad de punta a punta sobre un sistema donde importan la consistencia y el manejo de fallos: un carrito que sigue al usuario entre dispositivos, un checkout que no puede perder pedidos ni pagos y correos transaccionales disparados por eventos. La tienda es ficticia y usa tarjetas de prueba; no se procesan cobros reales.',
  },
  'engineering-challenge': {
    en: 'Checkout spans several services and storage systems. A payment can fail after stock is reserved, events can be redelivered, and the broker can go down between a database commit and event publication. The platform had to keep order state, stock and notifications consistent without a distributed transaction, while staying observable and measurable under load.',
    es: 'El checkout atraviesa varios servicios y almacenes. Un pago puede fallar después de reservar stock, los eventos pueden reentregarse y el broker puede caerse entre el commit de la base y la publicación del evento. La plataforma debía mantener consistentes el estado del pedido, el stock y las notificaciones sin una transacción distribuida, y seguir siendo observable y medible bajo carga.',
  },
  'my-contribution': {
    en: 'I designed and implemented the platform end to end as a solo project: architecture and OpenSpec design, service boundaries, data model, saga and outbox implementation, Redis cart, gateway policies, observability profile, test suites, load tests and deployment to a home NAS behind Cloudflare Tunnel.',
    es: 'Diseñé e implementé la plataforma de punta a punta como proyecto en solitario: arquitectura y diseño en OpenSpec, límites de servicios, modelo de datos, implementación de la saga y el outbox, carrito en Redis, políticas del gateway, perfil de observabilidad, suites de pruebas, pruebas de carga y despliegue en un NAS doméstico detrás de Cloudflare Tunnel.',
  },
  'technical-constraints': {
    en: 'The demo runs locally on Docker Desktop (8 GB RAM, Apple Silicon) and publicly on a 2–4 GB NAS. There is no Kubernetes, managed broker or separate database per service: one PostgreSQL instance hosts one logical database per service, the gateway is a single instance with in-memory rate limiting, and the observability profile is optional to keep the base demo light.',
    es: 'La demo corre en local sobre Docker Desktop (8 GB de RAM, Apple Silicon) y en público sobre un NAS de 2–4 GB. No hay Kubernetes, broker gestionado ni una base de datos separada por servicio: una instancia de PostgreSQL aloja una base lógica por servicio, el gateway es de instancia única con rate limit en memoria y el perfil de observabilidad es opcional para mantener ligera la demo base.',
  },
  architecture: {
    en: 'An Astro SSR storefront proxies /api/* to the gateway, which validates JWT, injects identity headers, applies rate limits and timeouts, and routes by prefix. Each service owns its data: PostgreSQL for user, catalog, order, payment and notification; Redis hashes for the cart; RabbitMQ topic exchange ladera.events with durable queues, retry queues and a DLQ. Order and Payment write events to an outbox in the same transaction as state changes, and consumers are idempotent.',
    es: 'El storefront SSR en Astro proxya /api/* hacia el gateway, que valida JWT, inyecta cabeceras de identidad, aplica rate limits y timeouts y enruta por prefijo. Cada servicio es dueño de sus datos: PostgreSQL para user, catalog, order, payment y notification; hashes en Redis para el carrito; exchange topic ladera.events en RabbitMQ con colas durables, colas de reintento y una DLQ. Order y Payment escriben los eventos en un outbox dentro de la misma transacción que el cambio de estado, y los consumidores son idempotentes.',
  },
  alternatives: {
    en: 'Considered and rejected: a single monolith (it would hide the consistency problem the project is meant to show), Kafka or Redis Streams instead of RabbitMQ, one PostgreSQL instance per service, a client-rendered SPA instead of Astro SSR, synchronous payment inside order creation, and synchronous REST between services. The repository README records each decision with its trade-off.',
    es: 'Se evaluaron y descartaron: un monolito único (ocultaría el problema de consistencia que el proyecto quiere mostrar), Kafka o Redis Streams en lugar de RabbitMQ, una instancia de PostgreSQL por servicio, una SPA renderizada en cliente en lugar de Astro SSR, el pago síncrono dentro de la creación del pedido y REST síncrono entre servicios. El README del repositorio registra cada decisión con su trade-off.',
  },
  'trade-offs': {
    en: 'A shared PostgreSQL instance saves RAM for the demo but couples availability; in-memory rate limiting is simple but not shared across gateway replicas; the single gateway instance cannot scale with --scale without a load balancer; the mock payment provider keeps the demo runnable without keys while Stripe test mode remains optional; observability is opt-in so the base stack stays light.',
    es: 'Una instancia compartida de PostgreSQL ahorra RAM para la demo pero acopla la disponibilidad; el rate limit en memoria es simple pero no se comparte entre réplicas del gateway; el gateway de instancia única no escala con --scale sin un balanceador; el proveedor de pago mock mantiene la demo ejecutable sin claves mientras Stripe en modo test es opcional; la observabilidad es opcional para que el stack base quede ligero.',
  },
  implementation: {
    en: 'TypeScript monorepo with a shared package for events, money, auth, metrics and tracing, one multi-stage Dockerfile parameterized by service, Docker Compose for the full stack, GitHub Actions for typecheck, unit tests, build, Compose validation and GHCR image publishing, and a deploy script for the NAS using published images and Cloudflare Tunnel.',
    es: 'Monorepo TypeScript con un paquete compartido para eventos, dinero, auth, métricas y trazas, un Dockerfile multi-stage parametrizado por servicio, Docker Compose para todo el stack, GitHub Actions para typecheck, pruebas unitarias, build, validación de Compose y publicación de imágenes en GHCR, y un script de despliegue para el NAS usando las imágenes publicadas y Cloudflare Tunnel.',
  },
  validation: {
    en: 'Validation combines Vitest unit tests per service, an end-to-end smoke script against the real stack, and k6 load scenarios. Results were measured on 24 December 2026 on a local Apple Silicon machine (Docker Desktop, 8 GB RAM, one replica per service unless noted) and are reproducible from load/ and docs/LOAD_TEST.md.',
    es: 'La validación combina pruebas unitarias con Vitest por servicio, un script smoke de punta a punta contra el stack real y escenarios de carga con k6. Los resultados se midieron el 24 de diciembre de 2026 en una máquina local Apple Silicon (Docker Desktop, 8 GB de RAM, una réplica por servicio salvo indicación) y son reproducibles desde load/ y docs/LOAD_TEST.md.',
  },
  impact: {
    en: 'Measured results, each with its scope: the direct catalog scaling test (1 replica) reached 2,999.84 req/s with p95 0.91 ms and 0% HTTP errors; with 3 replicas traffic was distributed but throughput did not improve (2,982.30 req/s, 105 iterations dropped by k6), pointing to k6, shared PostgreSQL and the single gateway as next limits. Through the gateway, the catalog test reached 139.46 req/s with p95 4.74 ms and 0% errors. Checkout completed 24/24 simulated purchases with p95 77.80 ms. After the gateway rate limit was reached, 95.76% of requests received HTTP 429.',
    es: 'Resultados medidos, cada uno con su alcance: la prueba directa de escalado de catalog (1 réplica) alcanzó 2.999,84 req/s con p95 de 0,91 ms y 0% de errores HTTP; con 3 réplicas el tráfico se repartió pero el throughput no mejoró (2.982,30 req/s, 105 iteraciones descartadas por k6), lo que señala a k6, PostgreSQL compartido y el gateway único como siguientes límites. A través del gateway, la prueba de catálogo alcanzó 139,46 req/s con p95 de 4,74 ms y 0% de errores. El checkout completó 24/24 compras simuladas con p95 de 77,80 ms. Tras alcanzar el rate limit del gateway, el 95,76% de las peticiones recibió HTTP 429.',
  },
  'lessons-learned': {
    en: 'Measuring before scaling prevented a misleading claim: adding replicas did not increase throughput because the bottleneck was elsewhere. The honest reading of the numbers — local, direct-to-service, single-replica — is more useful than a bigger headline. Next steps are documented: a load balancer in front of multiple gateway replicas, distributed rate limiting in Redis or at the edge, and separate database instances per service.',
    es: 'Medir antes de escalar evitó una afirmación engañosa: agregar réplicas no aumentó el throughput porque el cuello de botella estaba en otro lado. La lectura honesta de las cifras —local, directo al servicio, una réplica— es más útil que un titular más grande. Los siguientes pasos están documentados: un balanceador delante de varias réplicas del gateway, rate limit distribuido en Redis o en el borde y bases de datos separadas por servicio.',
  },
  'related-architecture': {
    en: 'The platform exercises patterns that appear in production distributed systems: API Gateway, Saga with compensation, Transactional Outbox, Idempotent Consumer, retry queues with Dead Letter Queue, rate limiting, and observability with OpenTelemetry traces, Prometheus metrics and Grafana dashboards.',
    es: 'La plataforma ejercita patrones que aparecen en sistemas distribuidos en producción: API Gateway, Saga con compensación, Transactional Outbox, consumidor idempotente, colas de reintento con Dead Letter Queue, rate limiting y observabilidad con trazas OpenTelemetry, métricas de Prometheus y dashboards de Grafana.',
  },
});

export const caseStudies: CaseStudy[] = [
  {
    slug: 'ladera',
    company: 'LADERA',
    title: {
      en: 'Event-driven commerce platform',
      es: 'Plataforma de e-commerce orientada a eventos',
    },
    summary: {
      en: 'Six microservices, saga checkout, transactional outbox and reproducible load tests with honest limits.',
      es: 'Seis microservicios, checkout con saga, transactional outbox y pruebas de carga reproducibles con límites explícitos.',
    },
    categories: ['scalability', 'architecture', 'infrastructure', 'reliability'],
    year: '2026',
    role: { en: 'Solo engineer', es: 'Ingeniero único' },
    period: { en: '2026', es: '2026' },
    stack: [
      'Astro',
      'Preact',
      'Hono',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Redis',
      'RabbitMQ',
      'Docker',
      'OpenTelemetry',
      'Prometheus',
      'Grafana',
      'k6',
    ],
    featured: true,
    image: {
      src: '/case-studies/ladera.webp',
      alt: {
        en: 'LADERA storefront home with specialty coffee products',
        es: 'Home de la tienda LADERA con productos de café de especialidad',
      },
    },
    diagram: {
      src: { en: "/case-studies/ladera-architecture.svg", es: "/case-studies/ladera-architecture-es.svg" },
      alt: {
        en: 'Diagram of the LADERA architecture: storefront, API gateway, six services, PostgreSQL, Redis and RabbitMQ with outbox events',
        es: 'Diagrama de la arquitectura de LADERA: storefront, API gateway, seis servicios, PostgreSQL, Redis y RabbitMQ con eventos de outbox',
      },
      caption: {
        en: 'Request path through the gateway and event flow between Order, Payment, Notification and RabbitMQ.',
        es: 'Ruta de las peticiones por el gateway y flujo de eventos entre Order, Payment, Notification y RabbitMQ.',
      },
    },
    contribution: {
      en: 'Individual contribution: architecture, OpenSpec design, service implementation, tests, load testing, CI/CD and deployment.',
      es: 'Contribución individual: arquitectura, diseño en OpenSpec, implementación de servicios, pruebas, pruebas de carga, CI/CD y despliegue.',
    },
    outcomes: {
      en: 'System outcome: verified behavior under the documented test scenarios. Limits are reported as open questions, not as production readiness claims.',
      es: 'Resultado del sistema: comportamiento verificado en los escenarios de prueba documentados. Los límites se reportan como preguntas abiertas, no como una afirmación de preparación para producción.',
    },
    sections: laderaSections,
    metrics: [
      {
        value: '2,999.84 req/s',
        label: {
          en: 'Catalog throughput (1 replica)',
          es: 'Throughput de catálogo (1 réplica)',
        },
        context: {
          en: 'Local k6 test, direct to catalog service, p95 912 µs, 0% HTTP errors, 36,002 requests.',
          es: 'Prueba local con k6, directo al servicio catalog, p95 de 912 µs, 0% de errores HTTP, 36.002 peticiones.',
        },
      },
      {
        value: "3",
        label: {
          en: 'Replicas with distributed traffic and unchanged throughput',
          es: 'Réplicas con tráfico repartido y sin mejora de rendimiento',
        },
        context: {
          en: '2,982.30 req/s, p95 2.70 ms, 0% errors, 105 iterations dropped by k6; next limits: k6, shared PostgreSQL and single gateway.',
          es: '2.982,30 req/s, p95 de 2,70 ms, 0% de errores, 105 iteraciones descartadas por k6; siguientes límites: k6, PostgreSQL compartido y gateway único.',
        },
      },
      {
        value: '139.46 req/s',
        label: {
          en: 'Catalog through the API gateway',
          es: 'Catálogo a través del API gateway',
        },
        context: {
          en: 'Closed-loop k6 scenario, 20 VUs, 6,976 requests, 0% HTTP errors, p95 4.74 ms.',
          es: 'Escenario k6 de lazo cerrado, 20 VUs, 6.976 peticiones, 0% de errores HTTP, p95 de 4,74 ms.',
        },
      },
      {
        value: '24 / 24',
        label: {
          en: 'Checkout sagas completed',
          es: 'Sagas de checkout completadas',
        },
        context: {
          en: 'Simulated purchases reaching paid state, p95 77.80 ms HTTP, ~200 ms end-to-end in local Docker.',
          es: 'Compras simuladas que llegan a estado pagado, p95 de 77,80 ms HTTP, ~200 ms de punta a punta en Docker local.',
        },
      },
      {
        value: '95.76%',
        label: {
          en: 'HTTP 429 after the rate limit',
          es: 'HTTP 429 tras alcanzar el rate limit',
        },
        context: {
          en: 'Default gateway limit of 300 req/min per IP; 429 share among requests after the first 300.',
          es: 'Límite por defecto del gateway de 300 req/min por IP; porcentaje de 429 entre las peticiones posteriores a las primeras 300.',
        },
      },
    ],
    links: [
      {
        label: { en: 'GitHub repository', es: 'Repositorio en GitHub' },
        href: 'https://github.com/ricardober93/ladera',
      },
      {
        label: { en: 'Live demo', es: 'Demo en vivo' },
        href: 'https://ladera.ricardober.world/',
      },
      {
        label: { en: 'Load test methodology', es: 'Metodología de pruebas de carga' },
        href: 'https://github.com/ricardober93/ladera/blob/main/docs/LOAD_TEST.md',
      },
    ],
    relatedPatterns: [
      {
        name: 'API Gateway',
        description: {
          en: 'Single entry point for auth, rate limiting, timeouts and routing.',
          es: 'Punto de entrada único para auth, rate limit, timeouts y ruteo.',
        },
      },
      {
        name: 'Saga with compensation',
        description: {
          en: 'Checkout coordinates stock reservation, payment and release on failure.',
          es: 'El checkout coordina reserva de stock, pago y liberación ante fallos.',
        },
      },
      {
        name: 'Transactional Outbox',
        description: {
          en: 'State change and event are committed in the same database transaction.',
          es: 'El cambio de estado y el evento se confirman en la misma transacción.',
        },
      },
      {
        name: 'Idempotent Consumer',
        description: {
          en: 'Processed events and unique constraints make at-least-once delivery safe.',
          es: 'Eventos procesados y restricciones únicas hacen segura la entrega at-least-once.',
        },
      },
      {
        name: 'Dead Letter Queue',
        description: {
          en: 'Retry queues with backoff and a DLQ after three failed attempts.',
          es: 'Colas de reintento con backoff y una DLQ tras tres intentos fallidos.',
        },
      },
      {
        name: 'Rate Limiting',
        description: {
          en: 'Per-IP limits at the gateway with verified HTTP 429 behavior.',
          es: 'Límites por IP en el gateway con comportamiento HTTP 429 verificado.',
        },
      },
      {
        name: 'Observability',
        description: {
          en: 'OpenTelemetry traces, Prometheus metrics and Grafana dashboards.',
          es: 'Trazas OpenTelemetry, métricas Prometheus y dashboards Grafana.',
        },
      },
    ],
    relatedSlugs: [],
  },
];

export const caseStudiesCopy: Record<Locale, CaseStudiesCopy> = {
  en: {
    eyebrow: '01 / Engineering Case Studies',
    homeEyebrow: '01 / Engineering Case Studies',
    homeTitle: 'Real problems. Engineering decisions.',
    homeLead:
      'A selection of technical challenges, architectural decisions and solutions built throughout my career.',
    allCases: 'All cases',
    indexTitle: 'Engineering Case Studies',
    indexLead:
      'Problems, constraints, trade-offs and verifiable results behind the systems I have built.',
    explore: 'Explore case study',
    filterLabel: 'Filter by category',
    filterAll: 'All',
    backToCases: 'Back to case studies',
    meta: {
      company: 'Company',
      role: 'Role',
      period: 'Period',
      stack: 'Stack',
      categories: 'Categories',
      patterns: 'Related architecture',
      links: 'Links',
      related: 'Related cases',
    },
    contributionLabel: 'Individual contribution',
    outcomesLabel: 'System outcome',
    metricsLabel: 'Measured results',
    diagramLabel: 'Architecture diagram',
    ctaEyebrow: 'Let’s talk',
    ctaTitle: 'Have a hard engineering problem to solve?',
    ctaAction: 'Get in touch',
    categories: {
      scalability: categoryLabels.scalability.en,
      architecture: categoryLabels.architecture.en,
      infrastructure: categoryLabels.infrastructure.en,
      performance: categoryLabels.performance.en,
      reliability: categoryLabels.reliability.en,
      ai: categoryLabels.ai.en,
    },
    sections: Object.fromEntries(
      (Object.keys(sectionTitles) as CaseStudySectionId[]).map((id) => [
        id,
        sectionTitles[id].en,
      ]),
    ) as Record<CaseStudySectionId, string>,
  },
  es: {
    eyebrow: '01 / Casos de estudio de ingeniería',
    homeEyebrow: '01 / Casos de estudio de ingeniería',
    homeTitle: 'Problemas reales. Decisiones de ingeniería.',
    homeLead:
      'Una selección de retos técnicos, decisiones arquitectónicas y soluciones construidas durante mi trayectoria.',
    allCases: 'Todos los casos',
    indexTitle: 'Casos de estudio de ingeniería',
    indexLead:
      'Problemas, restricciones, trade-offs y resultados verificables detrás de los sistemas que he construido.',
    explore: 'Explorar caso de estudio',
    filterLabel: 'Filtrar por categoría',
    filterAll: 'Todos',
    backToCases: 'Volver a casos de estudio',
    meta: {
      company: 'Empresa',
      role: 'Rol',
      period: 'Periodo',
      stack: 'Stack',
      categories: 'Categorías',
      patterns: 'Arquitectura relacionada',
      links: 'Enlaces',
      related: 'Casos relacionados',
    },
    contributionLabel: 'Contribución individual',
    outcomesLabel: 'Resultado del sistema',
    metricsLabel: 'Resultados medidos',
    diagramLabel: 'Diagrama de arquitectura',
    ctaEyebrow: 'Hablemos',
    ctaTitle: '¿Tienes un problema de ingeniería complejo por resolver?',
    ctaAction: 'Contáctame',
    categories: {
      scalability: categoryLabels.scalability.es,
      architecture: categoryLabels.architecture.es,
      infrastructure: categoryLabels.infrastructure.es,
      performance: categoryLabels.performance.es,
      reliability: categoryLabels.reliability.es,
      ai: categoryLabels.ai.es,
    },
    sections: Object.fromEntries(
      (Object.keys(sectionTitles) as CaseStudySectionId[]).map((id) => [
        id,
        sectionTitles[id].es,
      ]),
    ) as Record<CaseStudySectionId, string>,
  },
};

export function getCaseStudy(slug: string) {
  return caseStudies.find((item) => item.slug === slug);
}

export function getCaseStudyCategories(cases: CaseStudy[]) {
  return Array.from(new Set(cases.flatMap((item) => item.categories)));
}
