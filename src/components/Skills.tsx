import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, MousePointerClick, X } from 'lucide-react'
import { skillEvidence, skills } from '../data/skills'
import { projects } from '../data/projects'
import { SectionHeading } from './ui/SectionHeading'
import { SHOW_PROJECT } from './Projects'
import { Reveal } from './ui/Reveal'

// Layout: larger categories get wider cards so the grid fills evenly.
const SPAN: Record<string, string> = {
  Backend: 'lg:col-span-2',
  'AI / ML': 'lg:col-span-2',
  'Tools & Fundamentals': 'sm:col-span-2 lg:col-span-4',
}

const projectName = (id: string) => projects.find((p) => p.id === id)?.name ?? id

export function Skills() {
  const [selected, setSelected] = useState<string | null>(null)
  const used = selected ? (skillEvidence[selected] ?? []) : []

  return (
    <section id="skills" aria-labelledby="skills-title" className="py-24 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="skills-title"
          eyebrow="Technical skills"
          title="The toolkit behind the work."
          description="Pick a highlighted skill to see which of my projects use it."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((cat, i) => {
            const Icon = cat.icon
            const active = selected ? cat.skills.includes(selected) : false
            return (
              <Reveal key={cat.title} delay={0.04 * i} className={SPAN[cat.title] ?? ''}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  className={`group card relative h-full overflow-hidden p-6 transition-shadow duration-300 hover:shadow-lift ${
                    active ? 'ring-2 ring-brand/30' : ''
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgb(59_130_246/0.14),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="relative flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-surface text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[1.02rem] font-bold">{cat.title}</h3>
                      <p className="text-[0.8rem] text-subtle">{cat.blurb}</p>
                    </div>
                  </div>
                  <ul className="relative mt-5 flex flex-wrap gap-2">
                    {cat.skills.map((s) => {
                      const linked = !!skillEvidence[s]
                      const isSel = selected === s
                      const base = 'rounded-lg border px-2.5 py-1 text-[0.84rem] font-medium transition-colors duration-200'
                      return (
                        <li key={s}>
                          {linked ? (
                            <button
                              type="button"
                              aria-pressed={isSel}
                              onClick={() => setSelected(isSel ? null : s)}
                              className={`${base} inline-flex items-center gap-1.5 ${
                                isSel
                                  ? 'border-brand bg-brand text-white'
                                  : 'border-line bg-bg-soft text-ink hover:border-brand/40 hover:bg-surface hover:text-brand'
                              }`}
                            >
                              <span className={`h-1.5 w-1.5 rounded-full ${isSel ? 'bg-white' : 'bg-brand'}`} aria-hidden="true" />
                              {s}
                            </button>
                          ) : (
                            <span className={`${base} block border-line bg-bg-soft text-muted`}>{s}</span>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </motion.article>
              </Reveal>
            )
          })}
        </div>

        {/* Evidence bar */}
        <div className="sticky bottom-4 z-20 mt-6" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            {selected ? (
              <motion.div
                key={selected}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-3 rounded-2xl border border-brand/20 bg-white/95 p-4 shadow-lift backdrop-blur sm:flex-row sm:items-center"
              >
                <p className="text-[0.92rem] text-muted">
                  <span className="font-semibold text-ink">{selected}</span> is used in
                </p>
                <ul className="flex flex-1 flex-wrap gap-2">
                  {used.map((id) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        onClick={() => window.dispatchEvent(new CustomEvent(SHOW_PROJECT, { detail: id }))}
                        className="group inline-flex min-h-9 items-center gap-1.5 rounded-full bg-surface px-3.5 text-[0.85rem] font-semibold text-brand transition hover:bg-brand hover:text-white"
                      >
                        {projectName(id)}
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Clear selected skill"
                  className="grid h-9 w-9 shrink-0 place-items-center self-end rounded-lg text-subtle hover:bg-bg-soft hover:text-ink sm:self-auto"
                >
                  <X size={16} />
                </button>
              </motion.div>
            ) : (
              <motion.p
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center gap-2 text-[0.85rem] text-subtle"
              >
                <MousePointerClick size={15} aria-hidden="true" /> Skills with a blue dot link to real projects
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
