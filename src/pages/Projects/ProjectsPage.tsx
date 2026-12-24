import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { visibleProjects, type Project } from '../../data/projects'
import { metaForPath } from '../../data/seo'
import { usePageMeta } from '../../hooks/usePageMeta'
import { ButtonLink, PageHero, Reveal } from '../../components/common/ui'
import ProjectCard from '../../components/projects/ProjectCard'

const FILTERS = ['React', 'Spring Boot', 'Flutter', 'Python'] as const
type Filter = 'All' | (typeof FILTERS)[number]

const matches = (p: Project, f: Filter) => f === 'All' || p.technologies.some((t) => t.toLowerCase() === f.toLowerCase())

export default function ProjectsPage() {
  const meta = metaForPath('/projects')
  usePageMeta(meta.title, meta.description)
  const reduce = useReducedMotion()
  const [active, setActive] = useState<Filter>('All')

  const chips = useMemo<Filter[]>(() => ['All', ...FILTERS.filter((f) => visibleProjects.some((p) => matches(p, f)))], [])
  const shown = visibleProjects.filter((p) => matches(p, active))

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            Case studies in <span className="text-gradient">building real products.</span>
          </>
        }
        intro="A selection of independent personal projects — full-stack SaaS, cross-platform apps and event-driven backends — built end to end to explore production-grade architecture. These are separate from my employer work."
      >
        <div role="group" aria-label="Filter projects by technology" className="flex flex-wrap gap-2">
          {chips.map((c) => {
            const isActive = c === active
            return (
              <button
                key={c}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(c)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-ink-950' : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={reduce ? undefined : 'project-filter-pill'}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    aria-hidden
                  />
                )}
                <span className="relative">{c}</span>
              </button>
            )
          })}
        </div>
      </PageHero>

      <section className="pb-20 sm:pb-28" aria-label="Projects">
        <div className="container-x">
          <p className="sr-only" aria-live="polite">
            Showing {shown.length} {shown.length === 1 ? 'project' : 'projects'}
            {active === 'All' ? '' : ` using ${active}`}
          </p>
          <motion.ul layout={!reduce} className="grid gap-6 md:grid-cols-2 lg:gap-8">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((p) => (
                <motion.li
                  key={p.slug}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProjectCard project={p} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
          {shown.length === 0 && <p className="mt-10 text-center text-slate-400">No projects match this filter yet.</p>}
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="container-x">
          <Reveal>
            <div className="glass relative overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
              <div
                className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[560px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-600/15 to-violet-600/20 blur-3xl"
                aria-hidden
              />
              <div className="relative">
                <h2 className="h-display text-3xl sm:text-4xl">Have a product in mind?</h2>
                <p className="mx-auto mt-4 max-w-xl text-slate-400">
                  I can bring the same engineering care to your web app, mobile app or backend. Tell me what you're building.
                </p>
                <div className="mt-8 flex justify-center">
                  <ButtonLink to="/contact">
                    Start a conversation <ArrowRight size={16} aria-hidden />
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
