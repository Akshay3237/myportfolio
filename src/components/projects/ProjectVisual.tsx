import type { ReactNode } from 'react'
import { Braces } from 'lucide-react'
import type { Project } from '../../data/projects'
import { asset } from '../../utils/asset'

type Accent = Project['accent']

/** Static class maps so Tailwind can see every class at build time. */
export const accentStyles: Record<Accent, { text: string; ring: string; glow: string; from: string; hex: string }> = {
  cyan: { text: 'text-cyan-300', ring: 'border-cyan-400/30', glow: 'bg-cyan-500/25', from: 'from-cyan-500/30', hex: '#22d3ee' },
  violet: { text: 'text-violet-300', ring: 'border-violet-400/30', glow: 'bg-violet-500/25', from: 'from-violet-500/30', hex: '#8b5cf6' },
  blue: { text: 'text-blue-300', ring: 'border-blue-400/30', glow: 'bg-blue-500/25', from: 'from-blue-500/30', hex: '#3b82f6' },
  emerald: { text: 'text-emerald-300', ring: 'border-emerald-400/30', glow: 'bg-emerald-500/25', from: 'from-emerald-500/30', hex: '#10b981' },
}

interface Props {
  project: Project
  className?: string
  /** Load the cover eagerly (above-the-fold usage). */
  eager?: boolean
}

/** Browser-window frame used around desktop screenshots and generated visuals. */
export const BrowserFrame = ({ label, children, className = '' }: { label: string; children: ReactNode; className?: string }) => (
  <div className={`overflow-hidden rounded-xl border border-white/10 bg-ink-900 shadow-2xl shadow-black/40 ${className}`}>
    <div className="flex items-center gap-2 border-b border-white/[0.06] bg-ink-850 px-3 py-2" aria-hidden>
      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
      <span className="ml-3 hidden truncate rounded-md bg-white/[0.04] px-3 py-0.5 font-mono text-[10px] text-slate-500 sm:block">
        {label}
      </span>
    </div>
    {children}
  </div>
)

export default function ProjectVisual({ project, className = '', eager = false }: Props) {
  const cover = project.images.find((i) => i.kind === 'desktop')
  const label = `${project.slug}.app`

  return (
    <BrowserFrame label={label} className={className}>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink-900">
        {cover ? (
          <img
            src={asset(cover.src)}
            alt={cover.alt}
            width={1400}
            height={875}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        ) : project.slug === 'trade-engine' ? (
          <TradeEngineDiagram />
        ) : (
          <GenericVisual project={project} />
        )}
      </div>
    </BrowserFrame>
  )
}

const GenericVisual = ({ project }: { project: Project }) => {
  const a = accentStyles[project.accent]
  return (
    <div className={`absolute inset-0 bg-gradient-to-br ${a.from} via-ink-900 to-ink-950`} role="img" aria-label={`${project.name} cover illustration`}>
      <div className="grid-bg absolute inset-0 opacity-80" aria-hidden />
      <div className={`absolute -right-10 -bottom-16 h-56 w-56 rounded-full ${a.glow} blur-3xl`} aria-hidden />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center" aria-hidden>
        <div className={`grid h-16 w-16 place-items-center rounded-2xl border ${a.ring} bg-white/[0.04] ${a.text}`}>
          <Braces size={30} strokeWidth={1.5} />
        </div>
        <p className="font-display text-lg font-semibold text-white/90">{project.name}</p>
        <p className="font-mono text-[11px] text-slate-400">{project.tagline}</p>
      </div>
    </div>
  )
}

/* ---------- Trade Engine: event-driven architecture diagram ---------- */

type Node = { x: number; y: number; w: number; h: number; label: string; sub?: string; color: string }

const C = '#22d3ee'
const B = '#3b82f6'
const V = '#8b5cf6'

const nodes: Record<string, Node> = {
  md: { x: 20, y: 185, w: 140, h: 80, label: 'Market Data', sub: 'providers', color: C },
  ind: { x: 290, y: 105, w: 150, h: 64, label: 'Indicators', sub: 'technical analysis', color: B },
  pat: { x: 290, y: 281, w: 150, h: 64, label: 'Patterns', sub: 'chart recognition', color: B },
  s1: { x: 480, y: 60, w: 130, h: 52, label: 'Strategy A', color: V },
  s2: { x: 480, y: 199, w: 130, h: 52, label: 'Strategy B', color: V },
  s3: { x: 480, y: 338, w: 130, h: 52, label: 'Strategy C', color: V },
  brk: { x: 650, y: 120, w: 130, h: 64, label: 'Broker', sub: 'live execution', color: C },
  sim: { x: 650, y: 266, w: 130, h: 64, label: 'Simulation', sub: 'deterministic', color: C },
  db: { x: 480, y: 430, w: 130, h: 46, label: 'PostgreSQL', color: B },
  mon: { x: 650, y: 430, w: 130, h: 46, label: 'Monitoring', color: B },
}

const cy = (n: Node) => n.y + n.h / 2
const right = (n: Node) => n.x + n.w

