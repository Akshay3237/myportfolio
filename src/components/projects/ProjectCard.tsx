import type { PointerEvent } from 'react'
import { Link } from 'react-router'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { TriangleExclamationPoint, ArrowUpRight } from 'lucide-react'
import type { Project } from '../../data/projects'
import { GlowCard, Tag } from '../common/ui'
import ProjectVisual, { accentStyles } from './ProjectVisual'

const MAX_TAGS = 6

export default function ProjectCard({ project, className = '' }: { project: Project; className?: string }) {
  const reduce = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const spring = { stiffness: 220, damping: 22, mass: 0.6 }
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [5, -5]), spring)
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-5, 5]), spring)

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    px.set(0)
    py.set(0)
  }

  const a = accentStyles[project.accent]
  const extra = project.technologies.length - MAX_TAGS

  return (
    <motion.div
      className={`h-full ${className}`}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1100 }}
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <GlowCard as="article" className="group flex h-full flex-col p-3 transition-colors duration-300 hover:bg-white/[0.03]">
        <div className="relative">
          <ProjectVisual project={project} className="transition-transform duration-500 group-hover:scale-[1.01]" />
          {project.needsDetails && (
            <span className="absolute top-12 left-3 inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 font-mono text-[11px] text-amber-200 backdrop-blur">
              <TriangleExclamationPoint size={12} aria-hidden /> Details needed
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
          <p className={`font-mono text-[11px] tracking-wide uppercase ${a.text}`}>{project.category}</p>
          <h3 className="h-display mt-2 text-2xl">{project.name}</h3>
          <p className="mt-1 text-sm font-medium text-slate-300">{project.tagline}</p>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-400">{project.summary}</p>

          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.technologies.slice(0, MAX_TAGS).map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
            {extra > 0 && (
              <li>
                <span className="tag text-slate-400" title={project.technologies.slice(MAX_TAGS).join(', ')}>
                  +{extra}
                  <span className="sr-only"> more</span>
                </span>
              </li>
            )}
          </ul>

          <div className="mt-auto pt-6">
            <Link
              to={`/projects/${project.slug}`}
              aria-label={`View case study: ${project.name}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors after:absolute after:inset-0 after:rounded-2xl after:content-[''] hover:text-cyan-300"
            >
              View case study
              <ArrowUpRight size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </GlowCard>
    </motion.div>
  )
}
