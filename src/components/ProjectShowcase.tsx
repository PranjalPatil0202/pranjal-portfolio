import { CheckCircle2, Building2, ShieldCheck, UserRound } from 'lucide-react'
import type { Project } from '../data/types'
import { Reveal } from './ui/Reveal'
import { Tilt } from './fx/Tilt'
import { DashboardMockup } from './visuals/DashboardMockup'
import { MatchingPipeline } from './visuals/MatchingPipeline'
import { IllustrationNote, ProjectLinks } from './ProjectLinks'

const ROLES = [
  { icon: UserRound, title: 'Candidate', body: 'Builds a profile, applies to jobs and chats with recruiters.' },
  { icon: Building2, title: 'Company admin', body: 'Posts jobs, reviews AI-ranked matches and manages billing.' },
  { icon: ShieldCheck, title: 'Super admin', body: 'Oversees tenants, subscription plans and the platform.' },
]

/** Flagship, full-width case study for Call For Naukri */
export function ProjectShowcase({ project }: { project: Project }) {
  return (
    <article
      id={project.id}
      aria-labelledby={`${project.id}-title`}
      className="relative overflow-hidden rounded-[2rem] border border-line bg-white bg-gradient-to-b from-surface via-white to-white p-5 shadow-soft sm:p-10 lg:p-12"
    >
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-80 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-12">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[0.8rem] font-semibold text-brand">{project.index}</span>
            <span className="rounded-full bg-brand px-2.5 py-0.5 text-[0.7rem] font-semibold tracking-wide text-white uppercase">
              Flagship · Internship work
            </span>
          </div>
          <h3 id={`${project.id}-title`} className="mt-4 text-[2.2rem] leading-[1.05] font-extrabold sm:text-[2.9rem]">
            {project.name}
          </h3>
          <p className="mt-2 font-display font-semibold text-brand">{project.category}</p>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-muted">{project.summary}</p>

          <div className="mt-6 rounded-xl border-l-2 border-brand bg-white/80 py-3 pr-4 pl-4">
            <p className="font-mono text-[0.68rem] tracking-[0.14em] text-subtle uppercase">The problem</p>
            <p className="mt-1 text-[0.95rem] leading-relaxed text-ink">{project.problem}</p>
          </div>

          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.stack.map((t) => (
              <li key={t} className="rounded-md border border-line bg-white px-2.5 py-1 font-mono text-[0.74rem] text-ink">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <ProjectLinks links={project.links} name={project.name} />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Tilt max={7} className="rounded-2xl">
            <DashboardMockup />
          </Tilt>
          <IllustrationNote />
        </Reveal>
      </div>

      {/* Roles */}
      <div className="relative mt-14 grid gap-4 md:grid-cols-3">
        {ROLES.map((r, i) => {
          const Icon = r.icon
          return (
            <Reveal key={r.title} delay={0.05 * i} className="card p-5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-surface text-brand">
                <Icon size={17} aria-hidden="true" />
              </span>
              <p className="mt-3 font-display font-bold text-ink">{r.title}</p>
              <p className="mt-1 text-[0.9rem] leading-relaxed text-muted">{r.body}</p>
            </Reveal>
          )
        })}
      </div>

      {/* Pipeline */}
      <Reveal className="relative mt-6">
        <MatchingPipeline />
      </Reveal>

      {/* Architecture + features + contributions */}
      <div className="relative mt-6 grid gap-6 lg:grid-cols-3">
        <Reveal className="card p-6 lg:col-span-1">
          <h4 className="text-[1.05rem] font-bold">How it fits together</h4>
          <ol className="mt-4 space-y-4">
            {project.architecture.map((a, i) => (
              <li key={a.title} className="flex gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-surface font-mono text-[0.68rem] font-semibold text-brand">
                  {i + 1}
                </span>
                <div>
                  <p className="text-[0.92rem] font-semibold text-ink">{a.title}</p>
                  <p className="mt-0.5 text-[0.86rem] leading-relaxed text-muted">{a.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.05} className="card p-6">
          <h4 className="text-[1.05rem] font-bold">Platform features</h4>
          <ul className="mt-4 space-y-2.5">
            {project.features.map((f) => (
              <li key={f} className="flex gap-2.5 text-[0.9rem] text-ink">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </Reveal>

        {project.contributions && (
          <Reveal delay={0.1} className="rounded-2xl bg-gradient-to-br from-brand to-[#1e40af] p-6 text-white shadow-lift">
            <h4 className="text-[1.05rem] font-bold !text-white">My contributions</h4>
            <p className="mt-1 text-[0.82rem] text-white/75">As a Python Developer Intern, Jun – Dec 2026</p>
            <ul className="mt-4 space-y-2.5">
              {project.contributions.map((c) => (
                <li key={c} className="flex gap-2.5 text-[0.9rem] leading-relaxed text-white/95">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </article>
  )
}
