import type { LucideIcon } from 'lucide-react'
import {
  ArrowRight,
  Bug,
  CircleCheck,
  ClipboardList,
  ExternalLink,
  FileCode,
  Layers,
  LayoutDashboard,
  MessageSquare,
  Milestone,
  Server,
  Smartphone,
  Sparkles,
  Wrench,
} from 'lucide-react'
import { ButtonA, ButtonLink, GlowCard, PageHero, Reveal, SectionHeading, Tag } from '../../components/common/ui'
import { WhatsAppIcon } from '../../components/common/BrandIcons'
import { services, type Service, type ServiceIcon } from '../../data/services'
import { gigForService } from '../../data/fiverr'
import { whatsappLink } from '../../data/personal'
import { metaForPath } from '../../data/seo'
import { usePageMeta } from '../../hooks/usePageMeta'
import { trackEvent } from '../../utils/analytics'

const iconMap: Record<ServiceIcon, LucideIcon> = {
  layers: Layers,
  smartphone: Smartphone,
  server: Server,
  bug: Bug,
  wrench: Wrench,
  layout: LayoutDashboard,
}

const engagementSteps: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: ClipboardList,
    title: 'Clear scope',
    body: 'We agree on goals, features and acceptance criteria up front, so you know exactly what is being built and what it costs.',
  },
  {
    icon: Milestone,
    title: 'Milestone-based delivery',
    body: 'Work is split into small, reviewable milestones. You see working software early and can adjust priorities as you go.',
  },
  {
    icon: MessageSquare,
    title: 'Async updates',
    body: 'Regular written progress updates over email or WhatsApp that fit US working hours — no need to sit through daily calls.',
  },
  {
    icon: FileCode,
    title: 'Code handover',
    body: 'You own the code. Delivery includes the source repository, setup notes and a walkthrough so your team can maintain it.',
  },
]

function ServiceSection({ service, index }: { service: Service; index: number }) {
  const Icon = iconMap[service.icon] ?? Layers
  const gig = gigForService(service.id)
  const gigUrl = gig?.url.trim() ?? ''
  const reversed = index % 2 === 1
  const headingId = `${service.id}-title`

  return (
    <section id={service.id} aria-labelledby={headingId} className="scroll-mt-28">
      <Reveal>
        <GlowCard className="p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Overview */}
            <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-cyan-400/20 via-blue-500/15 to-violet-500/20">
                  <Icon size={22} className="text-cyan-300" aria-hidden />
                </span>
                <span className="font-mono text-xs text-slate-500">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h2 id={headingId} className="h-display mt-6 text-2xl leading-tight sm:text-3xl">
                {service.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-400">{service.description}</p>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                {service.technologies.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 text-sm font-semibold text-white">Business benefits</h3>
              <ul className="mt-3 space-y-2">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <Sparkles size={16} className="mt-0.5 shrink-0 text-violet-300" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <ButtonLink to={`/contact?service=${encodeURIComponent(service.id)}`}>
                  Discuss Your Project <ArrowRight size={16} aria-hidden />
                </ButtonLink>
                <ButtonA
                  variant="whatsapp"
                  href={whatsappLink(`Hi Akshay, I'm interested in ${service.title}.`)}
                  label={`Message on WhatsApp about ${service.title} (opens in a new tab)`}
                  onClick={() => trackEvent('whatsapp_click', { location: 'services', service: service.id })}
                >
                  <WhatsAppIcon size={16} /> WhatsApp
                </ButtonA>
                {gig && gigUrl && (
                  <ButtonA
                    variant="secondary"
                    href={gigUrl}
                    label={`View ${gig.title} on Fiverr (opens in a new tab)`}
                    onClick={() => trackEvent('fiverr_click', { gig: gig.id })}
                  >
                    View on Fiverr <ExternalLink size={16} aria-hidden />
                  </ButtonA>
                )}
              </div>
              {gig && !gigUrl && (
                <p className="mt-4 text-xs text-slate-500">Also available on Fiverr — link coming soon</p>
              )}
            </div>

            {/* Deliverables */}
            <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
              <div className="h-full rounded-2xl border border-white/5 bg-ink-900/60 p-6">
                <h3 className="eyebrow">What I can build &amp; fix</h3>
                <ul className="mt-5 space-y-3">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-sm text-slate-200">
                      <CircleCheck size={18} className="mt-0.5 shrink-0 text-cyan-300" aria-hidden />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </GlowCard>
      </Reveal>
    </section>
  )
}

export default function ServicesPage() {
  const meta = metaForPath('/services')
  usePageMeta(meta.title, meta.description)

  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            From business ideas to <span className="text-gradient">production-ready applications.</span>
          </>
        }
        intro="Whether you're a startup validating a new product or an established business modernizing its tools, I build and fix web apps, Flutter mobile apps and Spring Boot backends — working remotely with clear scope, regular updates and clean, maintainable code."
      >
        <nav aria-label="Jump to a service">
          <ul className="flex flex-wrap gap-2.5">
            {services.map((s) => {
              const Icon = iconMap[s.icon] ?? Layers
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-300/40 hover:text-white"
                  >
                    <Icon size={15} className="text-cyan-300" aria-hidden />
                    {s.shortTitle}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </PageHero>

      <div className="container-x space-y-8 pb-20 sm:space-y-10 sm:pb-28">
        {services.map((s, i) => (
          <ServiceSection key={s.id} service={s} index={i} />
        ))}
      </div>

      {/* How engagements work */}
      <section aria-labelledby="engagements-title" className="section relative border-t border-white/5">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Process"
              title={<span id="engagements-title">How engagements work</span>}
              intro="Remote collaboration designed for busy founders and small teams: you stay informed without being pulled into every detail."
            />
          </Reveal>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {engagementSteps.map((step, i) => (
              <li key={step.title} className="h-full">
                <Reveal delay={i * 0.08} className="h-full">
                  <GlowCard className="h-full p-6">
                    <div className="flex items-center justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.04]">
                        <step.icon size={18} className="text-cyan-300" aria-hidden />
                      </span>
                      <span className="font-mono text-xs text-slate-500">Step {i + 1}</span>
                    </div>
                    <h3 className="h-display mt-5 text-lg">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.body}</p>
                  </GlowCard>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Closing CTA */}
      <section aria-labelledby="services-cta-title" className="pb-24 sm:pb-32">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 px-6 py-14 text-center sm:px-12 sm:py-20">
              <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[560px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/25 via-blue-600/20 to-violet-600/25 blur-3xl" aria-hidden />
              <div className="relative">
                <h2 id="services-cta-title" className="h-display mx-auto max-w-2xl text-3xl leading-tight sm:text-4xl">
                  Have a project in mind? <span className="text-gradient">Let's scope it together.</span>
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-slate-400">
                  Share what you're building or what's broken. I'll reply with questions, a suggested approach and a clear estimate.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <ButtonLink to="/contact">
                    Start a Conversation <ArrowRight size={16} aria-hidden />
                  </ButtonLink>
                  <ButtonA
                    variant="whatsapp"
                    href={whatsappLink("Hi Akshay, I'd like to discuss a project.")}
                    label="Chat on WhatsApp (opens in a new tab)"
                    onClick={() => trackEvent('whatsapp_click', { location: 'services_cta' })}
                  >
                    <WhatsAppIcon size={16} /> Chat on WhatsApp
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
