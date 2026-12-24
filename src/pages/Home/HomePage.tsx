import { Link } from 'react-router'
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Briefcase,
  Bug,
  ChartLine,
  CodeXml,
  Compass,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Lightbulb,
  MessagesSquare,
  MonitorSmartphone,
  Network,
  Rocket,
  Server,
  Smartphone,
  Sparkles,
  University,
  Workflow,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import Hero from '../../components/hero/Hero'
import { ButtonA, ButtonLink, GlowCard, Reveal, SectionHeading, Tag } from '../../components/common/ui'
import { WhatsAppIcon } from '../../components/common/BrandIcons'
import { personal, whatsappLink } from '../../data/personal'
import { services, type ServiceIcon } from '../../data/services'
import { visibleProjects, type Project } from '../../data/projects'
import { metaForPath } from '../../data/seo'
import { usePageMeta } from '../../hooks/usePageMeta'
import { asset } from '../../utils/asset'
import { trackEvent } from '../../utils/analytics'

const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  layers: Layers,
  smartphone: Smartphone,
  server: Server,
  bug: Bug,
  wrench: Wrench,
  layout: LayoutDashboard,
}

const credentials: { icon: LucideIcon; label: string; detail: string }[] = [
  { icon: Briefcase, label: `${personal.experienceYears} year`, detail: 'Professional experience' },
  { icon: GraduationCap, label: 'B.Tech', detail: 'Computer Engineering' },
  { icon: University, label: 'CPI 8.94/10', detail: personal.education.school },
  { icon: ChartLine, label: 'Fintech', detail: 'Development at Pirimid Fintech' },
  { icon: MonitorSmartphone, label: 'Full-stack', detail: 'Web, mobile & backend' },
]

const reasons: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Layers,
    title: 'Full-stack development',
    body: 'One engineer across the frontend, backend, database and mobile app — fewer handoffs and clearer ownership.',
  },
  {
    icon: Sparkles,
    title: 'Modern technologies',
    body: 'React, TypeScript, Java, Spring Boot, Flutter and PostgreSQL — proven tools with strong ecosystems.',
  },
  {
    icon: Network,
    title: 'Scalable architecture',
    body: 'Clear module boundaries, well-designed APIs and data models that can grow with your business.',
  },
  {
    icon: CodeXml,
    title: 'Clean and maintainable code',
    body: 'Readable, structured and documented code that your team — or the next developer — can build on.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Responsive design',
    body: 'Interfaces that look and work great on desktop, tablet and mobile.',
  },
  {
    icon: MessagesSquare,
    title: 'Communication and collaboration',
    body: 'Regular updates and clear written communication for remote collaboration, with flexible hours for overlap with US time zones.',
  },
  {
    icon: Rocket,
    title: 'End-to-end implementation',
    body: 'From requirements and design through development, testing and deployment — and support after launch.',
  },
]

const steps: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Compass, title: 'Discover', body: 'We talk through your goals, users and constraints to define what success looks like.' },
  { icon: Lightbulb, title: 'Plan', body: 'I propose the scope, architecture, milestones and a realistic timeline.' },
  { icon: Workflow, title: 'Build', body: 'Iterative development with regular demos, so you can give feedback early.' },
  { icon: Rocket, title: 'Launch & Support', body: 'Deployment, handover documentation and help with fixes and improvements.' },
]

const accentRing: Record<Project['accent'], string> = {
  cyan: 'from-cyan-400/40 via-blue-500/20 to-transparent',
  violet: 'from-violet-400/40 via-blue-500/20 to-transparent',
  blue: 'from-blue-400/40 via-cyan-500/20 to-transparent',
  emerald: 'from-emerald-400/40 via-cyan-500/20 to-transparent',
}

