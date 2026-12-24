/** Services offered. Edit freely; pages render from this list. */

export type ServiceIcon = 'layers' | 'smartphone' | 'server' | 'bug' | 'wrench' | 'layout'

export interface Service {
  id: string
  title: string
  shortTitle: string
  icon: ServiceIcon
  summary: string
  description: string
  deliverables: string[]
  technologies: string[]
  benefits: string[]
}

export const services: Service[] = [
  {
    id: 'fullstack-web',
    title: 'Full-Stack Web Application Development',
    shortTitle: 'Full-Stack Web Apps',
    icon: 'layers',
    summary: 'Production-ready web applications, from the database to the interface your customers use.',
    description:
      'Need a reliable developer to build your next web application? I design and build complete web products — responsive React frontends, secure Spring Boot APIs and well-structured databases — so you get one accountable engineer for the whole stack.',
    deliverables: [
      'Business websites',
      'SaaS platforms',
      'Admin dashboards',
      'Customer portals',
      'REST API integrations',
      'Authentication systems',
      'Database-driven applications',
      'Custom business management systems',
    ],
    technologies: ['React', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL', 'MySQL', 'MongoDB'],
    benefits: [
      'One engineer accountable for frontend, backend and data',
      'Clean, documented code your team can maintain',
      'Responsive on desktop, tablet and mobile',
    ],
  },
  {
    id: 'flutter-app',
    title: 'Flutter Mobile App Development',
    shortTitle: 'Flutter Mobile Apps',
    icon: 'smartphone',
    summary: 'Android apps built with Flutter — fast, polished and connected to your backend.',
    description:
      'Reach your customers on mobile with a Flutter app that looks great and talks reliably to your APIs. I build new apps and improve existing ones, from sign-in flows to data-rich dashboards.',
    deliverables: [
      'Android applications',
      'Business mobile applications',
      'API-integrated mobile apps',
      'Authentication and profile systems',
      'Dashboard applications',
      'Bug fixing',
      'Improvements to existing applications',
    ],
    technologies: ['Flutter', 'Dart', 'REST APIs'],
    benefits: [
      'A single codebase that can grow to iOS later',
      'Smooth, native-feeling UI',
      'Built to work with your existing backend',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    shortTitle: 'Backend & APIs',
    icon: 'server',
    summary: 'Secure, scalable APIs and services with Java and Spring Boot.',
    description:
      'The backend is where reliability lives. I build REST APIs and services with clear contracts, proper validation, authentication and data integrity — the foundation your web and mobile apps depend on.',
    deliverables: [
      'REST APIs',
      'Spring Boot applications',
      'Authentication and authorization',
      'JWT and OAuth2 integration',
      'Database architecture',
      'Microservices',
      'Caching layers',
      'Third-party integrations',
    ],
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'Docker', 'Kafka'],
    benefits: [
      'Secure by design: validation, auth and auditability',
      'Architecture that scales with your business',
      'Clear API documentation for your team',
    ],
  },
  {
    id: 'web-bug-fixing',
    title: 'Web Application Bug Fixing',
    shortTitle: 'Web Bug Fixing',
    icon: 'bug',
    summary: 'Find the root cause, fix it properly and keep your product running.',
    description:
      'Something broken in production or blocking a release? I track down the root cause in React, TypeScript and Java/Spring Boot applications and fix it without introducing new problems.',
    deliverables: [
      'Frontend debugging',
      'Backend debugging',
      'API integration fixes',
      'Database issues',
      'Performance improvements',
      'React and TypeScript fixes',
    ],
    technologies: ['React', 'TypeScript', 'Java', 'Spring Boot', 'SQL'],
    benefits: ['Root-cause fixes, not workarounds', 'Clear explanation of what changed', 'Fast turnaround'],
  },
  {
    id: 'flutter-bug-fixing',
    title: 'Flutter Application Bug Fixing',
    shortTitle: 'Flutter Bug Fixing',
    icon: 'wrench',
    summary: 'Fix crashes, broken screens and API issues in your Flutter app.',
    description:
      'From layout overflows to state management bugs, I diagnose and fix issues in Flutter apps so your Android users get a stable, smooth experience.',
    deliverables: [
      'UI issues',
      'Navigation issues',
      'API integration problems',
      'State management problems',
      'Runtime errors',
      'Android application improvements',
    ],
    technologies: ['Flutter', 'Dart', 'Android'],
    benefits: ['Stable releases your users can trust', 'Fixes tested on real flows', 'Notes on how to avoid repeats'],
  },
  {
    id: 'saas',
    title: 'SaaS and Business Application Development',
    shortTitle: 'SaaS & Business Apps',
    icon: 'layout',
    summary: 'Custom software that runs your operations — dashboards, workflows and reporting.',
    description:
      "Let's turn your business requirements into scalable software. I build custom SaaS and internal tools that replace spreadsheets and manual work with clear, automated workflows.",
    deliverables: [
      'Business dashboards',
      'Customer management',
      'Service management',
      'Workflow automation',
      'Admin panels',
      'Reporting systems',
    ],
    technologies: ['React', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'Docker'],
    benefits: [
      'Software shaped around your actual workflow',
      'Role-based access for your team',
      'Data you can report on and trust',
    ],
  },
]
