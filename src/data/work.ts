export function portfolio(es: boolean) {
  const t = (en: string, spanish: string) => (es ? spanish : en);
  const play = "https://play.google.com/store/apps/details?id=";
  const github = "https://github.com/ricardober93";
  const featured = [
    {
      slug: "ladera",
      name: "LADERA",
      type: t(
        "Specialty coffee · E-commerce",
        "Café de especialidad · E-commerce",
      ),
      line: t(
        "A specialty coffee store with a cart that follows you across devices.",
        "Una tienda de café de especialidad con un carrito que te sigue en cualquier dispositivo.",
      ),
      story: t(
        "LADERA is a fictional coffee store built as a production-style e-commerce system: six services, an API gateway, PostgreSQL, Redis and RabbitMQ behind a server-rendered storefront. The cart lives in Redis so it follows you across devices and merges when you sign in, and checkout runs as a saga with idempotency, retries and stock compensation. The public demo uses test cards and sample data; no real charges are made.",
        "LADERA es una tienda ficticia de café construida como un e-commerce de nivel producción: seis servicios, un API gateway, PostgreSQL, Redis y RabbitMQ detrás de un storefront renderizado en servidor. El carrito vive en Redis para seguirte entre dispositivos y se fusiona al iniciar sesión, y el checkout corre como una saga con idempotencia, reintentos y compensación de stock. La demo pública usa tarjetas de prueba y datos ficticios; no hay cobros reales.",
      ),
      stack:
        "Astro · Preact · Hono · TypeScript · PostgreSQL · Redis · RabbitMQ · Docker · OpenTelemetry",
      href: "https://ladera.ricardober.world/",
      action: t("Open demo", "Abrir demo"),
      alt: t(
        "LADERA storefront home with specialty coffee",
        "Home de LADERA con café de especialidad",
      ),
    },
    {
      slug: "kampeon",
      name: "KAMPEÓN",
      type: t("Football · Mobile", "Fútbol · Móvil"),
      line: t(
        "One place to run an amateur football team.",
        "Tu equipo de fútbol amateur en un solo lugar.",
      ),
      story: t(
        "A captain needs to know who can play before setting a lineup. I designed the app around the next practice, so captains can invite players, check attendance and manage the squad from their phone.",
        "Antes de armar la alineación, el capitán necesita saber quién puede jugar. Diseñé la app en torno a la próxima práctica para que pueda convocar jugadores, revisar la asistencia y gestionar la plantilla desde el celular.",
      ),
      stack: "React Native · Expo · Hono · Cloudflare D1",
      href: play + "com.once.app",
      action: "Google Play",
      alt: t(
        "Team dashboard with attendance and next practice",
        "Panel del equipo con asistencia y próxima práctica",
      ),
    },
    {
      slug: "vera",
      name: "VERA",
      type: t("Property management · Mobile", "Copropiedades · Móvil"),
      line: t(
        "Maintenance requests for residential buildings.",
        "Mantenimiento para conjuntos residenciales.",
      ),
      story: t(
        "When a pipe bursts, a building manager needs a crew quickly. I designed a flow that separates emergencies from scheduled work and lets managers request help, compare quotes and track the job.",
        "Cuando se rompe una tubería, la administración necesita encontrar una cuadrilla rápidamente. Diseñé un flujo que separa urgencias de trabajos programados y permite solicitar ayuda, comparar cotizaciones y seguir cada servicio.",
      ),
      stack: "React Native · Expo · TypeScript",
      action: t("Closed testing", "Pruebas cerradas"),
      alt: t(
        "New urgent maintenance request with available trades",
        "Nueva urgencia de mantenimiento con oficios disponibles",
      ),
    },
    {
      slug: "balota",
      name: "Balota",
      type: t("Live bingo · Web", "Bingo en vivo · Web"),
      line: t(
        "Follow the draw and check your cards live.",
        "Sigue el sorteo y revisa tus cartones en vivo.",
      ),
      story: t(
        "It is easy to miss a number when playing several bingo cards. I brought the latest draw, number history and cards together on one screen. The demo uses sample data. No real money is involved.",
        "Al jugar con varios cartones es fácil perder un número. Reuní la última balota, el historial del sorteo y los cartones en una pantalla. La demo usa datos ficticios y no admite dinero real.",
      ),
      stack: "React · Three.js · Vite · Cloudflare Workers",
      href: "https://bingo.ricardober.world/",
      action: t("Open demo", "Abrir demo"),
      alt: t(
        "Live draw, number history and bingo cards",
        "Sorteo, historial de balotas y cartones",
      ),
    },
  ];
  const training = [
    { topic: t("Applied AI", "IA aplicada"), courses: [
      ["cloud-quest-ai", "AWS Cloud Quest: Generative AI Practitioner", "2026-12-30", "EN"],
      ["ml-ai", "Fundamentals of Machine Learning and Artificial Intelligence"],
      ["use-cases", "Exploring Artificial Intelligence Use Cases and Applications"],
      ["generative-ai", "Developing Generative Artificial Intelligence Solutions"],
      ["bedrock", "Amazon Bedrock Getting Started"],
      ["quick", "AWS SimuLearn: Chat e información con tecnología de IA con AWS Quick"],
    ] },
    { topic: t("Responsible AI and security", "IA responsable y seguridad"), courses: [
      ["responsible-ai", "Responsible Artificial Intelligence Practices"],
      ["security", "Security, Compliance, and Governance for AI Solutions"],
    ] },
    { topic: t("Cloud", "Nube"), courses: [
      ["cloud", "AWS Cloud Practitioner Essentials"],
    ] },
  ];
  const timon = {
    slug: "timon",
    name: "TIMÓN",
    href: "https://timon.ricardober.world/",
    type: t("Beauty salons · Web", "Salones de belleza · Web"),
    story: t(
      "I built TIMÓN to manage salon bookings, sales and daily cash balances. I’m testing an AI assistant with Cloudflare Workers AI that drafts messages for the owner to review.",
      "Creé TIMÓN para gestionar citas, ventas y cierres de caja en salones de belleza. Estoy probando un copiloto con Cloudflare Workers AI que redacta mensajes para que el dueño los revise.",
    ),
    alt: t("TIMÓN welcome screen with a sailboat", "Pantalla de bienvenida de TIMÓN con un velero"),
  };
  const apps = [
    [
      "VERA",
      t("Maintenance for residential buildings", "Mantenimiento de conjuntos residenciales"),
      t("View project", "Ver proyecto"),
      es ? "/es/projects/vera/" : "/projects/vera/",
    ],
    [
      "TIMÓN",
      t(
        "Bookings and sales for beauty salons",
        "Agenda y ventas para salones de belleza",
      ),
      t("Open app", "Abrir app"),
      timon.href,
    ],
    [
      "KAMPEÓN",
      t("Amateur football team management", "Gestión de equipos de fútbol amateur"),
      "Google Play",
      play + "com.once.app",
    ],
    [
      "Chumo Patines",
      t("Urban skating club", "Club de patinaje urbano"),
      "Google Play",
      play + "com.skateteam.app",
    ],
  ];
  const more = [
    [
      "Balota",
      t("Live bingo and card tracking", "Bingo en vivo y seguimiento de cartones"),
      t("View project", "Ver proyecto"),
      es ? "/es/projects/balota/" : "/projects/balota/",
    ],
    [
      "LADERA",
      t("Specialty coffee store", "Tienda de café de especialidad"),
      t("View project", "Ver proyecto"),
      es ? "/es/projects/ladera/" : "/projects/ladera/",
    ],
    [
      "Nexo",
      t(
        "Simulated payment orchestration with Go and PostgreSQL",
        "Orquestador de pagos simulados con Go y PostgreSQL",
      ),
      "GitHub",
      github + "/nexo",
    ],
    [
      "Recicla+ Escolar",
      t("Recycling at school", "Reciclaje en colegios"),
      t("Mobile", "Móvil"),
    ],
    [
      "ES LA TRUE MEN",
      t("Daily quotes and widgets", "Frases diarias y widgets"),
      "iOS / Android",
    ],
    [
      "Aureco",
      t("Home and office cleaning", "Aseo para casas y oficinas"),
      "Android",
    ],
    [
      "GeoField GIS",
      t("Field mapping for geologists", "Cartografía de campo para geólogos"),
      "Android / Windows",
    ],
    [
      "Panels.lat",
      t("Online reading platform", "Plataforma de lectura en línea"),
      "GitHub",
      github + "/lector-novelas-online",
    ],
    [
      "Tingo Tingo Tango",
      t("Party game on one device", "Juego grupal con un solo dispositivo"),
      "Demo",
      "https://tingo-tingo-tango.vercel.app/",
    ],
    [
      "MaderaLab",
      t("3D furniture designer", "Diseño de muebles en 3D"),
      "GitHub",
      github + "/MaderaLab",
    ],
  ];
  const jobs = [
    [
      "Cobre",
      "Senior Software Frontend Engineer",
      t("May – Dec 2026", "May – Dic 2026"),
      t(
        "I built Vue interfaces and backend APIs for B2B payments. I added circuit breakers to keep critical flows usable during service failures.",
        "Desarrollé interfaces en Vue y APIs para pagos B2B. Incorporé mecanismos de recuperación para mantener los flujos críticos ante fallos externos.",
      ),
    ],
    [
      "Mercado Libre",
      "Software Engineer",
      t("Aug 2023 – May 2026", "Ago 2023 – May 2026"),
      t(
        "I built bulk video uploads and batch authorization flows for thousands of concurrent users.",
        "Implementé la carga masiva de videos y la autorización por lotes para miles de usuarios simultáneos.",
      ),
    ],
    [
      "Bolsiyo",
      "Senior Frontend Developer",
      t("Jan – Aug 2023", "Ene – Ago 2023"),
      t(
        "I led the Angular architecture, organized the code by business domain and set engineering standards with the team.",
        "Lideré la arquitectura en Angular, organicé el código por dominios de negocio y definí estándares con el equipo.",
      ),
    ],
    [
      "IES",
      "Frontend Developer",
      t("Feb 2021 – Dec 2022", "Feb 2021 – Dic 2022"),
      t(
        "I led the move from a monolith to modules and optimized server rendering for faster loads and better indexing.",
        "Lideré la migración de un monolito a módulos y optimicé el renderizado en servidor para mejorar la carga y la indexación.",
      ),
    ],
  ];
  return { t, featured, timon, apps, more, jobs, github, training };
}
