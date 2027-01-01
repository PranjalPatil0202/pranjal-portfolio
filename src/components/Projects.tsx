import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react'
import { projects } from '../data/projects'
import type { Project } from '../data/types'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { scrollToY } from '../hooks/useSmoothScroll'
import { SectionHeading } from './ui/SectionHeading'
import { GithubIcon } from './ui/BrandIcons'
import { CaseStudyPanel } from './CaseStudyPanel'
import { DashboardMockup } from './visuals/DashboardMockup'
import { ResumeVisual } from './visuals/ResumeVisual'
import { ModerationVisual } from './visuals/ModerationVisual'

const VISUAL: Record<string, ReactNode> = {
  'call-for-naukri': <DashboardMockup />,
  resumeiq: <ResumeVisual />,
  toxicshield: <ModerationVisual />,
}

const N = projects.length
const STEP_VH = 80 // scroll distance per project while pinned
const ease = [0.22, 1, 0.36, 1] as const

/** Lets other sections (e.g. the skills links) ask the showcase to show a project. */
export const SHOW_PROJECT = 'show-project'

export function Projects() {
  const desktop = useMediaQuery('(min-width: 1024px)')
  const reduced = useReducedMotion() ?? false
  const pinned = desktop && !reduced

  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const [openId, setOpenId] = useState<string | null>(null)
  const indexRef = useRef(0)
  const trackRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const inView = useInView(stageRef, { amount: 0.55 })

  const select = useCallback((i: number) => {
    const next = ((i % N) + N) % N
    if (next === indexRef.current) return
    setDir(next > indexRef.current ? 1 : -1)
    indexRef.current = next
    setIndex(next)
  }, [])

  // Pinned mode: the scroll position inside the track picks the project
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (pinned) select(Math.min(N - 1, Math.max(0, Math.floor(v * N))))
  })

  const go = useCallback(
    (i: number) => {
      const target = Math.min(N - 1, Math.max(0, i))
      if (pinned && trackRef.current) {
        const top = trackRef.current.getBoundingClientRect().top + window.scrollY
        const dist = trackRef.current.offsetHeight - window.innerHeight
        scrollToY(top + ((target + 0.5) / N) * dist)
      } else select(target)
    },
    [pinned, select],
  )

  // Keyboard arrows while the showcase is on screen
  useEffect(() => {
    if (!inView || openId) return
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest('input,textarea')) return
      if (e.key === 'ArrowRight') go(indexRef.current + 1)
      if (e.key === 'ArrowLeft') go(indexRef.current - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [inView, go, openId])

  // Skills "used in" links: show that project when the showcase is not pinned
  useEffect(() => {
    const on = (e: Event) => {
      const i = projects.findIndex((p) => p.id === (e as CustomEvent<string>).detail)
      if (i >= 0 && !pinned) select(i)
    }
    window.addEventListener(SHOW_PROJECT, on)
    return () => window.removeEventListener(SHOW_PROJECT, on)
  }, [pinned, select])

  const skipPast = () => {
    const el = document.getElementById('achievements')
    if (el) scrollToY(el.getBoundingClientRect().top + window.scrollY - 72)
  }

  const open = projects.find((p) => p.id === openId) ?? null

  return (
    <section id="projects" aria-labelledby="projects-title" className="pt-24 pb-20 sm:pt-28 sm:pb-24">
      <div className="container-page pb-12">
        <SectionHeading
          id="projects-title"
          eyebrow="Featured projects"
          title="Selected work."
          description="A production hiring platform from my internship, and two AI projects I built end to end."
        />
      </div>

      <div
        ref={trackRef}
        className="relative"
        style={pinned ? { height: `calc(${N * STEP_VH}vh + 100vh)` } : undefined}
      >
        {/* Anchors so links like #resumeiq land on the right project */}
        {projects.map((p, i) => (
          <div
            key={p.id}
            id={p.id}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 h-px w-px"
            style={{ top: pinned ? `calc(${i * STEP_VH}vh + ${STEP_VH / 2}vh)` : 0 }}
          />
        ))}

        <div ref={stageRef} className={pinned ? 'sticky top-0 h-screen' : 'relative'}>
          <Stage
            project={projects[index]}
            index={index}
            dir={dir}
            pinned={pinned}
            reduced={reduced}
            onPrev={() => go(index - 1)}
            onNext={() => go(index + 1)}
            onSwipe={(d) => select(indexRef.current + d)}
            onOpen={() => setOpenId(projects[index].id)}
            onSkip={skipPast}
          />
        </div>
      </div>

      <CaseStudyPanel project={open} onClose={() => setOpenId(null)} />
    </section>
  )
}

