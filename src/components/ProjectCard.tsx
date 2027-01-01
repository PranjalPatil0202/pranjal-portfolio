import { useId, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { Tilt } from './fx/Tilt'
import { ChevronDown } from 'lucide-react'
import type { Project } from '../data/types'
import { Reveal } from './ui/Reveal'
import { IllustrationNote, ProjectLinks } from './ProjectLinks'

interface Props {
  project: Project
  visual: ReactNode
  reverse?: boolean
  accent: 'brand' | 'ink'
}

/** Case-study layout with alternating image/text and an expandable architecture panel */
export function ProjectCard({ project, visual, reverse = false, accent }: Props) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const visualRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: visualRef, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [40, -40])

  return (
    <article id={project.id} aria-labelledby={`${project.id}-title`} className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
      <Reveal className={reverse ? 'lg:order-2' : ''}>
        <div ref={visualRef} className={`rounded-[1.75rem] p-3 sm:p-5 ${accent === 'ink' ? 'bg-ink/[0.03]' : 'bg-surface/70'}`}>
          <motion.div style={{ y }}>
            <Tilt max={6} className="rounded-2xl">
              {visual}
            </Tilt>
          </motion.div>
        </div>
        <IllustrationNote />
      </Reveal>

      <Reveal delay={0.08} className={reverse ? 'lg:order-1' : ''}>
        <span className="font-mono text-[0.8rem] font-semibold text-brand">{project.index}</span>
        <h3 id={`${project.id}-title`} className="mt-3 text-[1.9rem] leading-[1.1] font-extrabold sm:text-[2.3rem]">
          {project.name}
        </h3>
        <p className="mt-2 font-display font-semibold text-brand">{project.category}</p>
        <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-ink">
          <span className="font-semibold">Problem: </span>
          {project.problem}
        </p>

        <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
          {project.features.map((f) => (
            <li key={f} className="flex gap-2.5 text-[0.9rem] text-ink">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.stack.map((t) => (
            <li key={t} className="rounded-md bg-surface px-2.5 py-1 font-mono text-[0.74rem] text-brand">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6 overflow-hidden rounded-xl border border-line bg-white">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
            className="flex min-h-12 w-full items-center justify-between gap-3 px-4 text-left text-[0.92rem] font-semibold text-ink transition-colors hover:bg-bg-soft"
          >
            How the frontend and backend work together
            <ChevronDown size={18} className={`shrink-0 text-brand transition-transform duration-300 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id={panelId}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <ol className="space-y-3 border-t border-line px-4 py-4">
                  {project.architecture.map((a, i) => (
                    <li key={a.title} className="flex gap-3">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-surface font-mono text-[0.68rem] font-semibold text-brand">
                        {i + 1}
                      </span>
                      <p className="text-[0.88rem] leading-relaxed text-muted">
                        <span className="font-semibold text-ink">{a.title}. </span>
                        {a.body}
                      </p>
                    </li>
                  ))}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-7">
          <ProjectLinks links={project.links} name={project.name} />
        </div>
      </Reveal>
    </article>
  )
}
