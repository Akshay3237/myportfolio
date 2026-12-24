import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowRight, Briefcase, ChevronDown, MapPin } from 'lucide-react'
import { personal } from '../../data/personal'
import { useGraphicsCapability } from '../../hooks/useGraphicsCapability'
import { ButtonLink } from '../common/ui'

const HeroScene = lazy(() => import('../3d/HeroScene'))

/** Catches WebGL / chunk-load failures and shows the CSS fallback instead. */
class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    if (import.meta.env.DEV) console.warn('[Hero] 3D scene unavailable, using CSS fallback.', error)
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

/** CSS-only hero visual: used when WebGL is unavailable, while the scene loads, or on failure. */
function CssFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute top-1/2 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 sm:h-[34rem] sm:w-[34rem]">
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/25 via-blue-600/20 to-violet-600/25 blur-3xl" />
        <div className="animate-spin-slow absolute inset-6 rounded-full border border-cyan-300/20 [border-top-color:rgb(34_211_238/0.6)]" />
        <div
          className="animate-spin-slow absolute inset-16 rounded-full border border-violet-300/15 [border-bottom-color:rgb(139_92_246/0.55)]"
          style={{ animationDirection: 'reverse', animationDuration: '60s' }}
        />
        <div className="animate-float-slow absolute inset-[38%] rounded-[28%] rotate-45 bg-gradient-to-br from-cyan-300/70 via-blue-500/50 to-violet-500/60 shadow-[0_0_80px_10px_rgba(34,211,238,0.35)]" />
      </div>
      <div className="absolute top-[12%] right-[8%] h-40 w-40 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="absolute bottom-[10%] left-[10%] h-48 w-48 rounded-full bg-cyan-500/15 blur-3xl" />
    </div>
  )
}

/** Mounts children only after the browser is idle (or a short timeout), keeping first paint fast. */
function useIdleMount(enabled: boolean) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (!enabled) return
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setReady(true), { timeout: 1500 })
      return () => w.cancelIdleCallback?.(id)
    }
    const id = window.setTimeout(() => setReady(true), 250)
    return () => window.clearTimeout(id)
  }, [enabled])
  return ready
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

const statusDot = {
  open: 'bg-emerald-400',
  limited: 'bg-amber-400',
  closed: 'bg-slate-400',
} as const

/** Splits the headline so the last three words get the gradient treatment. */
const splitHeadline = (text: string) => {
  const words = text.trim().split(/\s+/)
  const cut = Math.max(0, words.length - 3)
  return { lead: words.slice(0, cut).join(' '), accent: words.slice(cut).join(' ') }
}

export default function Hero() {
  const tier = useGraphicsCapability()
  const reduce = useReducedMotion() ?? false
  const can3D = tier === 'low' || tier === 'high'
  const ready = useIdleMount(can3D)
  const { lead, accent } = splitHeadline(personal.heroHeadline)
  const { availability } = personal

  const scrollDown = () => {
    window.scrollBy({ top: window.innerHeight * 0.85, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-24 sm:pt-32">
      {/* Background visual */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="grid-bg absolute inset-0 opacity-60" />
        <div className="absolute inset-0 opacity-45 sm:opacity-60 lg:left-[34%] lg:opacity-100">
          {can3D && ready ? (
            <SceneBoundary fallback={<CssFallback />}>
              <Suspense fallback={<CssFallback />}>
                <HeroScene tier={tier} reducedMotion={reduce} />
              </Suspense>
            </SceneBoundary>
          ) : (
            <CssFallback />
          )}
        </div>
        {/* Readability overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/40 via-ink-950/55 to-ink-950 lg:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-ink-950 via-ink-950/75 to-transparent lg:block lg:w-[62%]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />
      </div>

      <div className="container-x">
        <motion.div
          className="max-w-2xl lg:max-w-[44rem]"
          variants={container}
          initial={reduce ? false : 'hidden'}
          animate="show"
        >
          {availability.show && (
            <motion.div variants={item} className="mb-7">
              <span className="glass inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-200">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {availability.status !== 'closed' && (
                    <span className={`animate-pulse-ring absolute inset-0 rounded-full ${statusDot[availability.status]}`} />
                  )}
                  <span className={`relative h-2 w-2 rounded-full ${statusDot[availability.status]}`} />
                </span>
                {availability.label}
              </span>
            </motion.div>
          )}

          <motion.p variants={item} className="eyebrow mb-5">
            {personal.title}
          </motion.p>

          <motion.h1
            variants={item}
            id="hero-title"
            className="h-display text-[2.5rem] leading-[1.04] sm:text-6xl lg:text-7xl"
          >
            {lead} <span className="text-gradient">{accent}</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {personal.heroIntro}
          </motion.p>

          <motion.ul variants={item} className="mt-6 flex flex-col gap-2.5 text-sm text-slate-400 sm:flex-row sm:flex-wrap sm:gap-x-6">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
              <span>{personal.remoteNote}</span>
            </li>
            <li className="flex items-start gap-2">
              <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
              <span>{personal.experience}</span>
            </li>
          </motion.ul>

          <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink to="/contact" variant="primary">
              Let&apos;s Work Together <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/projects" variant="secondary">
              Explore My Work
            </ButtonLink>
            <ButtonLink to="/fiverr" variant="ghost" className="border border-white/10">
              View Fiverr Services
            </ButtonLink>
          </motion.div>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={scrollDown}
        aria-label="Scroll to content"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-mono tracking-[0.25em] text-slate-500 uppercase transition hover:text-slate-300 sm:flex"
      >
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/15 p-1.5 group-hover:border-cyan-300/40">
          <motion.span
            className="h-1.5 w-1 rounded-full bg-cyan-300"
            animate={reduce ? undefined : { y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </section>
  )
}
