/**
 * Fiverr gigs. Paste each gig's real URL into `url`.
 * An empty `url` renders a disabled "Link coming soon" button — never a fake link.
 * To add a gig, append an object to `fiverrGigs`; the page renders it automatically.
 */

export type GigVisual = 'web' | 'bug' | 'flutter-bug' | 'flutter'

export interface FiverrPackage {
  name: string
  priceUsd: number
}

export interface FiverrGig {
  id: string
  title: string
  description: string
  technologies: string[]
  packages: FiverrPackage[]
  visual: GigVisual
  /** Real Fiverr gig URL, e.g. https://www.fiverr.com/<username>/<gig-slug> */
  url: string
  /** Service ids (from services.ts) this gig relates to. */
  serviceIds: string[]
}

export const fiverrGigs: FiverrGig[] = [
  {
    id: 'fullstack-web-app',
    title: 'Full-Stack Web Application Development',
    description:
      'Custom web applications built with React, TypeScript and Spring Boot — from business dashboards and customer portals to database-driven SaaS products.',
    technologies: ['React', 'TypeScript', 'Spring Boot', 'PostgreSQL'],
    packages: [
      { name: 'Starter Web App', priceUsd: 100 },
      { name: 'Standard', priceUsd: 250 },
      { name: 'Premium', priceUsd: 500 },
    ],
    visual: 'web',
    url: '',
    serviceIds: ['fullstack-web', 'saas'],
  },
  {
    id: 'web-bug-fixing',
    title: 'Web Application Bug Fixing',
    description:
      'Fast, careful debugging for React, TypeScript and Java/Spring Boot apps — frontend glitches, broken API integrations, database issues and performance problems.',
    technologies: ['React', 'TypeScript', 'Java', 'REST APIs'],
    packages: [
      { name: 'Quick Bug Fix', priceUsd: 25 },
      { name: 'Multiple Bug Fixes', priceUsd: 60 },
      { name: 'Advanced Debugging', priceUsd: 120 },
    ],
    visual: 'bug',
    url: '',
    serviceIds: ['web-bug-fixing'],
  },
  {
    id: 'flutter-bug-fixing',
    title: 'Flutter Android Application Bug Fixing',
    description:
      'Fixes for Flutter apps on Android — UI and layout issues, navigation bugs, API integration problems, state management errors and runtime crashes.',
    technologies: ['Flutter', 'Dart', 'Android'],
    packages: [
      { name: 'Small Bug Fix', priceUsd: 15 },
      { name: 'Multiple Bug Fixes', priceUsd: 40 },
      { name: 'Advanced Bug Fixing', priceUsd: 80 },
    ],
    visual: 'flutter-bug',
    url: '',
    serviceIds: ['flutter-bug-fixing'],
  },
  {
    id: 'flutter-android-app',
    title: 'Custom Android Application Development Using Flutter and Dart',
    description:
      'Custom Android apps built with Flutter — authentication, API integration, dashboards and polished, responsive UI ready for your users.',
    technologies: ['Flutter', 'Dart', 'REST APIs', 'Android'],
    packages: [
      { name: 'Basic', priceUsd: 100 },
      { name: 'Professional', priceUsd: 250 },
      { name: 'Advanced', priceUsd: 500 },
    ],
    visual: 'flutter',
    url: '',
    serviceIds: ['flutter-app'],
  },
]

export const startingPrice = (gig: FiverrGig) => Math.min(...gig.packages.map((p) => p.priceUsd))

export const gigForService = (serviceId: string) =>
  fiverrGigs.find((g) => g.serviceIds.includes(serviceId))

export const formatUsd = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)
