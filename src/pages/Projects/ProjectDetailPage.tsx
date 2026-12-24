import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link, useParams } from 'react-router'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, CircleCheck, ExternalLink, Info, Maximize2, X } from 'lucide-react'
import { visibleProjects, type Project, type ProjectImage } from '../../data/projects'
import { metaForPath, projectMeta } from '../../data/seo'
import { whatsappLink } from '../../data/personal'
import { usePageMeta } from '../../hooks/usePageMeta'
import { asset } from '../../utils/asset'
import { ButtonA, ButtonLink, GlowCard, Reveal, Tag } from '../../components/common/ui'
import { GitHubIcon, WhatsAppIcon } from '../../components/common/BrandIcons'
import ProjectVisual, { accentStyles } from '../../components/projects/ProjectVisual'

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const index = visibleProjects.findIndex((p) => p.slug === slug)
  const project = index >= 0 ? visibleProjects[index] : undefined

  const meta = project
    ? projectMeta(project.name, project.tagline, project.summary)
    : { title: `Project Not Found — ${metaForPath('/projects').title}`, description: metaForPath('/projects').description }
  usePageMeta(meta.title, meta.description)

  if (!project) return <ProjectNotFound />

  const n = visibleProjects.length
  const prev = n > 1 ? visibleProjects[(index - 1 + n) % n] : undefined
  const next = n > 1 ? visibleProjects[(index + 1) % n] : undefined

  return <ProjectDetail key={project.slug} project={project} prev={prev} next={next} />
}

/* ------------------------------------------------------------------ */

const ProjectNotFound = () => (
  <section className="container-x flex min-h-[70vh] flex-col items-center justify-center pt-32 pb-20 text-center">
    <p className="eyebrow mb-4">404 · Case study</p>
    <h1 className="h-display text-4xl sm:text-5xl">That project couldn't be found.</h1>
    <p className="mt-4 max-w-md text-slate-400">It may have been renamed or is no longer listed. Browse the current case studies instead.</p>
    <ButtonLink to="/projects" className="mt-8">
      <ArrowLeft size={16} aria-hidden /> Back to projects
    </ButtonLink>
  </section>
)

const SectionTitle = ({ id, children }: { id: string; children: ReactNode }) => (
  <h2 id={id} className="h-display text-2xl sm:text-3xl">
    {children}
  </h2>
)

