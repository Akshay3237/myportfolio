import { Bug, ExternalLink, Lock, MessageCircle, Terminal, Wrench } from 'lucide-react'
import type { JSX, ReactNode } from 'react'
import { Link } from 'react-router'
import { ButtonA, GlowCard, Tag } from '../common/ui'
import { formatUsd, startingPrice, type FiverrGig, type GigVisual } from '../../data/fiverr'
import { trackEvent } from '../../utils/analytics'

/* ---------- Decorative visuals (pure CSS / lucide, aria-hidden) ---------- */

const Glow = () => (
  <>
    <div className="absolute -top-16 -left-10 h-44 w-44 rounded-full bg-cyan-500/25 blur-3xl" />
    <div className="absolute -right-10 -bottom-16 h-44 w-44 rounded-full bg-violet-600/25 blur-3xl" />
  </>
)

const WebVisual = () => (
  <div className="relative w-[78%] max-w-[300px] overflow-hidden rounded-lg border border-white/10 bg-ink-900/90 shadow-2xl shadow-black/50">
    <div className="flex items-center gap-1.5 border-b border-white/10 bg-ink-800/80 px-3 py-2">
      <span className="h-2 w-2 rounded-full bg-rose-400/80" />
      <span className="h-2 w-2 rounded-full bg-amber-400/80" />
      <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
      <span className="ml-2 h-3 flex-1 rounded bg-white/[0.06]" />
    </div>
    <div className="flex">
      <div className="w-1/4 space-y-1.5 border-r border-white/5 p-2.5">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`block h-1.5 rounded ${i === 0 ? 'bg-cyan-400/70' : 'bg-white/10'}`} />
        ))}
      </div>
      <div className="flex-1 space-y-1.5 p-2.5 font-mono">
        <span className="block h-1.5 w-2/3 rounded bg-gradient-to-r from-cyan-400/80 to-blue-500/80" />
        <span className="ml-3 block h-1.5 w-1/2 rounded bg-violet-400/60" />
        <span className="ml-3 block h-1.5 w-3/4 rounded bg-white/15" />
        <span className="ml-6 block h-1.5 w-2/5 rounded bg-blue-400/60" />
        <span className="ml-3 block h-1.5 w-1/3 rounded bg-white/15" />
        <span className="block h-1.5 w-1/4 rounded bg-cyan-400/60" />
        <div className="grid grid-cols-3 gap-1.5 pt-1">
          <span className="h-5 rounded bg-cyan-400/15" />
          <span className="h-5 rounded bg-blue-500/15" />
          <span className="h-5 rounded bg-violet-500/15" />
        </div>
      </div>
    </div>
  </div>
)

const BugVisual = () => (
  <div className="relative w-[78%] max-w-[300px]">
    <div className="overflow-hidden rounded-lg border border-white/10 bg-ink-950/90 shadow-2xl shadow-black/50">
      <div className="flex items-center gap-2 border-b border-white/10 bg-ink-800/80 px-3 py-1.5 text-[10px] text-slate-400">
        <Terminal size={12} className="text-cyan-300" />
        <span className="font-mono">terminal</span>
      </div>
      <div className="space-y-1 p-3 font-mono text-[10px] leading-relaxed">
        <p className="text-rose-400/90">✗ TypeError: cannot read 'id'</p>
        <p className="text-slate-500">  at fetchOrders (api.ts:42)</p>
        <p className="text-cyan-300/90">$ patch applied</p>
        <p className="text-emerald-400/90">✓ 48 tests passed</p>
      </div>
    </div>
    <div className="absolute -top-5 -right-5 grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-400/30 via-blue-500/25 to-violet-500/30 shadow-lg backdrop-blur">
      <Bug size={26} className="text-white" />
    </div>
  </div>
)

const Phone = ({ children }: { children: ReactNode }) => (
  <div className="relative h-[168px] w-[88px] rounded-[18px] border border-white/15 bg-ink-900 p-1.5 shadow-2xl shadow-black/50">
    <div className="mx-auto mb-1 h-1 w-6 rounded-full bg-white/15" />
    <div className="h-[calc(100%-0.5rem)] overflow-hidden rounded-[12px] bg-ink-850 p-1.5">{children}</div>
  </div>
)