/** Generated visual for projects without screenshots: an event-driven architecture sketch. */
function ArchitectureVisual({ project }: { project: Project }) {
  const nodes = (project.components ?? []).slice(0, 4)
  const labels = nodes.length >= 4 ? nodes : ['Market data', 'Indicators', 'Strategies', 'Execution']
  const short = (s: string) => (s.length > 18 ? `${s.slice(0, 17)}…` : s)
  return (
    <svg viewBox="0 0 400 250" className="h-full w-full" role="img" aria-label={`${project.name} architecture overview`}>
      <defs>
        <linearGradient id="arch-bus" x1="0" x2="1">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="0.5" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
        <radialGradient id="arch-glow" cx="0.5" cy="0.5" r="0.6">
          <stop offset="0" stopColor="#3b82f6" stopOpacity="0.35" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="250" fill="#0a0c12" />
      <rect width="400" height="250" fill="url(#arch-glow)" />
      {/* event bus */}
      <rect x="40" y="117" width="320" height="16" rx="8" fill="url(#arch-bus)" opacity="0.25" />
      <rect x="40" y="123" width="320" height="4" rx="2" fill="url(#arch-bus)" />
      <text x="200" y="152" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        KAFKA EVENT BUS
      </text>
      {labels.map((label, i) => {
        const x = 30 + i * 90
        const top = i % 2 === 0
        const y = top ? 40 : 175
        const color = ['#22d3ee', '#3b82f6', '#8b5cf6', '#22d3ee'][i]
        return (
          <g key={label}>
            <line x1={x + 35} y1={top ? y + 34 : y} x2={x + 35} y2={top ? 117 : 133} stroke={color} strokeOpacity="0.6" strokeDasharray="3 3" />
            <circle cx={x + 35} cy={top ? 117 : 133} r="3" fill={color} />
            <rect x={x} y={y} width="70" height="34" rx="8" fill="#131722" stroke={color} strokeOpacity="0.55" />
            <text x={x + 35} y={y + 21} textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontFamily="Inter, sans-serif">
              {short(label)}
            </text>
          </g>
        )
      })}
      <text x="20" y="232" fill="#475569" fontSize="8" fontFamily="JetBrains Mono, monospace">
        $ docker compose up · event-driven · simulated
      </text>
    </svg>
  )
}