/** Smooth horizontal cubic between two points. */
const curve = (x1: number, y1: number, x2: number, y2: number) => {
  const dx = (x2 - x1) / 2
  return `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`
}

const KAFKA = { x: 200, y: 40, w: 50, h: 370 }

const flows: { d: string; color: string; dashed?: boolean }[] = (() => {
  const { md, ind, pat, s1, s2, s3, brk, sim, db, mon } = nodes
  const kx = KAFKA.x + KAFKA.w
  const out: { d: string; color: string; dashed?: boolean }[] = [
    { d: curve(right(md), cy(md), KAFKA.x, cy(md)), color: C },
    { d: curve(kx, cy(ind), ind.x, cy(ind)), color: B },
    { d: curve(kx, cy(pat), pat.x, cy(pat)), color: B },
  ]
  for (const src of [ind, pat]) for (const s of [s1, s2, s3]) out.push({ d: curve(right(src), cy(src), s.x, cy(s)), color: V })
  for (const s of [s1, s2, s3]) for (const dst of [brk, sim]) out.push({ d: curve(right(s), cy(s), dst.x, cy(dst)), color: C })
  out.push({ d: `M${s3.x + s3.w / 2},${s3.y + s3.h} L${db.x + db.w / 2},${db.y}`, color: B, dashed: true })
  out.push({ d: `M${sim.x + sim.w / 2},${sim.y + sim.h} L${mon.x + mon.w / 2},${mon.y}`, color: B, dashed: true })
  return out
})()

const TradeEngineDiagram = () => (
  <svg
    viewBox="0 0 800 500"
    className="absolute inset-0 h-full w-full"
    role="img"
    aria-labelledby="te-title te-desc"
    preserveAspectRatio="xMidYMid meet"
  >
    <title id="te-title">Trade Engine event-driven architecture</title>
    <desc id="te-desc">
      Market data providers publish to Kafka. Indicator and pattern services consume events and feed several independent strategies, which route
      orders to a broker integration or the simulation engine. Results persist to PostgreSQL and surface in monitoring.
    </desc>
    <style>{`
      .te-flow { stroke-dasharray: 4 6; animation: te-dash 1.6s linear infinite; }
      @keyframes te-dash { to { stroke-dashoffset: -20; } }
      @media (prefers-reduced-motion: reduce) { .te-flow { animation: none; } }
    `}</style>
    <defs>
      <radialGradient id="te-bg" cx="50%" cy="40%" r="75%">
        <stop offset="0%" stopColor="#131a2e" />
        <stop offset="100%" stopColor="#05060a" />
      </radialGradient>
      <linearGradient id="te-kafka" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={C} />
        <stop offset="50%" stopColor={B} />
        <stop offset="100%" stopColor={V} />
      </linearGradient>
      <pattern id="te-grid" width="32" height="32" patternUnits="userSpaceOnUse">
        <path d="M32 0H0V32" fill="none" stroke="#ffffff" strokeOpacity="0.04" />
      </pattern>
    </defs>

    <rect width="800" height="500" fill="url(#te-bg)" />
    <rect width="800" height="500" fill="url(#te-grid)" />

    {/* connectors */}
    <g fill="none" strokeWidth="1.6">
      {flows.map((f, i) => (
        <g key={i}>
          <path d={f.d} stroke={f.color} strokeOpacity="0.18" />
          <path d={f.d} stroke={f.color} strokeOpacity={f.dashed ? 0.5 : 0.75} className="te-flow" />
        </g>
      ))}
    </g>

    {/* Kafka bus */}
    <rect x={KAFKA.x} y={KAFKA.y} width={KAFKA.w} height={KAFKA.h} rx="14" fill="#0e1119" stroke="url(#te-kafka)" strokeWidth="2" />
    <text
      x={KAFKA.x + KAFKA.w / 2}
      y={KAFKA.y + KAFKA.h / 2}
      transform={`rotate(-90 ${KAFKA.x + KAFKA.w / 2} ${KAFKA.y + KAFKA.h / 2})`}
      textAnchor="middle"
      dominantBaseline="central"
      fill="#e6e8ee"
      fontFamily="JetBrains Mono, monospace"
      fontSize="16"
      letterSpacing="6"
    >
      KAFKA EVENT BUS
    </text>

    {/* nodes */}
    {Object.entries(nodes).map(([k, n]) => (
      <g key={k}>
        <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="12" fill="#0e1119" stroke={n.color} strokeOpacity="0.55" strokeWidth="1.4" />
        <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="12" fill={n.color} fillOpacity="0.06" />
        <text
          x={n.x + n.w / 2}
          y={n.sub ? cy(n) - 8 : cy(n)}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#ffffff"
          fontFamily="Space Grotesk, Inter, sans-serif"
          fontSize="16"
          fontWeight="600"
        >
          {n.label}
        </text>
        {n.sub && (
          <text
            x={n.x + n.w / 2}
            y={cy(n) + 13}
            textAnchor="middle"
            dominantBaseline="central"
            fill={n.color}
            fillOpacity="0.85"
            fontFamily="JetBrains Mono, monospace"
            fontSize="11"
          >
            {n.sub}
          </text>
        )}
      </g>
    ))}
  </svg>
)
