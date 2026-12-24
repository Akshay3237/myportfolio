import type { ComponentProps, MouseEvent, ReactNode } from 'react'
import { Link } from 'react-router'
import { motion, useReducedMotion } from 'framer-motion'

type Variant = 'primary' | 'secondary' | 'ghost' | 'whatsapp'

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-ink-950 shadow-[0_8px_30px_-8px_rgba(34,211,238,0.6)] hover:shadow-[0_10px_40px_-6px_rgba(139,92,246,0.7)] hover:brightness-110',
  secondary: 'glass text-white hover:border-cyan-300/40 hover:bg-white/[0.07]',
  ghost: 'text-slate-300 hover:text-white hover:bg-white/5',
  whatsapp: 'bg-[#25D366] text-ink-950 hover:brightness-110 shadow-[0_8px_30px_-10px_rgba(37,211,102,0.7)]',
}

const btnBase =
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap'

interface BtnProps {
  variant?: Variant
  className?: string
  children: ReactNode
  onClick?: (e: MouseEvent) => void
}

/** Internal route link styled as a button. */
export const ButtonLink = ({ to, variant = 'primary', className = '', children, onClick }: BtnProps & { to: string }) => (
  <Link to={to} onClick={onClick} className={`${btnBase} ${variants[variant]} ${className}`}>
    {children}
  </Link>
)

/** External link (new tab for http, same tab for mailto/tel). */
export const ButtonA = ({ href, variant = 'primary', className = '', children, onClick, label }: BtnProps & { href: string; label?: string }) => {
  const external = /^https?:/.test(href)
  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={label}
      className={`${btnBase} ${variants[variant]} ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

export const Button = ({ variant = 'primary', className = '', children, ...rest }: ComponentProps<'button'> & { variant?: Variant }) => (
  <button className={`${btnBase} ${variants[variant]} ${className}`} {...rest}>
    {children}
  </button>
)

export const Tag = ({ children }: { children: ReactNode }) => <span className="tag">{children}</span>

export const SectionHeading = ({
  eyebrow,
  title,
  intro,
  align = 'left',
  as: H = 'h2',
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
}) => (
  <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
    {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
    <H className={`h-display ${H === 'h1' ? 'text-4xl sm:text-5xl lg:text-6xl' : 'text-3xl sm:text-4xl lg:text-[2.75rem]'} leading-[1.08]`}>
      {title}
    </H>
    {intro && <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">{intro}</p>}
  </div>
)

/** Fade/slide-in on scroll; becomes static when reduced motion is preferred. */
export const Reveal = ({ children, delay = 0, className = '', y = 24 }: { children: ReactNode; delay?: number; className?: string; y?: number }) => {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Card with a cursor-following border glow. */
export const GlowCard = ({ children, className = '', as: Tag = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'article' | 'li' }) => (
  <Tag
    className={`card-glow glass rounded-2xl ${className}`}
    onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
      const r = e.currentTarget.getBoundingClientRect()
      e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
      e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
    }}
  >
    {children}
  </Tag>
)

export const PageHero = ({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro: ReactNode; children?: ReactNode }) => (
  <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44 sm:pb-20">
    <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden />
    <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-600/15 to-violet-600/20 blur-3xl" aria-hidden />
    <div className="container-x relative">
      <Reveal>
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} intro={intro} />
      </Reveal>
      {children && <Reveal delay={0.1} className="mt-8">{children}</Reveal>}
    </div>
  </section>
)