interface StageProps {
  project: Project
  index: number
  dir: number
  pinned: boolean
  reduced: boolean
  onPrev: () => void
  onNext: () => void
  onSwipe: (d: number) => void
  onOpen: () => void
  onSkip: () => void
}

function Stage({ project, index, dir, pinned, reduced, onPrev, onNext, onSwipe, onOpen, onSkip }: StageProps) {
  const dark = project.theme.tone === 'dark'
  const fg = dark ? '#ffffff' : '#0f172a'
  const fgSoft = dark ? 'rgb(255 255 255 / 0.84)' : 'rgb(15 23 42 / 0.8)'
  const swipe = useRef<{ x: number; y: number; id: number } | null>(null)

  const onPointerDown = (e: React.PointerEvent) => {
    if (pinned || (e.target as HTMLElement).closest('a,button')) return
    swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId }
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const s = swipe.current
    swipe.current = null
    if (!s || s.id !== e.pointerId) return
    const dx = e.clientX - s.x
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(e.clientY - s.y) * 1.2) onSwipe(dx < 0 ? 1 : -1)
  }

  const from = dir > 0 ? '100% 55%' : '0% 55%'
  const t = reduced ? { duration: 0 } : undefined

  return (
    <div className={`container-page ${pinned ? 'h-full pt-[84px] pb-5' : 'pb-4'}`}>
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      className={`relative isolate overflow-hidden rounded-[2rem] border border-line shadow-lift ${pinned ? 'h-full' : 'touch-pan-y'}`}
      style={{ color: fg, transition: 'color .5s' }}
    >
      {/* Colour wipe: the new colour opens as a circle from the side you moved towards */}
      <AnimatePresence initial={false}>
        <motion.div
          key={project.id}
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{ background: project.theme.bg }}
          initial={{ clipPath: `circle(0% at ${from})` }}
          animate={{ clipPath: `circle(150% at ${from})` }}
          exit={{ opacity: 0, transition: { delay: reduced ? 0 : 0.95, duration: 0 } }}
          transition={t ?? { duration: 0.95, ease: [0.65, 0, 0.35, 1] }}
        />
      </AnimatePresence>

      {/* Subtle grid + giant faint name */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12] [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_70%_50%,black,transparent_70%)]"
      />
      <AnimatePresence initial={false}>
        <motion.p
          key={project.id + '-word'}
          aria-hidden="true"
          className="pointer-events-none absolute right-[-1vw] bottom-[6%] -z-10 font-display text-[19vw] leading-none font-extrabold tracking-[-0.05em] whitespace-nowrap opacity-[0.07] lg:bottom-[10%] lg:text-[11vw]"
          initial={{ x: reduced ? 0 : dir * 120, opacity: 0 }}
          animate={{ x: 0, opacity: 0.07 }}
          exit={{ x: reduced ? 0 : -dir * 80, opacity: 0 }}
          transition={t ?? { duration: 1.1, ease }}
        >
          {project.name}
        </motion.p>
      </AnimatePresence>

      <div className={`relative flex h-full flex-col px-5 sm:px-10 lg:px-12 ${pinned ? 'pt-9 pb-6' : 'py-10'}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={project.id}
            className="grid flex-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14"
            initial="enter"
            animate="show"
            exit="leave"
          >
            <div>
              <motion.p
                variants={fade(reduced, 0.35)}
                className="inline-flex items-center gap-2 font-mono text-[0.72rem] font-medium tracking-[0.16em] uppercase"
                style={{ color: dark ? project.theme.accent : '#2563eb' }}
              >
                <span className="h-px w-6 bg-current" aria-hidden="true" />
                {project.index} — {project.category}
              </motion.p>

              <h3 className="mt-5 font-display text-[2.4rem] leading-[1.02] font-extrabold tracking-[-0.03em] !text-inherit sm:text-[3.2rem] xl:text-[3.7rem]">
                <Line reduced={reduced} delay={0.05}>
                  {project.name}
                </Line>
                <Line reduced={reduced} delay={0.14} style={{ color: project.theme.accent }}>
                  {project.tagline}
                </Line>
              </h3>

              <motion.p variants={fade(reduced, 0.4)} className="mt-5 max-w-lg text-[1.02rem] leading-relaxed" style={{ color: fgSoft }}>
                {project.summary}
              </motion.p>

              <motion.ul variants={fade(reduced, 0.48)} className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
                {project.stack.slice(0, 6).map((s) => (
                  <li
                    key={s}
                    className="rounded-md px-2.5 py-1 font-mono text-[0.74rem]"
                    style={{ background: dark ? 'rgb(255 255 255 / 0.12)' : 'rgb(15 23 42 / 0.07)' }}
                  >
                    {s}
                  </li>
                ))}
              </motion.ul>

              <motion.div variants={fade(reduced, 0.56)} className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpen}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl px-5 text-[0.95rem] font-semibold transition hover:-translate-y-0.5"
                  style={dark ? { background: '#fff', color: '#0f172a' } : { background: '#0f172a', color: '#fff' }}
                >
                  <BookOpen size={17} aria-hidden="true" /> View case study
                </button>
                {project.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${l.kind === 'live' ? 'Live site' : 'Source code'}: ${project.name} (opens in new tab)`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border px-5 text-[0.95rem] font-semibold transition hover:-translate-y-0.5"
                    style={{ borderColor: dark ? 'rgb(255 255 255 / 0.35)' : 'rgb(15 23 42 / 0.25)' }}
                  >
                    {l.kind === 'github' ? <GithubIcon className="h-4 w-4" /> : null}
                    {l.kind === 'live' ? 'Live' : 'Source'}
                    {l.kind === 'live' && <ArrowUpRight size={16} aria-hidden="true" />}
                  </a>
                ))}
              </motion.div>
            </div>

            <motion.div
              variants={{
                enter: reduced ? { opacity: 0 } : { opacity: 0, x: dir * 90, filter: 'blur(10px)', scale: 0.97 },
                show: { opacity: 1, x: 0, filter: 'blur(0px)', scale: 1, transition: { duration: reduced ? 0 : 0.9, delay: reduced ? 0 : 0.2, ease } },
                leave: reduced ? { opacity: 0 } : { opacity: 0, x: -dir * 70, filter: 'blur(8px)', transition: { duration: 0.35, ease: [0.55, 0, 1, 0.45] } },
              }}
              className="relative mx-auto w-full max-w-[560px]"
            >
              {/* Clicking the illustration also opens the case study (the button above is the keyboard route) */}
              <div
                data-cursor="view"
                onClick={onOpen}
                className="cursor-pointer rounded-[1.6rem] p-3 transition-transform duration-300 hover:scale-[1.01] sm:p-4"
                style={{ background: dark ? 'rgb(255 255 255 / 0.08)' : 'rgb(255 255 255 / 0.55)' }}
              >
                {VISUAL[project.id]}
              </div>
              <p className="mt-2.5 text-right font-mono text-[0.68rem]" style={{ color: fgSoft }}>
                Illustration · sample data
              </p>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Footer: counter, arrows, skip */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <p className="font-mono text-[0.85rem] tracking-[0.08em]" aria-live="polite">
            <span className="font-display text-[1.6rem] font-extrabold tracking-normal">{project.index}</span>
            <span style={{ color: fgSoft }}> / 0{N}</span>
            <span className="sr-only">: {project.name}</span>
          </p>
          <div className="flex items-center gap-2">
            {projects.map((p, i) => (
              <span
                key={p.id}
                aria-hidden="true"
                className="h-1.5 rounded-full transition-all duration-500"
                style={{ width: i === index ? 28 : 8, background: fg, opacity: i === index ? 1 : 0.35 }}
              />
            ))}
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onPrev}
              disabled={index === 0}
              aria-label="Previous project"
              className="grid h-11 w-11 place-items-center rounded-xl transition hover:bg-white/10 disabled:opacity-30"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={index === N - 1}
              aria-label="Next project"
              className="grid h-11 w-11 place-items-center rounded-xl transition hover:bg-white/10 disabled:opacity-30"
            >
              <ArrowRight size={20} />
            </button>
            {pinned && (
              <button
                type="button"
                onClick={onSkip}
                className="ml-3 hidden min-h-11 items-center gap-1.5 rounded-xl px-3 font-mono text-[0.74rem] tracking-[0.14em] uppercase transition hover:bg-white/10 sm:inline-flex"
              >
                Skip projects <ArrowDown size={14} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

/** One headline line that slides up from behind a mask. */
function Line({ children, delay, reduced, style }: { children: ReactNode; delay: number; reduced: boolean; style?: React.CSSProperties }) {
  return (
    <span className="block overflow-hidden pb-[0.1em]">
      <motion.span
        className="block"
        style={style}
        variants={{
          enter: { y: reduced ? 0 : '110%', opacity: reduced ? 0 : 1 },
          show: { y: '0%', opacity: 1, transition: { duration: reduced ? 0 : 0.8, delay: reduced ? 0 : delay + 0.15, ease } },
          leave: { y: reduced ? 0 : '-110%', opacity: reduced ? 0 : 1, transition: { duration: 0.32, ease: [0.55, 0, 1, 0.45] } },
        }}
      >
        {children}
      </motion.span>
    </span>
  )
}

const fade = (reduced: boolean, delay: number) => ({
  enter: { opacity: 0, y: reduced ? 0 : 14 },
  show: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.6, delay: reduced ? 0 : delay, ease } },
  leave: { opacity: 0, transition: { duration: 0.2 } },
})
