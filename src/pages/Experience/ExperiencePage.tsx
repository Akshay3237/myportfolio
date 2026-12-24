import { ArrowRight, Briefcase, Calendar, Cloud, Database, ExternalLink, GraduationCap, Layers, MapPin, Server, ShieldCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { experience } from '../../data/experience'
import { personal } from '../../data/personal'
import { metaForPath } from '../../data/seo'
import { usePageMeta } from '../../hooks/usePageMeta'
import { ButtonLink, GlowCard, PageHero, Reveal, SectionHeading, Tag } from '../../components/common/ui'

/** Only technologies evidenced in the data files. */
const skillGroups: { title: string; icon: LucideIcon; items: string[] }[] = [
  { title: 'Frontend & Mobile', icon: Layers, items: ['React', 'TypeScript', 'Flutter', 'Dart'] },
  { title: 'Backend', icon: Server, items: ['Java', 'Spring Boot', 'Python', 'REST APIs', 'JWT / OAuth2'] },
  { title: 'Data & Messaging', icon: Database, items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Kafka'] },
  { title: 'Cloud & DevOps', icon: Cloud, items: ['Docker', 'AWS EC2'] },
]

export default function ExperiencePage() {
  const meta = metaForPath('/experience')
  usePageMeta(meta.title, meta.description)
  const edu = personal.education

  return (
    <>
      <PageHero
        eyebrow="Experience"
        title={
          <>
            Building fintech products <span className="text-gradient">in production.</span>
          </>
        }
        intro="Professional software engineering across mobile, web and backend — shipping personal finance and payments applications where reliability and data accuracy matter."
      />

      {/* Professional experience */}
      <section className="pb-20 sm:pb-28" aria-labelledby="work-heading">
        <div className="container-x">
          <h2 id="work-heading" className="sr-only">
            Professional experience
          </h2>

          <div className="space-y-16">
            {experience.map((job) => (
              <div key={job.company} className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
                {/* Company card */}
                <Reveal className="lg:sticky lg:top-28 lg:self-start">
                  <GlowCard as="article" className="p-6 sm:p-8">
                    <div className="flex items-start gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                        <Briefcase size={22} aria-hidden />
                      </span>
                      <div className="min-w-0">
                        <h3 className="h-display text-2xl">{job.company}</h3>
                        <p className="mt-1 font-medium text-slate-300">{job.role}</p>
                      </div>
                    </div>

                    <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
                      <div className="flex items-center gap-2">
                        <dt>
                          <Calendar size={15} aria-hidden />
                          <span className="sr-only">Duration</span>
                        </dt>
                        <dd>{job.period}</dd>
                      </div>
                      <div className="flex items-center gap-2">
                        <dt>
                          <MapPin size={15} aria-hidden />
                          <span className="sr-only">Location</span>
                        </dt>
                        <dd>{job.location}</dd>
                      </div>
                    </dl>

                    <p className="mt-6 leading-relaxed text-slate-400">{job.summary}</p>

                    <a
                      href={job.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-1.5 rounded text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                    >
                      Visit {job.company}
                      <ExternalLink size={14} aria-hidden />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>

                    <p className="mt-8 flex gap-2.5 border-t border-white/[0.06] pt-6 text-xs leading-relaxed text-slate-500">
                      <ShieldCheck size={16} className="shrink-0 text-slate-400" aria-hidden />
                      Employer projects are described at a high level. No confidential information or internal code is shared.
                    </p>
                  </GlowCard>
                </Reveal>

                {/* Project timeline */}
                <div>
                  <Reveal>
                    <p className="eyebrow mb-6">Projects at {job.company}</p>
                  </Reveal>
                  <ol className="relative space-y-6 border-l border-white/10 pl-8 sm:pl-10">
                    {job.projects.map((p, i) => (
                      <li key={p.name} className="relative">
                        <span
                          className="absolute top-7 -left-[calc(2rem+5px)] h-2.5 w-2.5 rounded-full bg-gradient-to-br from-cyan-300 to-violet-400 ring-4 ring-ink-950 sm:-left-[calc(2.5rem+5px)]"
                          aria-hidden
                        />
                        <Reveal delay={Math.min(i * 0.08, 0.24)}>
                          <GlowCard as="article" className="p-6 sm:p-7">
                            <p className="font-mono text-[11px] tracking-wider text-cyan-300/90 uppercase">{p.type}</p>
                            <h3 className="h-display mt-2 text-xl sm:text-2xl">{p.name}</h3>
                            <p className="mt-3 leading-relaxed text-slate-400">{p.summary}</p>
                            {p.contributions.length > 0 && (
                              <>
                                <h4 className="mt-5 text-xs font-semibold tracking-wider text-slate-500 uppercase">Contributions</h4>
                                <ul className="mt-3 space-y-2">
                                  {p.contributions.map((c) => (
                                    <li key={c} className="flex gap-3 text-sm text-slate-300">
                                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-300" aria-hidden />
                                      <span className="leading-relaxed">{c}</span>
                                    </li>
                                  ))}
                                </ul>
                              </>
                            )}
                            {p.technologies.length > 0 && (
                              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${p.name} technologies`}>
                                {p.technologies.map((t) => (
                                  <li key={t}>
                                    <Tag>{t}</Tag>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </GlowCard>
                        </Reveal>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section border-t border-white/[0.05]" aria-label="Skills overview">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Toolkit"
              title="Skills overview"
              intro="The technologies I use across professional and independent work — from user interfaces to data and infrastructure."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((g, i) => (
              <Reveal key={g.title} delay={Math.min(i * 0.06, 0.24)} className="h-full">
                <GlowCard className="h-full p-6">
                  <g.icon size={22} className="text-cyan-300" aria-hidden />
                  <h3 className="h-display mt-4 text-lg">{g.title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {g.items.map((s) => (
                      <li key={s}>
                        <Tag>{s}</Tag>
                      </li>
                    ))}
                  </ul>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="pb-20 sm:pb-28" aria-labelledby="edu-heading">
        <div className="container-x">
          <Reveal>
            <h2 id="edu-heading" className="eyebrow mb-4">
              Education
            </h2>
            <div className="glass flex flex-col gap-5 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300">
                  <GraduationCap size={20} aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">{edu.degree}</h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {edu.school} · {edu.city}
                  </p>
                </div>
              </div>
              <dl className="flex gap-6 text-sm sm:text-right">
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">Years</dt>
                  <dd className="mt-1 text-slate-300">{edu.years}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">CPI</dt>
                  <dd className="mt-1 text-slate-300">{edu.cpi}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 sm:pb-32">
        <div className="container-x">
          <Reveal>
            <div className="glass relative overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
              <div
                className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[560px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-600/15 to-violet-600/20 blur-3xl"
                aria-hidden
              />
              <div className="relative">
                <h2 className="h-display text-3xl sm:text-4xl">Bring production experience to your product.</h2>
                <p className="mx-auto mt-4 max-w-xl text-slate-400">
                  Whether it's a new build, a feature sprint or a stubborn bug, I'm happy to talk through what you need.
                </p>
                <div className="mt-8 flex justify-center">
                  <ButtonLink to="/contact">
                    Get in touch <ArrowRight size={16} aria-hidden />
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
