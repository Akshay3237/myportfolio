# Akshay Gohel — Portfolio

Personal portfolio and freelance site for **Akshay R. Gohel**, Full-Stack Software Engineer (web, mobile, backend).
It is a **static, frontend-only** site deployed to **GitHub Pages**: no backend, no server APIs, no database and no third-party form service.

Live: <https://akshay3237.github.io>

## Tech stack

| Area | Choice |
| --- | --- |
| UI | React 19 + TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS v4 (theme tokens in `src/index.css`) |
| Routing | React Router 8 (`BrowserRouter`) |
| Motion / 3D | framer-motion, three.js via @react-three/fiber (lazy-loaded) |
| Icons | lucide-react + local brand icons (`src/components/common/BrandIcons.tsx`) |
| Hosting / CI | GitHub Pages + GitHub Actions |

## Project structure

```
.github/workflows/deploy.yml   Build + deploy to GitHub Pages
public/                        Static files copied as-is (favicon.svg, og-image.png, images/projects/...)
src/
  App.tsx                      Routes (pages other than Home are code-split)
  main.tsx                     BrowserRouter with basename = Vite base path
  index.css                    Tailwind theme + shared classes (container-x, glass, input, ...)
  components/                  common/ (ui.tsx, BrandIcons), layout/ (Navbar, Footer, ConsentBanner),
                               hero/, 3d/, projects/, fiverr/, contact/
  pages/                       Home, Services, Projects (+ detail), Experience, Fiverr, Contact, NotFound
  data/                        ALL editable content (see below)
  hooks/                       usePageMeta (title/meta/canonical), useGraphicsCapability (3D tier)
  utils/                       analytics.ts (consent-based GA4), asset.ts (base-path-aware URLs)
vite.config.ts                 Base path + build-time SEO plugin (per-route HTML, 404.html, sitemap, robots)
```

## Editing content

All content lives in `src/data/`. Pages render from these files, so you rarely need to touch components.

- **`personal.ts`** — name, title, contact details (email, phone, WhatsApp number), social links, education, `siteUrl`.
  - **Availability badge:** `availability.show` (true/false), `availability.status` (`open` | `limited` | `closed`) and `availability.label`.
- **`services.ts`** — services offered. Each `id` is also used by the contact form (`/contact?service=<id>` preselects the project type).
- **`projects.ts`** — case studies. Images go in `public/images/projects/<slug>/` and are referenced relative to `public/`.
  - **Third project placeholder:** the entry with `needsDetails: true` (slug `project-three`) is shown in `npm run dev` with a warning badge and is **hidden from production builds** (and excluded from the sitemap). Replace it with real, verified details, then remove `needsDetails`.
  - Only add `repoUrl` / `liveUrl` for links that are public and real.
- **`experience.ts`** — professional experience. Keep employer work high-level (no confidential details).
- **`fiverr.ts`** — Fiverr gigs and packages.
  - Paste each gig's real URL into its `url` field, e.g. `https://www.fiverr.com/<username>/<gig-slug>`. An empty `url` renders a disabled "Link coming soon" button (never a fake link).
  - Set your public profile URL in `personal.ts` → `social.fiverrProfile`; it is also added to the JSON-LD `sameAs` list.
- **`seo.ts`** — per-route titles and descriptions (used at runtime and at build time).

The Open Graph image (`public/og-image.png`, 1200×630) is a static PNG. If your name, title or availability changes, regenerate or replace it.

## Development

Requires Node 22+.

```bash
npm install        # install dependencies
npm run dev        # dev server with HMR
npm run build      # type-check (tsc -b) + production build into dist/
npm run preview    # serve dist/ locally
npm run typecheck  # type-check only
npm run lint       # oxlint
```

## Routing on GitHub Pages

GitHub Pages has no server-side rewrites, so the site combines `BrowserRouter` (clean URLs) with build-time files:

1. The `static-seo` plugin in `vite.config.ts` writes a real `index.html` for every route (`/services/index.html`, `/projects/servicepilot/index.html`, ...), each with the correct title, description, canonical URL and OG tags. Refreshing or deep-linking a known route returns **200** with proper metadata.
2. It also writes **`404.html`** (marked `noindex`). For unknown URLs GitHub Pages serves it with a 404 status; the SPA boots and renders the Not Found page.
3. `sitemap.xml` and `robots.txt` are generated in the same step.

## Base path

