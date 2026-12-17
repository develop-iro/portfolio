export type ExperiencePeriod = { startDate: string } & (
  | { status: 'current'; endDate?: never }
  | { status: 'former'; endDate?: string }
);

export type Experience = ExperiencePeriod & {
  company: string;
  url?: string;
  title: { en: string; es: string };
  responsibilities: { en: string[]; es: string[] };
};

export const experience: Experience[] = [
  {
    company: 'Why Ads Media',
    title: { en: 'Tech Lead', es: 'Tech Lead' },
    startDate: '2026-11-04',
    status: 'current',
    responsibilities: {
      en: [
        'Lead a team of three interns and coordinate technical priorities across the department.',
        'Set technical direction across architecture, security, DevOps and delivery readiness.',
        'Coordinate production stability, incident response, testing standards and code review practices.',
        'Guide the progressive migration of WAI Center, WAI Clients and WAI Tools while maintaining continuity for WAM-UP.',
        'Coordinate delivery work for Doña Carmen, including scope definition, functional validation, security and deployment readiness.',
      ],
      es: [
        'Lidero un equipo de tres becarios y coordino las prioridades tecnicas del departamento.',
        'Defino la direccion tecnica en arquitectura, seguridad, DevOps y preparacion de entregas.',
        'Coordino la estabilidad en produccion, la respuesta ante incidencias, los estandares de testing y las practicas de revision de codigo.',
        'Guio la migracion progresiva de WAI Center, WAI Clients y WAI Tools manteniendo la continuidad de WAM-UP.',
        'Coordino el trabajo de entrega de Dona Carmen, incluyendo la definicion de alcance, la validacion funcional, la seguridad y la preparacion del despliegue.',
      ],
    },
  },
  {
    company: 'BBVA Technology',
    url: 'https://www.bbvatechnology.com/',
    title: {
      en: 'Senior Frontend Developer & Software Architect',
      es: 'Senior Frontend Developer & Software Architect',
    },
    startDate: '2024-05',
    status: 'former',
    endDate: '2026-11-03',
    responsibilities: {
      en: [
        'Developed frontend interfaces with React 18+ and TypeScript 5+ using modular architecture and reusable components.',
        'Defined cross-cutting frontend pieces using hexagonal architecture, SOLID and Clean Code principles to improve integration, testability and maintainability.',
        'Led AI-assisted migration automation with agents, orchestration and Spec Driven Development, integrating scaffolding, Storybook and testing workflows.',
        'Modernised Ember/HBS components into Lit and Web Components while protecting legacy behaviour through technical validation.',
        'Applied QUnit, Vitest, Sinon and Playwright to prevent regressions across critical journeys.',
        'Optimised Lit properties, directives and lifecycle work to avoid unnecessary processing.',
        'Validated accessibility with axe, accessibility tree inspection, VoiceOver and TalkBack across web, iOS and Android.',
        'Acted as a technical reference through code review, ESLint rules, mentoring and onboarding.',
      ],
      es: [
        'Desarrollé interfaces frontend con React 18+ y TypeScript 5+ mediante arquitectura modular y componentes reutilizables.',
        'Definí piezas transversales con criterios de arquitectura hexagonal, SOLID y Clean Code para mejorar integración, testabilidad y mantenimiento.',
        'Lideré la automatización de migraciones mediante IA, agentes, orquestación y Spec Driven Development, integrando scaffolding, Storybook y testing.',
        'Modernicé componentes Ember/HBS hacia Lit y Web Components protegiendo el comportamiento legacy mediante validaciones técnicas.',
        'Apliqué QUnit, Vitest, Sinon y Playwright para prevenir regresiones en flujos críticos.',
        'Optimicé propiedades, directivas y lifecycle de Lit para evitar procesamiento innecesario.',
        'Validé la accesibilidad con axe, accessibility tree, VoiceOver y TalkBack en web, iOS y Android.',
        'Actué como referente técnico mediante code review, reglas ESLint, mentoring y onboarding.',
      ],
    },
  },
  {
    company: 'BBVA',
    url: 'https://www.bbva.com/',
    title: { en: 'Senior Frontend Developer', es: 'Senior Frontend Developer' },
    startDate: '2023-03',
    status: 'former',
    endDate: '2024-05',
    responsibilities: {
      en: [
        'Developed interfaces with React 18+ and TypeScript 5+ through reusable components.',
        'Integrated REST APIs and managed UI state with modular architecture, SOLID principles and code quality standards.',
        'Worked in hybrid banking environments with AWS, Jenkins, Bamboo, Lerna and Bash-based tooling.',
      ],
      es: [
        'Desarrolle interfaces con React 18+ y TypeScript 5+ mediante componentes reutilizables.',
        'Integre APIs REST y gestione estado de interfaz con arquitectura modular, principios SOLID y criterios de calidad.',
        'Trabaje en entornos bancarios hibridos con AWS, Jenkins, Bamboo, Lerna y tooling basado en Bash.',
      ],
    },
  },
  {
    company: 'Minsait',
    url: 'https://www.minsait.com/es',
    title: { en: 'Full Stack Developer', es: 'Full Stack Developer' },
    startDate: '2022-06',
    status: 'former',
    endDate: '2023-03',
    responsibilities: {
      en: [
        'Developed full-stack features with React, TypeScript and Node.js, integrating interfaces and APIs end to end.',
        'Modernised components through the Ember Classic to Ember Octane/Glimmer migration, reducing dependency on legacy patterns.',
        'Wrote end-to-end tests with Cucumber and WebDriver, and unit tests with QUnit and Sinon.',
      ],
      es: [
        'Desarrolle funcionalidades full stack con React, TypeScript y Node.js, integrando interfaces y APIs de extremo a extremo.',
        'Modernice componentes mediante la migracion Ember Classic a Ember Octane/Glimmer, reduciendo dependencia de patrones legacy.',
        'Escribi tests end-to-end con Cucumber y WebDriver, y tests unitarios con QUnit y Sinon.',
      ],
    },
  },
];
