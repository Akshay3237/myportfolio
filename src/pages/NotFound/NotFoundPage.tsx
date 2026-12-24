import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { FolderKanban, House, Mail, SearchX } from 'lucide-react'
import { ButtonLink, Reveal } from '../../components/common/ui'
import { usePageMeta } from '../../hooks/usePageMeta'

/** Ensures crawlers don't index soft-404 client routes; restores the previous value on unmount. */
function useNoIndex() {
  useEffect(() => {
    let tag = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    const created = !tag
    const previous = tag?.getAttribute('content') ?? null
    if (!tag) {
      tag = document.createElement('meta')
      tag.setAttribute('name', 'robots')
      document.head.appendChild(tag)
    }
    tag.setAttribute('content', 'noindex')
    return () => {
      if (created) tag?.remove()
      else if (previous !== null) tag?.setAttribute('content', previous)
    }
  }, [])
}

export default function NotFoundPage() {
  usePageMeta(
    'Page Not Found | Akshay Gohel',
    "The page you're looking for doesn't exist or has moved. Explore Akshay Gohel's services, projects, or get in touch.",
  )
  useNoIndex()
  const { pathname } = useLocation()

  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden pt-32 pb-20">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden />
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 h-[420px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan-500/15 via-blue-600/15 to-violet-600/20 blur-3xl"
        aria-hidden
      />
      <div className="container-x relative text-center">
        <Reveal>
          <span className="mx-auto mb-6 grid size-16 place-items-center rounded-2xl border border-white/10 bg-ink-900/80 text-cyan-300">
            <SearchX size={28} aria-hidden />
          </span>
          <p className="eyebrow">Error 404</p>
          <h1 className="h-display mt-4 text-4xl sm:text-5xl lg:text-6xl">
            This page took a <span className="text-gradient">wrong turn.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            The page you&apos;re looking for doesn&apos;t exist or may have moved.
            {pathname && pathname !== '/' && (
              <>
                {' '}
                Nothing was found at <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-sm text-slate-300 break-all">{pathname}</code>.
              </>
            )}
          </p>
          <nav aria-label="Helpful links" className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink to="/">
              <House size={18} aria-hidden />
              Back to Home
            </ButtonLink>
            <ButtonLink to="/projects" variant="secondary">
              <FolderKanban size={18} aria-hidden />
              View Projects
            </ButtonLink>
            <ButtonLink to="/contact" variant="secondary">
              <Mail size={18} aria-hidden />
              Contact Me
            </ButtonLink>
          </nav>
        </Reveal>
      </div>
    </section>
  )
}
