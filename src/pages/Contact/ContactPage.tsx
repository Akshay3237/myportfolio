import type { ReactNode } from 'react'
import { useSearchParams } from 'react-router'
import { ArrowUpRight, Clock, Mail, MapPin, Phone, UserRound } from 'lucide-react'
import { ButtonA, GlowCard, PageHero, Reveal } from '../../components/common/ui'
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from '../../components/common/BrandIcons'
import ContactForm from '../../components/contact/ContactForm'
import { mailtoLink, personal, whatsappLink } from '../../data/personal'
import { metaForPath } from '../../data/seo'
import { usePageMeta } from '../../hooks/usePageMeta'
import { trackEvent } from '../../utils/analytics'

interface Channel {
  channel: string
  label: string
  value: string
  href: string
  icon: ReactNode
  accent: string
}

const WA_GREETING = "Hi Akshay, I found your portfolio and I'd like to discuss a project."

const channels: Channel[] = [
  {
    channel: 'name',
    label: 'Name',
    value: personal.name,
    href: personal.social.linkedin,
    icon: <UserRound size={20} aria-hidden />,
    accent: 'text-cyan-300',
  },
  {
    channel: 'email',
    label: 'Email',
    value: personal.contact.email,
    href: mailtoLink('Project inquiry'),
    icon: <Mail size={20} aria-hidden />,
    accent: 'text-blue-300',
  },
  {
    channel: 'phone',
    label: 'Phone',
    value: personal.contact.phoneDisplay,
    href: `tel:${personal.contact.phoneE164}`,
    icon: <Phone size={20} aria-hidden />,
    accent: 'text-violet-300',
  },
  {
    channel: 'whatsapp',
    label: 'WhatsApp',
    value: personal.contact.phoneDisplay,
    href: whatsappLink(),
    icon: <WhatsAppIcon size={20} />,
    accent: 'text-[#25D366]',
  },
  {
    channel: 'linkedin',
    label: 'LinkedIn',
    value: personal.shortName,
    href: personal.social.linkedin,
    icon: <LinkedInIcon size={20} />,
    accent: 'text-sky-300',
  },
  {
    channel: 'github',
    label: 'GitHub',
    value: personal.social.github.replace(/^https?:\/\/(www\.)?/, ''),
    href: personal.social.github,
    icon: <GitHubIcon size={20} />,
    accent: 'text-slate-200',
  },
]

const ChannelCard = ({ c }: { c: Channel }) => {
  const external = /^https?:/.test(c.href)
  return (
    <li>
      <a
        href={c.href}
        onClick={() => trackEvent('contact_click', { channel: c.channel })}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="group glass flex items-center gap-4 rounded-2xl px-4 py-3.5 transition hover:border-cyan-300/40 hover:bg-white/[0.06]"
      >
        <span className={`grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-ink-900/80 ${c.accent}`}>
          {c.icon}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">{c.label}</span>
          <span className="block truncate text-sm font-medium text-slate-100 group-hover:text-white">{c.value}</span>
        </span>
        <ArrowUpRight
          size={18}
          className="shrink-0 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300"
          aria-hidden
        />
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    </li>
  )
}

export default function ContactPage() {
  const meta = metaForPath('/contact')
  usePageMeta(meta.title, meta.description)
  const [params] = useSearchParams()

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s Build Something <span className="text-gradient">Great Together.</span>
          </>
        }
        intro="Have a project in mind, need help with an existing application, or looking for a development partner? I'd love to hear from you."
      >
        <div className="flex flex-wrap items-center gap-3">
          <ButtonA
            href={whatsappLink(WA_GREETING)}
            variant="whatsapp"
            onClick={() => trackEvent('contact_click', { channel: 'whatsapp_cta' })}
          >
            <WhatsAppIcon size={18} />
            Chat on WhatsApp
          </ButtonA>
          <ButtonA
            href={mailtoLink('Project inquiry')}
            variant="secondary"
            onClick={() => trackEvent('contact_click', { channel: 'email_cta' })}
          >
            <Mail size={18} aria-hidden />
            Email Me Directly
          </ButtonA>
        </div>
      </PageHero>

      <section className="pb-24 sm:pb-32" aria-label="Contact form and details">
        <div className="container-x grid gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-10">
          <Reveal>
            <GlowCard className="p-6 sm:p-8">
              {/* Re-mount when ?service= changes so the preselected project type follows the link. */}
              <ContactForm key={params.get('service') ?? ''} />
            </GlowCard>
          </Reveal>

          <Reveal delay={0.1}>
            <aside aria-labelledby="contact-details-title" className="space-y-6 lg:sticky lg:top-28">
              <div>
                <h2 id="contact-details-title" className="h-display text-2xl">
                  Contact details
                </h2>
                <p className="mt-2 text-sm text-slate-400">Prefer a direct channel? Reach me on any of these.</p>
              </div>

              <ul className="space-y-3">
                {channels.map((c) => (
                  <ChannelCard key={c.channel} c={c} />
                ))}
              </ul>

              <div className="glass rounded-2xl p-5">
                <p className="flex items-start gap-3 text-sm text-slate-300">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-cyan-300" aria-hidden />
                  <span>
                    <span className="font-medium text-white">{personal.location}</span> — available for remote projects
                    worldwide
                  </span>
                </p>
                <p className="mt-3 flex items-start gap-3 text-sm text-slate-400">
                  <Clock size={18} className="mt-0.5 shrink-0 text-violet-300" aria-hidden />
                  <span>Flexible hours with US time-zone overlap for calls and updates.</span>
                </p>
              </div>

              <div className="rounded-2xl border border-[#25D366]/25 bg-[#25D366]/[0.06] p-5">
                <p className="font-display text-lg font-semibold text-white">Need a quick answer?</p>
                <p className="mt-1 text-sm text-slate-400">
                  Message me on WhatsApp to discuss your project or a bug that needs fixing.
                </p>
                <ButtonA
                  href={whatsappLink(WA_GREETING)}
                  variant="whatsapp"
                  className="mt-4 w-full"
                  onClick={() => trackEvent('contact_click', { channel: 'whatsapp_card' })}
                >
                  <WhatsAppIcon size={18} />
                  Message on WhatsApp
                </ButtonA>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  )
}
