import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ChevronLeft, ChevronRight, MousePointerClick, X } from 'lucide-react'
import { skillEvidence, skills } from '../data/skills'
import { projects } from '../data/projects'
import { SectionHeading } from './ui/SectionHeading'
import { SHOW_PROJECT } from './Projects'
import { Reveal } from './ui/Reveal'
import { Slot } from './fx/Slot'

const projectName = (id: string) => projects.find((p) => p.id === id)?.name ?? id

// One accent per category, all from the blue palette; used for the glow under the front card
const ACCENT = ['#2563eb', '#06b6d4', '#1d4ed8', '#0ea5e9', '#3b82f6', '#6366f1', '#0891b2']

const N = skills.length
const STEP = 360 / N
const mod = (n: number) => ((n % N) + N) % N

export function Skills() {
  const reduced = useReducedMotion()
  const [selected, setSelected] = useState<string | null>(null)
  const used = selected ? (skillEvidence[selected] ?? []) : []

  // `turn` keeps counting past N so the ring always takes the short way round
  const [turn, setTurn] = useState(0)
  const active = mod(turn)
  const go = (i: number) => {
    const diff = ((i - active + N + N / 2) % N) - N / 2
    setTurn((t) => t + Math.round(diff))
  }

  // Ring size follows the available width
  const stage = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(1000)
  useEffect(() => {
    const el = stage.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const cardW = Math.min(360, w * 0.8)
  const R = cardW / 2 / Math.tan(Math.PI / N) + 24

  // Swipe / drag to turn
  const drag = useRef<number | null>(null)

  return (
    <section id="skills" aria-labelledby="skills-title" className="overflow-hidden py-24 sm:py-28">
      <div className="container-page">
        <div className="flex items-start justify-between gap-8">
          <SectionHeading
            id="skills-title"
            eyebrow="Technical skills"
            title="The toolkit behind the work."
            description="Turn the ring to explore each area. Skills with a blue dot link to the projects that use them."
          />
          <Slot name="skills" color="#3b82f6" className="mt-2 hidden h-36 w-36 shrink-0 lg:block" />
        </div>

        {/* Category picker: every category is one click away */}
        <Reveal className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Skill categories">
          {skills.map((c, i) => (
            <button
              key={c.title}
              type="button"
              aria-pressed={i === active}
              onClick={() => go(i)}
              className={`min-h-10 rounded-full border px-4 text-[0.86rem] font-semibold transition ${
                i === active ? 'border-brand bg-brand text-white shadow-[0_8px_20px_-10px_rgb(37_99_235/0.8)]' : 'border-line bg-white text-muted hover:border-brand/40 hover:text-brand'
              }`}
            >
              {c.title}
            </button>
          ))}
        </Reveal>

        {/* The 3D ring */}
        <div
          ref={stage}
          role="region"
          aria-roledescription="carousel"
          aria-label="Skills by category"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') setTurn((t) => t + 1)
            if (e.key === 'ArrowLeft') setTurn((t) => t - 1)
          }}
          onPointerDown={(e) => (drag.current = e.clientX)}
          onPointerUp={(e) => {
            if (drag.current === null) return
            const dx = e.clientX - drag.current
            drag.current = null
            if (Math.abs(dx) > 50) setTurn((t) => t + (dx < 0 ? 1 : -1))
          }}
          className="relative mt-8 h-[400px] touch-pan-y select-none focus-visible:outline-offset-8 sm:h-[330px]"
        >
          {/* Coloured glow pool under the front card */}
          <motion.div
            aria-hidden="true"
            animate={{ backgroundColor: ACCENT[active] }}
            transition={{ duration: 0.6 }}
            className="absolute bottom-[-30px] left-1/2 h-16 w-[min(440px,80%)] -translate-x-1/2 rounded-[50%] opacity-40 blur-2xl"
          />
          {/* Side cards fade out toward the edges (mask sits on the perspective layer, not the 3D ring, so depth is kept) */}
          <div className="absolute inset-0 [mask-image:linear-gradient(90deg,transparent_4%,rgb(0_0_0/0.35)_22%,black_38%,black_62%,rgb(0_0_0/0.35)_78%,transparent_96%)] [perspective:1600px]">
          <motion.div
            className="preserve-3d absolute inset-0"
            style={{ z: -R }}
            animate={{ rotateY: -turn * STEP }}
            transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 70, damping: 16 }}
          >
            {skills.map((cat, i) => {
              const Icon = cat.icon
              // angle of this card relative to the front, in -180..180
              const rel = ((((i - turn) * STEP) % 360) + 540) % 360 - 180
              const front = i === active
              const visible = Math.abs(rel) < STEP * 1.6
              return (
                <article
                  key={cat.title}
                  aria-hidden={!front}
                  onClick={() => !front && go(i)}
                  style={{
                    width: cardW,
                    marginLeft: -cardW / 2,
                    transform: `rotateY(${i * STEP}deg) translateZ(${R}px)`,
                    opacity: visible ? 1 : 0,
                  }}
                  className={`backface-hidden absolute top-0 left-1/2 flex h-full flex-col rounded-3xl border bg-white p-6 transition-[opacity,box-shadow] duration-500 sm:p-7 ${
                    front ? 'border-brand/25 shadow-lift' : 'cursor-pointer border-line shadow-soft'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl text-white" style={{ backgroundColor: ACCENT[i] }}>
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[0.75rem] text-subtle">
                      {String(i + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[1.35rem] font-bold">{cat.title}</h3>
                  <p className="text-[0.86rem] text-subtle">{cat.blurb}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {cat.skills.map((s) => {
                      const linked = !!skillEvidence[s]
                      const isSel = selected === s
                      const base = 'rounded-lg border px-2.5 py-1 text-[0.84rem] font-medium transition-colors duration-200'
                      return (
                        <li key={s}>
                          {linked ? (
                            <button
                              type="button"
                              tabIndex={front ? 0 : -1}
                              aria-pressed={isSel}
                              onClick={(e) => {
                                e.stopPropagation()
                                setSelected(isSel ? null : s)
                              }}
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
                </article>
              )
            })}
          </motion.div>
          </div>

          <button
            type="button"
            onClick={() => setTurn((t) => t - 1)}
            aria-label="Previous category"
            className="absolute top-1/2 left-0 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-white/90 text-ink shadow-soft backdrop-blur transition hover:border-brand/40 hover:text-brand sm:left-2"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => setTurn((t) => t + 1)}
            aria-label="Next category"
            className="absolute top-1/2 right-0 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-white/90 text-ink shadow-soft backdrop-blur transition hover:border-brand/40 hover:text-brand sm:right-2"
          >
            <ChevronRight size={20} />
          </button>
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {skills[active].title}, {active + 1} of {N}
        </p>

        {/* Evidence bar */}
        <div className="sticky bottom-4 z-20 mt-12" aria-live="polite">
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
                <MousePointerClick size={15} aria-hidden="true" /> Drag, use the arrows or pick a category
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* For quick skimming: every skill as plain text */}
        <details className="group mt-8 rounded-2xl border border-line bg-white open:shadow-soft">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-5 text-[0.92rem] font-semibold text-ink">
            See all skills as a list
            <ChevronRight size={18} className="text-subtle transition-transform group-open:rotate-90" aria-hidden="true" />
          </summary>
          <dl className="grid gap-x-8 gap-y-4 border-t border-line px-5 py-5 sm:grid-cols-2">
            {skills.map((c) => (
              <div key={c.title}>
                <dt className="text-[0.82rem] font-semibold text-brand">{c.title}</dt>
                <dd className="mt-0.5 text-[0.92rem] text-muted">{c.skills.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </section>
  )
}