/** Neutral visual for placeholder entries. */
function PlaceholderVisual() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-ink-900">
      <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
      <Boxes className="relative h-12 w-12 text-slate-600" aria-hidden="true" />
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const image = project.images.find((i) => i.kind === 'desktop')
  return (
    <GlowCard as="article" className="group flex h-full flex-col overflow-hidden">
      <Link to={`/projects/${project.slug}`} className="flex h-full flex-col focus-visible:outline-offset-[-2px]">
        <div className="relative aspect-[16/10] overflow-hidden border-b border-white/5 bg-ink-900">
          <div className={`pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr ${accentRing[project.accent]} opacity-0 mix-blend-screen transition-opacity duration-500 group-hover:opacity-40`} aria-hidden="true" />
          {image ? (
            <img
              src={asset(image.src)}
              alt={image.alt}
              width={1400}
              height={875}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
          ) : project.needsDetails ? (
            <PlaceholderVisual />
          ) : (
            <ArchitectureVisual project={project} />
          )}
          {project.needsDetails && (
            <span className="absolute top-3 left-3 z-20 rounded-full border border-amber-400/40 bg-amber-400/15 px-2.5 py-1 font-mono text-[11px] text-amber-300">
              Details needed
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="font-mono text-[11px] tracking-wider text-cyan-300/80 uppercase">{project.category}</p>
          <h3 className="mt-2 flex items-start justify-between gap-3 font-display text-xl font-semibold text-white">
            <span>
              {project.name}
              <span className="block text-sm font-normal text-slate-400">{project.tagline}</span>
            </span>
            <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" aria-hidden="true" />
          </h3>
          <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-slate-400">{project.summary}</p>
          <div className="mt-auto flex flex-wrap gap-2 pt-5">
            {project.technologies.slice(0, 5).map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>
      </Link>
    </GlowCard>
  )
}

export default function HomePage() {
  const meta = metaForPath('/')
  usePageMeta(meta.title, meta.description)

  return (
    <>
      <Hero />

      {/* Credentials */}
      <section aria-labelledby="credentials-title" className="relative border-y border-white/5 bg-ink-900/40">
        <h2 id="credentials-title" className="sr-only">
          Background and credentials
        </h2>
        <div className="container-x py-10">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {credentials.map(({ icon: Icon, label, detail }, i) => (
              <li key={label} className={i === credentials.length - 1 ? 'col-span-2 sm:col-span-1' : ''}>
                <Reveal delay={i * 0.05} className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-cyan-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-base font-semibold text-white">{label}</span>
                    <span className="block text-sm text-slate-400">{detail}</span>
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="services-title" className="section relative">
        <div className="container-x">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="eyebrow mb-4">Services</p>
              <h2 id="services-title" className="h-display text-3xl leading-[1.08] sm:text-4xl lg:text-[2.75rem]">
                Modern web, mobile, and backend solutions for <span className="text-gradient">growing businesses.</span>
              </h2>
            </div>
            <ButtonLink to="/services" variant="secondary" className="self-start lg:self-auto">
              All services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </Reveal>

          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = serviceIcons[s.icon]
              return (
                <li key={s.id}>
                  <Reveal delay={(i % 3) * 0.08} className="h-full">
                    <GlowCard className="group h-full">
                      <Link to={`/services#${s.id}`} className="flex h-full flex-col p-7">
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 via-blue-500/15 to-violet-500/20 text-cyan-200 ring-1 ring-white/10">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <h3 className="mt-6 flex items-center justify-between font-display text-lg font-semibold text-white">
                          {s.shortTitle}
                          <ArrowUpRight className="h-4 w-4 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" aria-hidden="true" />
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-400">{s.summary}</p>
                        <div className="mt-auto flex flex-wrap gap-2 pt-6">
                          {s.technologies.slice(0, 3).map((t) => (
                            <Tag key={t}>{t}</Tag>
                          ))}
                        </div>
                      </Link>
                    </GlowCard>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Featured projects */}
      <section aria-labelledby="projects-title" className="section relative overflow-hidden">
        <div className="pointer-events-none absolute top-1/3 -right-40 h-[420px] w-[520px] rounded-full bg-violet-600/10 blur-3xl" aria-hidden="true" />
        <div className="container-x relative">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="eyebrow mb-4">Featured work</p>
              <h2 id="projects-title" className="h-display text-3xl leading-[1.08] sm:text-4xl lg:text-[2.75rem]">
                Products built end to end — <span className="text-gradient">from database to device.</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
                Independent projects that show how I approach architecture, security and user experience.
              </p>
            </div>
            <ButtonLink to="/projects" variant="secondary" className="self-start lg:self-auto">
              View all projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </Reveal>

          <ul className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleProjects.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <ProjectCard project={p} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why work with me + process */}
      <section aria-labelledby="why-title" className="section relative">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="container-x relative">
          <Reveal>
            <SectionHeading
              eyebrow="Why work with me"
              title={
                <span id="why-title">
                  Why Work <span className="text-gradient">With Me?</span>
                </span>
              }
              intro="A dependable engineering partner focused on building the right thing, building it well, and keeping you informed along the way."
            />
          </Reveal>

          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className={i === reasons.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}>
                <Reveal delay={(i % 3) * 0.06} className="h-full">
                  <GlowCard className="h-full p-6">
                    <Icon className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-base font-semibold text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{body}</p>
                  </GlowCard>
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="mt-24">
            <Reveal>
              <h3 className="h-display text-2xl sm:text-3xl">How we work together</h3>
              <p className="mt-3 max-w-2xl text-slate-400">A simple, transparent process from first conversation to launch.</p>
            </Reveal>
            <div className="relative mt-10">
              <div className="pointer-events-none absolute top-7 right-10 left-10 hidden h-px bg-gradient-to-r from-cyan-400/50 via-blue-500/40 to-violet-500/50 lg:block" aria-hidden="true" />
              <ol className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                {steps.map(({ icon: Icon, title, body }, i) => (
                  <li key={title} className="relative">
                    <Reveal delay={i * 0.08}>
                      <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-ink-850 text-cyan-200 shadow-[0_0_30px_-8px_rgba(34,211,238,0.5)]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <p className="mt-5 font-mono text-xs text-slate-500">Step {String(i + 1).padStart(2, '0')}</p>
                      <h4 className="mt-1 font-display text-lg font-semibold text-white">{title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">{body}</p>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section aria-labelledby="cta-title" className="section pt-4">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-900 px-6 py-16 text-center sm:px-12 sm:py-20">
              <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[46rem] max-w-none -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/25 via-blue-600/20 to-violet-600/25 blur-3xl" aria-hidden="true" />
              <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
              <div className="relative mx-auto max-w-2xl">
                <p className="eyebrow mb-4">Let&apos;s build</p>
                <h2 id="cta-title" className="h-display text-3xl leading-tight sm:text-5xl">
                  Have an idea? <span className="text-gradient">Let&apos;s turn it into a real product.</span>
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-slate-400 sm:text-lg">
                  Tell me what you&apos;re building or what needs fixing. I&apos;ll reply with clear next steps.
                </p>
                <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
                  <ButtonLink to="/contact" variant="primary">
                    Contact Me <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                  <ButtonLink to="/fiverr" variant="secondary">
                    Explore Fiverr Gigs
                  </ButtonLink>
                  <ButtonA
                    href={whatsappLink('Hi Akshay, I found your portfolio and would like to discuss a project.')}
                    variant="whatsapp"
                    label="Chat on WhatsApp (opens in a new tab)"
                    onClick={() => trackEvent('contact_click', { channel: 'whatsapp' })}
                  >
                    <WhatsAppIcon size={18} /> WhatsApp
                  </ButtonA>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
