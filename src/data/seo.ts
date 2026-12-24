/**
 * Per-route SEO metadata. Used at runtime (document title/meta) and at build time
 * (static HTML per route, sitemap.xml) by the plugin in vite.config.ts.
 */

export interface RouteMeta {
  path: string
  title: string
  description: string
}

const brand = 'Akshay Gohel'

export const routeMeta: RouteMeta[] = [
  {
    path: '/',
    title: `${brand} — Freelance Full-Stack Developer | React, Spring Boot & Flutter`,
    description:
      'Freelance Full-Stack Software Engineer building scalable web applications, Flutter mobile apps and Spring Boot backends for startups and businesses. Remote-friendly, US time-zone overlap.',
  },
  {
    path: '/services',
    title: `Services — Custom Web, SaaS, Flutter & Backend Development | ${brand}`,
    description:
      'Custom web application development, SaaS development, Flutter app development, Spring Boot backend development, and web and Flutter app bug fixing.',
  },
  {
    path: '/projects',
    title: `Projects & Case Studies | ${brand}`,
    description:
      'Case studies: ServicePilot field service SaaS, GovConnect full-stack platform and Trade Engine event-driven trading platform — built with React, Spring Boot, Flutter and Python.',
  },
  {
    path: '/experience',
    title: `Experience — Software Engineer at Pirimid Fintech | ${brand}`,
    description:
      'Professional experience building fintech applications with Flutter, React, TypeScript, Java and Spring Boot. B.Tech Computer Engineering, Dharmsinh Desai University.',
  },
  {
    path: '/fiverr',
    title: `Hire Me on Fiverr — Web, Flutter & Bug Fixing Gigs | ${brand}`,
    description:
      'Fiverr gigs for full-stack web application development, web app bug fixing, Flutter Android bug fixing and custom Flutter app development. Packages from $15.',
  },
  {
    path: '/contact',
    title: `Contact — Let's Build Something Great Together | ${brand}`,
    description:
      'Have a project in mind or need help with an existing application? Contact Akshay Gohel by email or WhatsApp for web, mobile and backend development.',
  },
]

export const projectMeta = (name: string, tagline: string, summary: string): Omit<RouteMeta, 'path'> => ({
  title: `${name} — ${tagline} | ${brand}`,
  description: summary.length > 158 ? `${summary.slice(0, 155).trimEnd()}…` : summary,
})

export const metaForPath = (path: string) => routeMeta.find((r) => r.path === path) ?? routeMeta[0]
