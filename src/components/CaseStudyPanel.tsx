import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Building2, CheckCircle2, ShieldCheck, UserRound, X } from 'lucide-react'
import type { Project } from '../data/types'
import { setScrollLocked } from '../hooks/useSmoothScroll'
import { MatchingPipeline } from './visuals/MatchingPipeline'
import { ProjectLinks } from './ProjectLinks'

const CFN_ROLES = [
  { icon: UserRound, title: 'Candidate', body: 'Builds a profile, applies to jobs and chats with recruiters.' },
  { icon: Building2, title: 'Company admin', body: 'Posts jobs, reviews AI-ranked matches and manages billing.' },
  { icon: ShieldCheck, title: 'Super admin', body: 'Oversees tenants, subscription plans and the platform.' },
]

interface Props {
  project: Project | null
  onClose: () => void
}

/** Side panel with the full case study. Escape or the backdrop closes it; focus returns to the opener. */
export function CaseStudyPanel({ project, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const opener = useRef<Element | null>(null)
  const open = !!project

  useEffect(() => {
    if (!open) return
    opener.current = document.activeElement
    setScrollLocked(true)
    const t = setTimeout(() => closeRef.current?.focus(), 50)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', onKey)
      setScrollLocked(false)
      ;(opener.current as HTMLElement | null)?.focus?.()
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="fixed inset-0 z-[70]" initial={{ opacity: 1 }} exit={{ opacity: 1 }}>
          <motion.button
            type="button"
            aria-label="Close case study"
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
            data-lenis-prevent
            className="absolute inset-y-0 right-0 flex w-full max-w-[640px] flex-col overflow-y-auto overscroll-contain bg-white shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 32 }}
          >
            <header
              className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 sm:px-8"
              style={{ background: project.theme.bg, color: project.theme.tone === 'dark' ? '#fff' : '#0f172a' }}
            >
              <div>
                <p className="font-mono text-[0.72rem] tracking-[0.16em] uppercase opacity-80">
                  {project.index} · Case study
                </p>
                <h2 id="case-title" className="mt-1 text-[1.7rem] leading-tight font-extrabold !text-inherit">
                  {project.name}
                </h2>
                <p className="mt-1 text-[0.92rem] font-medium opacity-85">{project.category}</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/15 transition hover:bg-white/25"
              >
                <X size={20} />
              </button>
            </header>

            <div className="space-y-8 px-6 py-7 sm:px-8">
              <p className="text-[1.02rem] leading-relaxed text-muted">{project.summary}</p>

              <section>
                <h3 className="text-[1.05rem] font-bold">The problem</h3>
                <p className="mt-2 leading-relaxed text-ink">{project.problem}</p>
              </section>

              {project.id === 'call-for-naukri' && (
                <>
                  <section>
                    <h3 className="text-[1.05rem] font-bold">Three roles, one platform</h3>
                    <ul className="mt-3 grid gap-3 sm:grid-cols-3">
                      {CFN_ROLES.map(({ icon: Icon, title, body }) => (
                        <li key={title} className="rounded-xl border border-line bg-bg-soft p-4">
                          <Icon size={17} className="text-brand" aria-hidden="true" />
                          <p className="mt-2 font-semibold text-ink">{title}</p>
                          <p className="mt-1 text-[0.85rem] leading-relaxed text-muted">{body}</p>
                        </li>
                      ))}
                    </ul>
                  </section>
                  <MatchingPipeline />
                </>
              )}

              <section>
                <h3 className="text-[1.05rem] font-bold">How it fits together</h3>
                <ol className="mt-3 space-y-3">
                  {project.architecture.map((a, i) => (
                    <li key={a.title} className="flex gap-3">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-surface font-mono text-[0.68rem] font-semibold text-brand">
                        {i + 1}
                      </span>
                      <p className="text-[0.92rem] leading-relaxed text-muted">
                        <span className="font-semibold text-ink">{a.title}. </span>
                        {a.body}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>

              <section>
                <h3 className="text-[1.05rem] font-bold">Features</h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-[0.92rem] text-ink">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </section>

              {project.contributions && (
                <section className="rounded-2xl bg-gradient-to-br from-brand to-[#1e40af] p-6 text-white">
                  <h3 className="text-[1.05rem] font-bold !text-white">My contributions</h3>
                  <p className="mt-1 text-[0.84rem] text-white/80">
                    Python Developer Intern · Jun – Dec 2026 · Completed
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {project.contributions.map((c) => (
                      <li key={c} className="flex gap-2.5 text-[0.92rem] leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section>
                <h3 className="text-[1.05rem] font-bold">Stack</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((t) => (
                    <li key={t} className="rounded-md bg-surface px-2.5 py-1 font-mono text-[0.76rem] text-brand">
                      {t}
                    </li>
                  ))}
                </ul>
              </section>

              <div className="border-t border-line pt-6">
                <ProjectLinks links={project.links} name={project.name} />
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