The base path is read from the `BASE_PATH` environment variable at build time:

| Repository | URL | `BASE_PATH` |
| --- | --- | --- |
| `Akshay3237.github.io` (user site) | `https://akshay3237.github.io/` | `/` |
| Any other repo, e.g. `myportfolio` (project site) | `https://akshay3237.github.io/myportfolio/` | `/myportfolio/` |

The workflow sets it automatically from the repository name (override with the repository variable `BASE_PATH`, e.g. for a custom domain use `/`).
To test a project-site build locally (PowerShell):

```powershell
$env:BASE_PATH='/myportfolio/'; npm run build; npm run preview
```

`BASE_PATH` and `SITE_URL` are read from the shell environment by `vite.config.ts`, not from `.env` files. See `.env.example`.

## GitHub setup and deployment

1. Create the repository (user site: `Akshay3237.github.io`, or any project repo name) and push this project to the `main` branch.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. Optional — **Settings → Secrets and variables → Actions → Variables**:
   - `VITE_GA_ID` — GA4 measurement ID (enables the opt-in analytics banner).
   - `SITE_URL` — public origin, defaults to `https://<owner>.github.io`. Set it for a custom domain.
   - `BASE_PATH` — overrides the auto-detected base path.
4. Push to `main` (or run the workflow manually from the Actions tab).

> **Warning:** deploying to the existing `Akshay3237.github.io` repository **replaces whatever site is published there now**. Back up the current content (or deploy to a project repo first and review it) before switching.

### Workflow (`.github/workflows/deploy.yml`)

Runs on push to `main` and on manual dispatch. The **build** job checks out the code, installs Node 22 with npm cache, runs `npm ci`, computes `BASE_PATH` / `SITE_URL`, runs `npm run build` (with `VITE_GA_ID` if set), adds `dist/.nojekyll`, and uploads `dist` as the Pages artifact. The **deploy** job publishes it with `actions/deploy-pages` to the `github-pages` environment. Permissions are limited to `contents: read`, `pages: write`, `id-token: write`.

## Contact form

There is no backend, so the form never sends or stores anything itself:

- **Email:** on submit, the inputs are validated, trimmed and sanitised (CR/LF stripped from single-line fields), then a prefilled `mailto:` draft opens in the visitor's email app. They review and press Send themselves. Very long descriptions are shortened in the link (mail clients limit URL length), and the visitor is prompted to paste the full text.
- **WhatsApp:** a secondary button opens `wa.me` with a shorter prefilled summary.
- **Fallback:** if no mail app is configured, the status panel offers "copy full message" and "copy email address" buttons.
- `/contact?service=<service-id>` preselects the project type.

**Optional later change:** to receive submissions without the visitor's mail app, you could post the form to a hosted form service (e.g. Formspree, Web3Forms, Getform). That adds a **third-party dependency** that receives and stores visitor data, so review its privacy policy, update the on-page notice ("no data is stored on this website") and the consent wording, and add spam protection.

## Analytics

Google Analytics 4 is **opt-in** and off by default:

- It only activates if `VITE_GA_ID` is set at build time (repo variable in CI, or `.env.local` locally).
- No GA script or cookies load until the visitor accepts the consent banner; the choice is stored in `localStorage`.
- IP anonymisation is on. Conversion events (`contact_click`, `contact_form`, `whatsapp_click`, `fiverr_click`) carry only the channel, gig id or project type, never personal data.

## SEO

- Per-route `<title>`, description, canonical URL, Open Graph and Twitter tags (static HTML at build time + `usePageMeta` at runtime).
- JSON-LD (`Person` and `ProfessionalService`) injected into `index.html`.
- `sitemap.xml` and `robots.txt` generated at build; `404.html` and the Not Found page are `noindex`.
- OG image: `public/og-image.png` (1200×630).
- After the first deploy, add the site to **Google Search Console** and submit `https://<your-site>/sitemap.xml`.

## Performance and accessibility

- Non-home pages are code-split; the three.js hero scene is lazy-loaded in its own chunk.
- `useGraphicsCapability` skips or simplifies 3D on devices without WebGL, low memory/CPU, Save-Data or small screens, with a static fallback.
- `prefers-reduced-motion` disables scroll animations and the 3D motion.
- Images are WebP; fonts use `display=swap`.
- Forms use labelled fields, `aria-invalid` / `aria-describedby` errors, an error summary and focus management.
