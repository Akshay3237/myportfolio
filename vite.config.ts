import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { routeMeta, projectMeta } from './src/data/seo.ts'
import { projects } from './src/data/projects.ts'
import { personal } from './src/data/personal.ts'

/**
 * BASE_PATH:
 *  - "/"            for a user site repo (akshay3237.github.io) or a custom domain
 *  - "/<repo>/"     for a project repo (https://akshay3237.github.io/<repo>/)
 * The GitHub Actions workflow sets this automatically from the repository name.
 */
const normalizeBase = (b: string) => `/${b.replace(/^\/+|\/+$/g, '')}/`.replace('//', '/')
const base = normalizeBase(process.env.BASE_PATH ?? '/')
const siteUrl = (process.env.SITE_URL ?? personal.siteUrl).replace(/\/+$/, '')
const absolute = (path: string) => `${siteUrl}${base}${path.replace(/^\//, '')}`
/** Page URL as GitHub Pages serves it (directory index => trailing slash). */
const pageUrl = (path: string) => (path === '/' ? absolute('/') : `${absolute(path).replace(/\/+$/, '')}/`)

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const home = routeMeta[0]

const jsonLd = () =>
  JSON.stringify([
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: personal.name,
      jobTitle: 'Full-Stack Software Engineer',
      url: absolute('/'),
      email: `mailto:${personal.contact.email}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Nadiad', addressRegion: 'Gujarat', addressCountry: 'IN' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: personal.education.school },
      worksFor: { '@type': 'Organization', name: 'Pirimid Fintech', url: 'https://pirimidtech.com/' },
      sameAs: [personal.social.github, personal.social.linkedin, personal.social.fiverrProfile].filter(Boolean),
      knowsAbout: ['React', 'TypeScript', 'Java', 'Spring Boot', 'Flutter', 'PostgreSQL', 'REST APIs', 'SaaS'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: `${personal.shortName} — Software Development`,
      url: absolute('/'),
      image: absolute('/og-image.png'),
      description: home.description,
      areaServed: ['United States', 'Worldwide'],
      address: { '@type': 'PostalAddress', addressLocality: 'Nadiad', addressRegion: 'Gujarat', addressCountry: 'IN' },
      serviceType: [
        'Custom Web Application Development',
        'SaaS Application Development',
        'Flutter App Development',
        'Spring Boot Backend Development',
        'Web Application Bug Fixing',
        'Flutter App Bug Fixing',
      ],
    },
  ]).replace(/</g, '\\u003c')

/** Fills SEO placeholders in index.html, then writes per-route HTML, 404.html and sitemap.xml. */
function staticSeo(): Plugin {
  let outDir = 'dist'
  return {
    name: 'static-seo',
    configResolved(c) {
      outDir = resolve(c.root, c.build.outDir)
    },
    transformIndexHtml(html) {
      return html
        .replaceAll('__META_TITLE__', esc(home.title))
        .replaceAll('__META_DESC__', esc(home.description))
        .replaceAll('__CANONICAL__', absolute('/'))
        .replaceAll('__OG_IMAGE__', absolute('/og-image.png'))
        .replace('__JSON_LD__', jsonLd())
    },
    closeBundle() {
      const indexHtml = readFileSync(resolve(outDir, 'index.html'), 'utf8')
      const pageFor = (path: string, title: string, description: string) =>
        indexHtml
          .replaceAll(esc(home.title), esc(title))
          .replaceAll(esc(home.description), esc(description))
          .replace(/(<link rel="canonical" href=")[^"]*/, `$1${pageUrl(path)}`)
          .replace(/(<meta property="og:url" content=")[^"]*/, `$1${pageUrl(path)}`)

      const routes = [
        ...routeMeta.filter((r) => r.path !== '/'),
        ...projects
          .filter((p) => !p.needsDetails)
          .map((p) => ({ path: `/projects/${p.slug}`, ...projectMeta(p.name, p.tagline, p.summary) })),
      ]
      for (const r of routes) {
        const dir = resolve(outDir, r.path.replace(/^\//, ''))
        mkdirSync(dir, { recursive: true })
        writeFileSync(resolve(dir, 'index.html'), pageFor(r.path, r.title, r.description))
      }
      // Unknown URLs: GitHub Pages serves 404.html; the SPA renders its Not Found page.
      writeFileSync(
        resolve(outDir, '404.html'),
        indexHtml.replace('<meta name="robots" content="index, follow" />', '<meta name="robots" content="noindex" />'),
      )
      const today = new Date().toISOString().slice(0, 10)
      const urls = ['/', ...routes.map((r) => r.path)]
        .map((p) => `  <url><loc>${pageUrl(p)}</loc><lastmod>${today}</lastmod></url>`)
        .join('\n')
      writeFileSync(
        resolve(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
      writeFileSync(resolve(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${absolute('/sitemap.xml')}\n`)
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), staticSeo()],
  build: {
    target: 'es2022',
    // three.js is lazy-loaded with the hero scene, so it is split into its own chunk.
    chunkSizeWarningLimit: 900,
  },
})