function ProjectDetail({ project, prev, next }: { project: Project; prev?: Project; next?: Project }) {
  const a = accentStyles[project.accent]
  const desktop = project.images.filter((i) => i.kind === 'desktop')
  const mobile = project.images.filter((i) => i.kind === 'mobile')
  const gallery = [...desktop, ...mobile]
  const [lightbox, setLightbox] = useState<number | null>(null)

  return (
    <article>
      {/* Hero */}
      <header className="relative overflow-hidden pt-32 pb-12 sm:pt-40 sm:pb-16">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden />
        <div
          className={`pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full ${a.glow} blur-3xl opacity-60`}
          aria-hidden
        />
        <div className="container-x relative">
          <Reveal>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg text-sm text-slate-400 transition-colors hover:text-white"
            >
              <ArrowLeft size={16} aria-hidden /> All projects
            </Link>
          </Reveal>
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            <Reveal>
              <p className={`font-mono text-xs tracking-[0.2em] uppercase ${a.text}`}>{project.category}</p>
              <h1 className="h-display mt-4 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">{project.name}</h1>
              <p className="mt-3 text-lg font-medium text-slate-200 sm:text-xl">{project.tagline}</p>
              <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">{project.summary}</p>
              {(project.repoUrl || project.liveUrl) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.liveUrl && (
                    <ButtonA href={project.liveUrl}>
                      Live demo <ExternalLink size={16} aria-hidden />
                    </ButtonA>
                  )}
                  {project.repoUrl && (
                    <ButtonA href={project.repoUrl} variant="secondary">
                      <GitHubIcon size={16} /> Source code
                    </ButtonA>
                  )}
                </div>
              )}
            </Reveal>
            <Reveal delay={0.1}>
              <ProjectVisual project={project} eager />
            </Reveal>
          </div>
        </div>
      </header>

      <div className="container-x space-y-20 pb-24 sm:space-y-24 sm:pb-32">
        {project.disclaimer && (
          <Reveal>
            <aside
              className="flex gap-3 rounded-2xl border border-amber-400/25 bg-amber-500/[0.07] p-5 text-sm leading-relaxed text-amber-100/90"
              aria-label="Disclaimer"
            >
              <Info size={18} className="mt-0.5 shrink-0 text-amber-300" aria-hidden />
              <p>{project.disclaimer}</p>
            </aside>
          </Reveal>
        )}

        {/* Challenge + highlights */}
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {project.problem && (
            <Reveal>
              <section aria-labelledby="challenge">
                <p className="eyebrow mb-3">Context</p>
                <SectionTitle id="challenge">The challenge</SectionTitle>
                <p className="mt-5 leading-relaxed text-slate-400">{project.problem}</p>
              </section>
            </Reveal>
          )}
          <Reveal delay={0.05} className={project.problem ? '' : 'lg:col-span-2'}>
            <section aria-labelledby="highlights">
              <p className="eyebrow mb-3">What I built</p>
              <SectionTitle id="highlights">Key highlights</SectionTitle>
              <ul className="mt-6 space-y-3">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-slate-300">
                    <CircleCheck size={18} className={`mt-0.5 shrink-0 ${a.text}`} aria-hidden />
                    <span className="leading-relaxed">{h}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        </div>

        {project.components && project.components.length > 0 && (
          <section aria-labelledby="components">
            <Reveal>
              <p className="eyebrow mb-3">Architecture</p>
              <SectionTitle id="components">System components</SectionTitle>
            </Reveal>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {project.components.map((c, i) => (
                <li key={c}>
                  <Reveal delay={Math.min(i * 0.04, 0.3)} y={16} className="h-full">
                    <div className="glass flex h-full flex-col gap-3 rounded-xl p-4">
                      <span className={`font-mono text-xs ${a.text}`} aria-hidden>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm font-medium text-slate-200">{c}</span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Tech stack */}
        <section aria-labelledby="stack">
          <Reveal>
            <p className="eyebrow mb-3">Technology</p>
            <SectionTitle id="stack">Tech stack</SectionTitle>
          </Reveal>
          <Reveal delay={0.05} className="mt-8">
            {project.stackDetails && project.stackDetails.length > 0 ? (
              <div className="glass overflow-hidden rounded-2xl">
                <table className="w-full text-left text-sm">
                  <caption className="sr-only">Technology stack by layer</caption>
                  <tbody className="divide-y divide-white/[0.06]">
                    {project.stackDetails.map((s) => (
                      <tr key={s.layer} className="flex flex-col gap-1 p-4 sm:table-row sm:p-0">
                        <th scope="row" className={`font-mono text-xs tracking-wider uppercase sm:w-44 sm:px-6 sm:py-4 sm:align-top ${a.text}`}>
                          {s.layer}
                        </th>
                        <td className="leading-relaxed text-slate-300 sm:px-6 sm:py-4">{s.items}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                {project.technologies.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </section>

        {/* Gallery */}
        {gallery.length > 0 && (
          <section aria-labelledby="screens">
            <Reveal>
              <p className="eyebrow mb-3">Product tour</p>
              <SectionTitle id="screens">Screenshots</SectionTitle>
            </Reveal>

            {desktop.length > 0 && (
              <ul className="mt-8 grid gap-5 sm:grid-cols-2">
                {desktop.map((img, i) => (
                  <li key={img.src}>
                    <Reveal delay={Math.min(i * 0.05, 0.2)}>
                      <Thumb img={img} onOpen={() => setLightbox(i)} variant="desktop" />
                    </Reveal>
                  </li>
                ))}
              </ul>
            )}

            {mobile.length > 0 && (
              <ul className="mt-10 flex flex-wrap justify-center gap-8 sm:justify-start">
                {mobile.map((img, i) => (
                  <li key={img.src}>
                    <Reveal delay={Math.min(i * 0.05, 0.2)}>
                      <Thumb img={img} onOpen={() => setLightbox(desktop.length + i)} variant="mobile" />
                    </Reveal>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* CTA */}
        <Reveal>
          <section className="glass relative overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16" aria-labelledby="cta">
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[560px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-600/15 to-violet-600/20 blur-3xl"
              aria-hidden
            />
            <div className="relative">
              <h2 id="cta" className="h-display text-3xl sm:text-4xl">
                Want something similar built for your business?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-slate-400">
                Share your idea or the problem you're solving. I'll reply with a clear plan, timeline and estimate.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink to="/contact">
                  Discuss your project <ArrowRight size={16} aria-hidden />
                </ButtonLink>
                <ButtonA
                  href={whatsappLink(`Hi Akshay, I saw your ${project.name} case study and would like to discuss a similar project.`)}
                  variant="whatsapp"
                >
                  <WhatsAppIcon size={18} /> Chat on WhatsApp
                </ButtonA>
              </div>
            </div>
          </section>
        </Reveal>

        {/* Prev / next */}
        {(prev || next) && (
          <nav aria-label="More case studies" className="grid gap-4 sm:grid-cols-2">
            {prev && <ProjectNavLink project={prev} dir="prev" />}
            {next && <ProjectNavLink project={next} dir="next" />}
          </nav>
        )}
      </div>

      <Lightbox images={gallery} index={lightbox} onChange={setLightbox} />
    </article>
  )
}

/* ------------------------------------------------------------------ */

const Thumb = ({ img, onOpen, variant }: { img: ProjectImage; onOpen: () => void; variant: 'desktop' | 'mobile' }) => {
  const isMobile = variant === 'mobile'
  return (
    <figure className={isMobile ? 'w-[220px] sm:w-[240px]' : ''}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Enlarge screenshot: ${img.alt}`}
        className={`group relative block w-full overflow-hidden text-left transition-transform duration-300 hover:-translate-y-1 ${
          isMobile
            ? 'rounded-[2.2rem] border-[6px] border-ink-700 bg-ink-900 p-1 shadow-2xl shadow-black/50 ring-1 ring-white/10'
            : 'rounded-xl border border-white/10 bg-ink-900 shadow-xl shadow-black/40'
        }`}
      >
        {isMobile && (
          <span className="absolute top-2 left-1/2 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-ink-950" aria-hidden />
        )}
        <img
          src={asset(img.src)}
          alt={img.alt}
          width={isMobile ? 390 : 1400}
          height={isMobile ? 844 : 875}
          loading="lazy"
          decoding="async"
          className={`h-auto w-full ${isMobile ? 'rounded-[1.75rem]' : ''}`}
        />
        <span
          className="absolute inset-0 grid place-items-center bg-ink-950/0 opacity-0 transition-all duration-300 group-hover:bg-ink-950/40 group-hover:opacity-100 group-focus-visible:bg-ink-950/40 group-focus-visible:opacity-100"
          aria-hidden
        >
          <span className="glass grid h-11 w-11 place-items-center rounded-full text-white">
            <Maximize2 size={18} />
          </span>
        </span>
      </button>
      <figcaption className="mt-3 text-center text-xs text-slate-500">{img.alt}</figcaption>
    </figure>
  )
}

const ProjectNavLink = ({ project, dir }: { project: Project; dir: 'prev' | 'next' }) => {
  const isNext = dir === 'next'
  return (
    <GlowCard className={`transition-colors hover:bg-white/[0.04] ${isNext ? 'sm:col-start-2' : ''}`}>
      <Link
        to={`/projects/${project.slug}`}
        rel={dir}
        className={`flex items-center gap-4 rounded-2xl p-5 ${isNext ? 'flex-row-reverse text-right' : ''}`}
      >
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-slate-300">
          {isNext ? <ArrowRight size={18} aria-hidden /> : <ArrowLeft size={18} aria-hidden />}
        </span>
        <span className="min-w-0">
          <span className="block font-mono text-[11px] tracking-wider text-slate-500 uppercase">
            {isNext ? 'Next case study' : 'Previous case study'}
          </span>
          <span className="mt-1 block truncate font-display text-lg font-semibold text-white">{project.name}</span>
        </span>
      </Link>
    </GlowCard>
  )
}

/* ------------------------------------------------------------------ */

const FOCUSABLE = 'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'

function Lightbox({ images, index, onChange }: { images: ProjectImage[]; index: number | null; onChange: (i: number | null) => void }) {
  const reduce = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const restoreRef = useRef<HTMLElement | null>(null)
  const open = index !== null && images.length > 0
  const count = images.length

  const close = useCallback(() => onChange(null), [onChange])
  const go = useCallback(
    (delta: number) => {
      if (index === null) return
      onChange((index + delta + count) % count)
    },
    [index, count, onChange],
  )

  // Focus management + scroll lock while open.
  useEffect(() => {
    if (!open) return
    restoreRef.current = document.activeElement as HTMLElement | null
    const { overflow, paddingRight } = document.body.style
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
      restoreRef.current?.focus?.()
    }
  }, [open])

  // Keyboard: Esc, arrows, focus trap.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
      } else if (e.key === 'ArrowRight' && count > 1) {
        e.preventDefault()
        go(1)
      } else if (e.key === 'ArrowLeft' && count > 1) {
        e.preventDefault()
        go(-1)
      } else if (e.key === 'Tab' && dialogRef.current) {
        const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
        if (nodes.length === 0) return
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        const activeEl = document.activeElement
        if (e.shiftKey && (activeEl === first || !dialogRef.current.contains(activeEl))) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && (activeEl === last || !dialogRef.current.contains(activeEl))) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, close, go, count])

  const img = open ? images[index] : undefined
  const isMobile = img?.kind === 'mobile'

  return createPortal(
    <AnimatePresence>
      {open && img && (
        <motion.div
          key="lightbox"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot viewer"
          aria-describedby="lightbox-caption"
          className="fixed inset-0 z-[100] flex flex-col bg-ink-950/90 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) close()
          }}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="font-mono text-xs text-slate-400" aria-live="polite">
              {index + 1} / {count}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close screenshot viewer"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10"
            >
              <X size={20} aria-hidden />
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20"
            onClick={(e) => {
              if (e.target === e.currentTarget) close()
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={img.src}
                src={asset(img.src)}
                alt={img.alt}
                initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className={`max-h-full max-w-full rounded-xl border border-white/10 object-contain shadow-2xl ${
                  isMobile ? 'max-h-[78vh] w-auto' : 'max-h-[78vh]'
                }`}
              />
            </AnimatePresence>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous screenshot"
                  className="absolute top-1/2 left-2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-ink-900/80 text-white transition-colors hover:bg-white/10 sm:left-5"
                >
                  <ChevronLeft size={22} aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next screenshot"
                  className="absolute top-1/2 right-2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-ink-900/80 text-white transition-colors hover:bg-white/10 sm:right-5"
                >
                  <ChevronRight size={22} aria-hidden />
                </button>
              </>
            )}
          </div>

          <p id="lightbox-caption" className="px-6 py-4 text-center text-sm text-slate-300">
            {img.alt}
          </p>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
