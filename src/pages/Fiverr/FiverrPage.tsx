import { ArrowRight, ExternalLink, Handshake, Package, ShieldCheck } from 'lucide-react'
import { ButtonA, ButtonLink, GlowCard, PageHero, Reveal } from '../../components/common/ui'
import { WhatsAppIcon } from '../../components/common/BrandIcons'
import { GigCard } from '../../components/fiverr/GigCard'
import { fiverrGigs } from '../../data/fiverr'
import { personal, whatsappLink } from '../../data/personal'
import { metaForPath } from '../../data/seo'
import { usePageMeta } from '../../hooks/usePageMeta'
import { trackEvent } from '../../utils/analytics'

const whyFiverr = [
  {
    icon: ShieldCheck,
    title: 'Secure payments',
    body: "Payments are handled through Fiverr's platform, and funds are released according to Fiverr's order process.",
  },
  {
    icon: Package,
    title: 'Clear packages',
    body: 'Each gig lists defined packages and prices up front, so it is easy to pick the scope that fits your needs.',
  },
  {
    icon: Handshake,
    title: 'Order protection',
    body: "Orders, messages and deliveries stay in one place and are covered by Fiverr's buyer policies and support.",
  },
]

export default function FiverrPage() {
  const meta = metaForPath('/fiverr')
  usePageMeta(meta.title, meta.description)

  const fiverrProfile: string = personal.social.fiverrProfile

  return (
    <>
      <PageHero
        eyebrow="Fiverr"
        title={
          <>
            Hire Me on <span className="text-gradient">Fiverr</span>
          </>
        }
        intro="Prefer to work through a marketplace? My web development, Flutter app and bug-fixing services are available as Fiverr gigs with clear packages and USD pricing."
      >
        {fiverrProfile && (
          <ButtonA
            variant="secondary"
            href={fiverrProfile}
            label="View full Fiverr profile (opens in a new tab)"
            onClick={() => trackEvent('fiverr_click', { gig: 'profile' })}
          >
            View Full Fiverr Profile <ExternalLink size={16} aria-hidden />
          </ButtonA>
        )}
      </PageHero>

      {/* Gigs */}
      <section aria-labelledby="gigs-title" className="pb-20 sm:pb-28">
        <div className="container-x">
          <h2 id="gigs-title" className="sr-only">
            Fiverr gigs
          </h2>
          <ul className="grid gap-6 md:grid-cols-2 lg:gap-8">
            {fiverrGigs.map((gig, i) => (
              <li key={gig.id} className="h-full">
                <Reveal delay={(i % 2) * 0.08} className="h-full">
                  <GigCard gig={gig} />
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-sm text-slate-500">
            Need something outside these packages? Custom projects can also be arranged directly —{' '}
            <a href="#fiverr-cta" className="text-cyan-300 underline-offset-4 hover:underline">
              get in touch
            </a>
            .
          </p>
        </div>
      </section>

      {/* Why Fiverr */}
      <section aria-labelledby="why-fiverr-title" className="border-t border-white/5 py-20 sm:py-24">
        <div className="container-x">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow mb-4">Why Fiverr</p>
              <h2 id="why-fiverr-title" className="h-display text-3xl leading-tight sm:text-4xl">
                A familiar, protected way to work together
              </h2>
              <p className="mt-4 text-slate-400">
                Some clients prefer to hire through a marketplace they already use. Ordering on Fiverr gives you the
                platform's payment handling and order management; working directly gives you more flexibility on scope.
                Both options are available.
              </p>
            </div>
          </Reveal>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {whyFiverr.map((item, i) => (
              <li key={item.title} className="h-full">
                <Reveal delay={i * 0.08} className="h-full">
                  <GlowCard className="h-full p-6">
                    <span className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.04]">
                      <item.icon size={18} className="text-cyan-300" aria-hidden />
                    </span>
                    <h3 className="h-display mt-5 text-lg">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.body}</p>
                  </GlowCard>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-slate-500">
            Fiverr's payment and order protection terms are set by Fiverr and may change; please review their current
            policies before ordering.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section id="fiverr-cta" aria-labelledby="fiverr-cta-title" className="scroll-mt-28 pb-24 sm:pb-32">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 px-6 py-14 text-center sm:px-12 sm:py-20">
              <div
                className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[560px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/25 via-blue-600/20 to-violet-600/25 blur-3xl"
                aria-hidden
              />
              <div className="relative">
                <h2 id="fiverr-cta-title" className="h-display mx-auto max-w-2xl text-3xl leading-tight sm:text-4xl">
                  Looking for a reliable developer?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-slate-400">
                  Explore my Fiverr services and let's get started. For custom projects or ongoing work, you can also
                  contact me directly.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <ButtonLink to="/contact">
                    Contact Directly <ArrowRight size={16} aria-hidden />
                  </ButtonLink>
                  <ButtonA
                    variant="whatsapp"
                    href={whatsappLink("Hi Akshay, I found your Fiverr services and I'd like to discuss a project.")}
                    label="Chat on WhatsApp (opens in a new tab)"
                    onClick={() => trackEvent('whatsapp_click', { location: 'fiverr_cta' })}
                  >
                    <WhatsAppIcon size={16} /> WhatsApp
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
