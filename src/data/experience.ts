export interface ExperienceMetric {
  readonly value: string;
  readonly label: string;
}

export interface ExperienceItem {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly modality: string;
  readonly period: string;
  readonly summary: string;
  readonly metrics: readonly ExperienceMetric[];
  readonly highlights: readonly string[];
  readonly technologies: readonly string[];
}

export const experiences: readonly ExperienceItem[] = [
  {
    id: "indigo-smart",
    company: "Indigo Smart Software Development",
    role: "Desarrollador Front-End y QA (Internship)",
    modality: "Remoto",
    period: "May. 2026 – Ago. 2026",
    summary:
      "Participación dual en ingeniería de interfaz y aseguramiento de calidad End-to-End, cerrando la brecha entre la detección de incidencias y su refactorización directa en producción.",
    metrics: [
      { value: "-90%", label: "Errores en producción" },
      { value: "+45", label: "Casos de prueba E2E" },
      { value: "RBAC", label: "Auditoría de accesos" },
    ],
    highlights: [
      "Diseñé y ejecuté más de 45 casos de prueba integrales (End-to-End) para validar reglas de negocio, integridad de datos y flujos UI/UX, reduciendo en un 90 % los errores en producción.",
      "Ejecuté la auditoría manual de seguridad y validación de permisos (RBAC) en la aplicación web, garantizando el aislamiento estricto de funcionalidades entre roles de usuario.",
      "Lideré la implementación de un módulo integral en el Frontend, traduciendo requerimientos de negocio en componentes modulares, escalables y tipados.",
      "Optimicé el ciclo de entrega al identificar defectos en QA y resolverlos directamente en el código fuente bajo principios SOLID para disminuir la deuda técnica.",
    ],
    technologies: [
      "Angular",
      "TypeScript",
      "SOLID",
      "E2E Testing",
      "RBAC Security",
      "Postman",
      "Git",
    ],
  },
];
