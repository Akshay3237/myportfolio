/**
 * Personal portfolio projects (independent of employer work).
 *
 * - `images` paths are relative to /public (the base path is added automatically).
 * - `repoUrl` / `liveUrl`: only add verified, public links. Leave empty otherwise.
 * - `needsDetails: true` marks an entry that is not ready. It shows in `npm run dev`
 *   with a warning badge and is hidden from production builds.
 */

export interface ProjectImage {
  src: string
  alt: string
  kind: 'desktop' | 'mobile'
}

export interface Project {
  slug: string
  name: string
  tagline: string
  category: string
  summary: string
  problem?: string
  highlights: string[]
  components?: string[]
  technologies: string[]
  stackDetails?: { layer: string; items: string }[]
  images: ProjectImage[]
  accent: 'cyan' | 'violet' | 'blue' | 'emerald'
  repoUrl?: string
  liveUrl?: string
  disclaimer?: string
  needsDetails?: boolean
}

export const projects: Project[] = [
  {
    slug: 'servicepilot',
    name: 'ServicePilot',
    tagline: 'Field Service Management SaaS',
    category: 'Multi-tenant SaaS · Web + Mobile',
    summary:
      'A multi-tenant platform for home and commercial service businesses. Office staff book appointments, dispatch technicians, track work orders, quote, invoice and collect payments in a React web app, while technicians run their day from a Flutter app.',
    problem:
      'Small and mid-sized service companies often run on phone calls, whiteboards and spreadsheets — leading to double-booked technicians, lost job notes and slow invoicing. ServicePilot puts the full job lifecycle in one system: customer → appointment → work order → technician → estimate → invoice → payment → reporting.',
    highlights: [
      'Multi-tenant architecture: company_id on every tenant-owned row, tenant resolved from the JWT',
      'JWT auth with refresh-token rotation, reuse detection and login rate limiting',
      'Dispatch board with drag-and-drop assignment and conflict checks',
      'Work orders with an enforced status state machine, notes, photos and timeline',
      'Estimates, invoices with server-computed tax, PDF download and overdue detection',
      'Idempotent payment recording with partial payments and overpayment prevention',
      'Super Admin console with platform KPIs (MRR, ARR, GMV) and tenant management',
      'Flutter technician app: job list, en route / start / complete, notes, photos, schedule',
    ],
    technologies: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Redis', 'React', 'TypeScript', 'Flutter', 'Docker'],
    stackDetails: [
      { layer: 'Backend', items: 'Java 21, Spring Boot 3.5, Spring Security, Data JPA, Flyway, springdoc-openapi, JJWT, OpenPDF' },
      { layer: 'Data', items: 'PostgreSQL 16, Redis 7 (token blacklist, rate limiting)' },
      { layer: 'Web', items: 'React 19, TypeScript, Vite, MUI, Redux Toolkit + RTK Query, React Hook Form + Zod, Recharts, dnd-kit' },
      { layer: 'Mobile', items: 'Flutter 3, Dart, GetX, Dio, flutter_secure_storage' },
      { layer: 'Runtime', items: 'Docker Compose, nginx gateway' },
    ],
    images: [
      { src: 'images/projects/servicepilot/web-dashboard.webp', alt: 'ServicePilot dashboard with revenue and job KPIs', kind: 'desktop' },
      { src: 'images/projects/servicepilot/web-dispatch.webp', alt: 'ServicePilot dispatch board with technician timelines', kind: 'desktop' },
      { src: 'images/projects/servicepilot/web-work-orders.webp', alt: 'ServicePilot work orders list', kind: 'desktop' },
      { src: 'images/projects/servicepilot/web-invoices.webp', alt: 'ServicePilot invoices list', kind: 'desktop' },
      { src: 'images/projects/servicepilot/mobile-dashboard.webp', alt: 'ServicePilot technician app dashboard', kind: 'mobile' },
      { src: 'images/projects/servicepilot/mobile-job-details.webp', alt: 'ServicePilot technician app job details', kind: 'mobile' },
    ],
    accent: 'cyan',
  },
  {
    slug: 'govconnect',
    name: 'GovConnect',
    tagline: 'Public Schemes Discovery Platform',
    category: 'Full-Stack Platform · Web + Admin + Mobile',
    summary:
      'A platform for discovering government schemes, jobs, scholarships and public services, with a public website, a role-based admin console, a Flutter mobile app and a Spring Boot API — all running in Docker.',
    problem:
      'Information about public schemes is scattered and hard to search. GovConnect organizes listings with eligibility, required documents, step-by-step application guidance and downloadable attachments in one searchable place.',
    highlights: [
      'Email OTP registration with HMAC-stored codes, expiry, resend cooldown and Redis rate limiting',
      'JWT access tokens with rotating refresh tokens and reuse detection',
      'Admin console with SUPER_ADMIN / ADMIN roles and 10 fine-grained permissions enforced on the backend',
      'Scheme publishing workflow: draft, preview, publish, unpublish, archive, schedule',
      'Attachment management with MIME sniffing and S3-compatible storage (MinIO)',
      'Every admin action audit-logged; trigram full-text search with filters and sorting',
    ],
    technologies: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Redis', 'React', 'TypeScript', 'Flutter', 'Docker'],
    stackDetails: [
      { layer: 'Backend', items: 'Java 21, Spring Boot 3.5, Spring Security, JPA, Flyway, MapStruct, ShedLock, Apache Tika, AWS SDK v2 (S3)' },
      { layer: 'Data', items: 'PostgreSQL 16, Redis 7, MinIO (S3-compatible)' },
      { layer: 'Web', items: 'React 19, TypeScript, Vite, MUI, Redux Toolkit / RTK Query, React Router, Recharts, Vitest' },
      { layer: 'Mobile', items: 'Flutter 3, Dart, GetX, Dio, flutter_secure_storage' },
      { layer: 'Infrastructure', items: 'Docker Compose, nginx gateway, GitHub Actions' },
    ],
    images: [
      { src: 'images/projects/govconnect/web-home.webp', alt: 'GovConnect public website home page', kind: 'desktop' },
      { src: 'images/projects/govconnect/web-scheme-details.webp', alt: 'GovConnect scheme details page', kind: 'desktop' },
      { src: 'images/projects/govconnect/admin-dashboard.webp', alt: 'GovConnect admin dashboard', kind: 'desktop' },
      { src: 'images/projects/govconnect/admin-schemes.webp', alt: 'GovConnect admin scheme management', kind: 'desktop' },
      { src: 'images/projects/govconnect/mobile-home.webp', alt: 'GovConnect Flutter app home screen', kind: 'mobile' },
      { src: 'images/projects/govconnect/mobile-scheme-details.webp', alt: 'GovConnect Flutter app scheme details', kind: 'mobile' },
    ],
    accent: 'violet',
    disclaimer:
      'Independent portfolio project. Not affiliated with, endorsed by or operated by any government authority. All content is clearly labelled demo data.',
  },
  {
    slug: 'trade-engine',
    name: 'Trade Engine',
    tagline: 'Algorithmic Trading Platform',
    category: 'Backend Engineering · System Design',
    summary:
      'Trade Engine is a modular algorithmic trading platform designed to process market data, calculate technical indicators, identify trading opportunities, execute independent trading strategies, and manage trading operations.',
    problem:
      'Trading systems need to handle real-time data, many independent strategies and broker connectivity without one component bringing down the rest. Trade Engine is built as loosely coupled, event-driven modules so each part can evolve, be tested in simulation and scale on its own.',
    highlights: [
      'Event-driven architecture with Kafka decoupling data, analysis and execution',
      'Provider-agnostic market-data layer for real-time and historical data',
      'Deterministic simulation engine for developing and testing strategies safely',
      'Independent strategy execution so strategies cannot interfere with each other',
      'Containerized with Docker and deployed on AWS EC2',
    ],
    components: [
      'Market data providers',
      'Real-time and historical market data',
      'Technical indicators',
      'Chart pattern recognition',
      'Independent strategy execution',
      'Simulation engine',
      'Broker integrations',
      'Position management',
      'Database persistence',
      'Monitoring and reporting',
    ],
    technologies: ['Python', 'Kafka', 'Docker', 'PostgreSQL', 'AWS EC2', 'Kotak Neo API', 'Event-driven Architecture'],
    images: [],
    accent: 'blue',
    disclaimer:
      'An engineering project. No trading results, returns or profits are claimed or implied.',
  },
  {
    // TODO: Replace with your third project's verified details, then remove `needsDetails`.
    slug: 'project-three',
    name: 'Project Three',
    tagline: 'Details needed',
    category: 'To be confirmed',
    summary: 'Add the verified description of your third project here.',
    highlights: ['Add key features'],
    technologies: ['Add technologies'],
    images: [],
    accent: 'emerald',
    needsDetails: true,
  },
]

/** Projects visible in the current build (placeholders hidden in production). */
export const visibleProjects = projects.filter((p) => !p.needsDetails || !import.meta.env?.PROD)