const FlutterBugVisual = () => (
  <div className="relative">
    <Phone>
      <div className="mb-1.5 h-2 w-3/4 rounded bg-white/15" />
      <div className="mb-1.5 h-10 rounded-md border border-rose-400/40 bg-[repeating-linear-gradient(45deg,rgba(251,191,36,0.35)_0_4px,rgba(0,0,0,0.4)_4px_8px)]" />
      <div className="space-y-1">
        <div className="h-1.5 w-full rounded bg-white/10" />
        <div className="h-1.5 w-2/3 rounded bg-white/10" />
        <div className="h-1.5 w-5/6 rounded bg-white/10" />
      </div>
      <div className="mt-2 h-4 rounded bg-gradient-to-r from-cyan-400/60 to-blue-500/60" />
    </Phone>
    <div className="absolute top-8 -right-10 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-400/30 via-blue-500/25 to-violet-500/30 shadow-lg backdrop-blur">
      <Wrench size={22} className="text-white" />
    </div>
    <div className="absolute bottom-6 -left-9 grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-ink-800/90">
      <Bug size={16} className="text-rose-300" />
    </div>
  </div>
)

const FlutterVisual = () => (
  <div className="flex items-end gap-3">
    <div className="translate-y-3 -rotate-6 opacity-70">
      <Phone>
        <div className="space-y-1.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-full bg-violet-400/50" />
              <span className="h-1.5 flex-1 rounded bg-white/10" />
            </div>
          ))}
        </div>
      </Phone>
    </div>
    <Phone>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="h-1.5 w-8 rounded bg-white/20" />
        <span className="h-3 w-3 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500" />
      </div>
      <div className="mb-1.5 rounded-md bg-gradient-to-br from-cyan-400/70 via-blue-500/70 to-violet-500/70 p-1.5">
        <span className="block h-1 w-1/2 rounded bg-white/60" />
        <span className="mt-1 block h-2 w-3/4 rounded bg-white/90" />
      </div>
      <div className="mb-1.5 flex h-8 items-end gap-0.5">
        {[40, 70, 50, 90, 65, 80].map((h, i) => (
          <span key={i} className="flex-1 rounded-sm bg-cyan-400/50" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="space-y-1">
        <div className="h-1.5 w-full rounded bg-white/10" />
        <div className="h-1.5 w-2/3 rounded bg-white/10" />
      </div>
    </Phone>
  </div>
)

const visuals: Record<GigVisual, () => JSX.Element> = {
  web: WebVisual,
  bug: BugVisual,
  'flutter-bug': FlutterBugVisual,
  flutter: FlutterVisual,
}

export const GigVisualPanel = ({ visual }: { visual: GigVisual }) => {
  const V = visuals[visual] ?? WebVisual
  return (
    <div
      className="relative flex h-48 items-center justify-center overflow-hidden rounded-t-2xl border-b border-white/5 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950"
      aria-hidden
    >
      <Glow />
      <div className="grid-bg absolute inset-0 opacity-60" />
      <div className="relative">
        <V />
      </div>
    </div>
  )
}

/* ---------- Card ---------- */

export function GigCard({ gig, className = '' }: { gig: FiverrGig; className?: string }) {
  const hasUrl = gig.url.trim().length > 0

  return (
    <GlowCard as="article" className={`flex h-full flex-col ${className}`}>
      <GigVisualPanel visual={gig.visual} />

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="h-display text-lg leading-snug sm:text-xl">
          {gig.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">{gig.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {gig.technologies.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-xl border border-white/5 bg-ink-900/60 p-4">
          <p className="flex items-baseline gap-2">
            <span className="text-xs uppercase tracking-wider text-slate-500">Starting at</span>
            <span className="text-gradient font-display text-2xl font-semibold">{formatUsd(startingPrice(gig))}</span>
          </p>
          <ul className="mt-3 divide-y divide-white/5 text-sm" aria-label="Packages">
            {gig.packages.map((p) => (
              <li key={p.name} className="flex items-center justify-between py-2">
                <span className="text-slate-300">{p.name}</span>
                <span className="font-mono text-slate-200">{formatUsd(p.priceUsd)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row sm:flex-wrap">
          {hasUrl ? (
            <ButtonA
              href={gig.url}
              className="w-full sm:flex-1"
              label={`View ${gig.title} gig on Fiverr (opens in a new tab)`}
              onClick={() => trackEvent('fiverr_click', { gig: gig.id })}
            >
              View Gig on Fiverr <ExternalLink size={16} aria-hidden />
            </ButtonA>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold whitespace-nowrap text-slate-500 select-none sm:flex-1"
            >
              <Lock size={14} aria-hidden /> Fiverr link coming soon
            </button>
          )}
          <Link
            to="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold whitespace-nowrap text-slate-300 transition hover:bg-white/5 hover:text-white sm:w-auto"
          >
            <MessageCircle size={16} aria-hidden /> Ask a question
          </Link>
        </div>

        {!hasUrl && import.meta.env.DEV && (
          <p className="mt-3 rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-2 font-mono text-[11px] text-amber-300">
            Dev only: Add URL in src/data/fiverr.ts
          </p>
        )}
      </div>
    </GlowCard>
  )
}

export default GigCard
