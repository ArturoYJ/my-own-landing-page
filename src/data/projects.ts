export interface ProjectMetric {
  readonly value: string;
  readonly label: string;
}

export interface ProjectData {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly architectureLabel: string;
  readonly shortDesc: string;
  readonly year: string;
  readonly accent: string;
  readonly image: string;
  readonly images: readonly string[];
  readonly metrics: readonly ProjectMetric[];
  readonly tags: readonly string[];
  readonly github: string;
  readonly overview: string;
  readonly challenges: readonly string[];
  readonly results: readonly string[];
  readonly fit?: "cover" | "contain";
  readonly aspectRatio?: string;
  readonly bgColor?: string;
}

export const projects: readonly ProjectData[] = [
  {
    id: "glamstock",
    title: "GlamStock",
    subtitle: "Sistema de Inventarios para PyMEs",
    architectureLabel: "SOA · AWS Cloud",
    shortDesc:
      "Evolución de monolito a Arquitectura Orientada a Servicios (SOA). Validación estricta con Zod que redujo errores de integración en un 70 % sobre una BD PostgreSQL normalizada con 7 entidades.",
    year: "Mar. 2026",
    accent: "#a78bfa",
    image: "/glamstock/glamstock.webp",
    images: [
      "/glamstock/glamstock.webp",
      "/glamstock/architecture.svg",
      "/glamstock/glamstock2.webp",
      "/glamstock/glamstock3.webp",
      "/glamstock/glamstock4.webp",
    ],
    metrics: [
      { value: "-70%", label: "Errores de integración" },
      { value: "+1,500", label: "Registros SKU" },
      { value: "7", label: "Entidades 3NF" },
    ],
    tags: [
      "Next.js",
      "Express.js",
      "PostgreSQL",
      "Docker",
      "AWS",
      "Zod",
      "TypeScript",
    ],
    github: "https://github.com/ArturoYJ/GlamStock",
    overview:
      "GlamStock es un sistema de gestión de inventarios diseñado para pequeñas y medianas empresas del sector retail y cosmético. Nació como un monolito y evolucionó hacia una Arquitectura Orientada a Servicios (SOA) para desacoplar infraestructura, API de dominio y cliente web.",
    challenges: [
      "Migración progresiva de monolito a SOA sin interrumpir el servicio operativo existente.",
      "Diseño de esquemas de validación robustos con Zod para garantizar la integridad de los datos de entrada.",
      "Configuración de infraestructura cloud con alta disponibilidad en AWS (EC2 y RDS).",
      "Normalización de base de datos PostgreSQL con 7 entidades para soportar +1,500 registros de inventario.",
    ],
    results: [
      "Reducción de errores de integración en un 70 % tras implementar validación tipada con Zod.",
      "Separación completa de infraestructura, API Express y cliente Next.js bajo SOA.",
      "Persistencia transaccional confiable con PostgreSQL en AWS RDS.",
      "Despliegue automatizado mediante contenedores Docker y GitHub Actions.",
    ],
    fit: "cover",
    bgColor: "#0a0a0c",
  },
  {
    id: "savia",
    title: "SAVIA",
    subtitle: "Plataforma de Abasto Recurrente — Arquitectura Hexagonal",
    architectureLabel: "Hexagonal · Next.js 16",
    shortDesc:
      "Aplicación full-stack con Next.js 16, SQL parametrizado puro sobre PostgreSQL (sin ORM) y un motor transaccional idempotente que materializa pedidos semanales recurrentes.",
    year: "Ago. 2026",
    accent: "#f59e0b",
    image: "/savia/architecture.svg",
    images: ["/savia/architecture.svg", "/savia/order-engine.svg"],
    metrics: [
      { value: "ACID", label: "Transacciones pg" },
      { value: "0 ORM", label: "SQL parametrizado" },
      { value: "E2E", label: "Suite Playwright" },
    ],
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL (pg)",
      "Hexagonal Architecture",
      "Zod",
      "JWT HttpOnly",
      "Playwright",
    ],
    github: "https://github.com/ArturoYJ/FreshMarket",
    overview:
      "SAVIA gestiona el abasto agrícola local recurrente mediante plantillas configurables ('Mandado Fijo'). El núcleo del servidor implementa Arquitectura Hexagonal pura: servicios de dominio desacoplados, repositorios con SQL parametrizado directo sobre el driver pg y verificación End-to-End con Playwright.",
    challenges: [
      "Aislar la lógica de negocio de Next.js Route Handlers y del driver PostgreSQL mediante flujo de dependencias hacia el dominio.",
      "Diseñar un generador perezoso e idempotente de pedidos diarios sin depender de cron jobs externos ni duplicar órdenes.",
      "Implementar autenticación JWT con cookies HttpOnly y protección de rutas mediante proxy.ts bajo las convenciones de Next.js 16.",
      "Garantizar consistencia atómica en creación de suscripciones y actualización de estados logísticos.",
    ],
    results: [
      "Motor transaccional con withTransaction (BEGIN/COMMIT/ROLLBACK) libre de duplicados ante consultas concurrentes.",
      "Control total sobre índices, consultas y uniones SQL sin sobrecarga ni abstracciones opacas de ORM.",
      "Validación exhaustiva de entradas con uniones discriminadas en Zod.",
      "Cobertura de flujos críticos de usuario y administración automatizada con Playwright.",
    ],
    fit: "cover",
    bgColor: "#07070a",
  },
  {
    id: "huginmunin",
    title: "Hugin & Munin",
    subtitle: "ZOOMAT — Gestión de Especies en Cautiverio",
    architectureLabel: "Hexagonal · Kotlin/Ktor",
    shortDesc:
      "Centralización de registros clínicos y censales para +200 especies protegidas del Zoológico Miguel Álvarez del Toro (ZOOMAT), con API REST en Kotlin/Ktor bajo Arquitectura Hexagonal.",
    year: "Nov. – Dic. 2025",
    accent: "#34d399",
    image: "/hugin/architecture.svg",
    images: ["/hugin/architecture.svg", "/hugin/huginmunin.webp"],
    metrics: [
      { value: "+200", label: "Especies gestionadas" },
      { value: "Segundos", label: "Generación de reportes" },
      { value: "Hexagonal", label: "Puertos y adaptadores" },
    ],
    tags: [
      "Angular",
      "Kotlin",
      "Ktor",
      "PostgreSQL",
      "Hexagonal Architecture",
      "REST API",
    ],
    github: "https://github.com/ArturoYJ/hugin_munin_ng",
    overview:
      "Hugin & Munin es una plataforma de gestión diseñada para el Zoológico Miguel Álvarez del Toro (ZOOMAT) en Chiapas. Resuelve la fragmentación y pérdida de registros de especies en cautiverio mediante una API REST en Kotlin/Ktor desacoplada y un cliente web en Angular.",
    challenges: [
      "Centralización de datos históricamente dispersos en papel y hojas de cálculo heterogéneas.",
      "Diseño de una API desacoplada mediante Arquitectura Hexagonal en Kotlin/Ktor.",
      "Colaboración en equipo multidisciplinario aplicando metodología ágil.",
      "Asegurar trazabilidad íntegra en registros de especies protegidas.",
    ],
    results: [
      "API REST completamente desacoplada de la lógica de negocio bajo Arquitectura Hexagonal.",
      "Sistema de conteo y reporte de especies en tiempo real.",
      "Reducción del tiempo de generación de reportes operativos de días a segundos.",
      "Integración directa con el flujo de trabajo clínico y administrativo del zoológico.",
    ],
    fit: "cover",
    bgColor: "#07070a",
  },
  {
    id: "enlaceseguro",
    title: "EnlaceSeguro",
    subtitle: "Análisis Asíncrono de Enlaces en Sandbox Aislado",
    architectureLabel: "Workers · Chromium Sandbox",
    shortDesc:
      "Sistema distribuido para inspección de URLs sospechosas compuesto por app móvil Expo, API REST, cola de workers asíncronos y un sandbox con navegador Chromium headless sobre MongoDB.",
    year: "Nov. 2026",
    accent: "#38bdf8",
    image: "/enlaceseguro/architecture.svg",
    images: ["/enlaceseguro/architecture.svg", "/enlaceseguro/preview.webp"],
    metrics: [
      { value: "4", label: "Servicios acoplados" },
      { value: "Sandbox", label: "Detonación headless" },
      { value: "CodeQL", label: "Análisis estático" },
    ],
    tags: [
      "Node.js",
      "TypeScript",
      "Expo",
      "Headless Chromium",
      "Worker Queue",
      "MongoDB",
      "Docker",
    ],
    github: "https://github.com/ArturoYJ/Enlace-Seguro",
    overview:
      "EnlaceSeguro explora el análisis automatizado de enlaces sospechosos sin bloquear la experiencia móvil. La aplicación Expo delega la URL a una API REST que encola la inspección hacia un worker encargado de detonar el enlace dentro de un sandbox Chromium aislado y persistir las señales en MongoDB.",
    challenges: [
      "Desacoplar la recepción HTTP de la ejecución pesada de navegador mediante un worker asíncrono dedicado.",
      "Orquestar un entorno reproducible con MongoDB, API, consola administrativa y sandbox headless.",
      "Automatizar el aprovisionamiento local con scripts POSIX idempotentes (up, configure, migrate, seed-admin).",
      "Mantener trazabilidad del ciclo de vida del token y validación de seguridad estática con CodeQL.",
    ],
    results: [
      "Pipeline completo funcional de cliente móvil a sandbox Chromium con capturas WebP de evidencia.",
      "Consola administrativa desacoplada para auditoría de análisis e historial.",
      "Despliegue local determinista en contenedores Docker con scripts de verificación de puertos.",
      "Documentación operativa y runbooks exhaustivos para entorno LAN.",
    ],
    fit: "cover",
    bgColor: "#07070a",
  },
  {
    id: "pillup",
    title: "PillUp",
    subtitle: "Aplicación Móvil Nativa de Salud — Android MVVM",
    architectureLabel: "Strict MVVM · Android",
    shortDesc:
      "App nativa Android para gestión de medicamentos y contactos de emergencia. Arquitectura MVVM estricta con Jetpack Compose, ViewModel y LiveData con sincronización en tiempo real en Firebase.",
    year: "Nov. 2025",
    accent: "#60a5fa",
    image: "/pillup/architecture.svg",
    images: [
      "/pillup/architecture.svg",
      "/pillup/vistade3/bienvenida1.webp",
      "/pillup/vistade3/procesoMedicamentos.webp",
      "/pillup/vistade2/medicamentos.webp",
      "/pillup/vistade2/verContacto.webp",
    ],
    metrics: [
      { value: "MVVM", label: "Patrón estricto" },
      { value: "Compose", label: "UI declarativa" },
      { value: "Realtime", label: "Firebase Sync" },
    ],
    tags: [
      "Kotlin",
      "Jetpack Compose",
      "Firebase",
      "MVVM",
      "LiveData",
      "ViewModel",
      "Android",
    ],
    github: "https://github.com/ArturoYJ/PillUp",
    overview:
      "PillUp es una aplicación móvil nativa para Android orientada a la gestión personal de medicamentos, horarios de toma y contactos de emergencia. Implementa una Arquitectura MVVM estricta que garantiza la persistencia del estado ante cambios de configuración del dispositivo.",
    challenges: [
      "Implementación estricta del patrón MVVM con separación de responsabilidades entre UI y estado.",
      "Manejo resiliente de cambios de configuración (rotación de pantalla, idioma) sin pérdida de estado.",
      "Integración con Firebase para autenticación y persistencia de datos en tiempo real.",
      "Diseño de interfaz declarativa, legible y accesible con Jetpack Compose.",
    ],
    results: [
      "Persistencia íntegra del estado ante cambios de configuración mediante ViewModel y LiveData.",
      "Interfaz reactiva y modular construida íntegramente con Jetpack Compose.",
      "Sincronización en tiempo real de medicamentos y contactos de emergencia en Firebase.",
      "Arquitectura limpia preparada para incorporar notificaciones locales y nuevos módulos clínicos.",
    ],
    fit: "contain",
    aspectRatio: "16 / 9",
    bgColor: "#07070a",
  },
];

export const projectsById: Record<string, ProjectData> = Object.fromEntries(
  projects.map((project) => [project.id, project])
);
