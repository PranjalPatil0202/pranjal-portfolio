import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type Variants } from 'motion/react'
import { Briefcase, MapPin, ShieldCheck } from 'lucide-react'
import { experience } from '../data/experience'
import { SectionHeading } from './ui/SectionHeading'
import { Slot } from './fx/Slot'
import { Tilt } from './fx/Tilt'

const ICONS = [Briefcase, ShieldCheck]

/*
 * The timeline line draws itself as you scroll, led by a glowing dot.
 * When the dot reaches a job, its icon pops with a ripple and the card swings in,
 * then its points and tags appear one after another. Cards stay once shown.
 */

const card: Variants = {
  hide: { opacity: 0, x: 48, rotateY: -14, scale: 0.96 },
  show: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 110, damping: 16, when: 'beforeChildren', staggerChildren: 0.07 },
  },
}
const rise: Variants = {
  hide: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
}
const group: Variants = { hide: {}, show: { transition: { staggerChildren: 0.08 } } }
const pop: Variants = {
  hide: { opacity: 0, scale: 0.6 },
  show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 380, damping: 14 } },
}
// "Completed" lands like a stamp
const stamp: Variants = {
  hide: { opacity: 0, scale: 1.8, rotate: -12 },
  show: { opacity: 1, scale: 1, rotate: 0, transition: { type: 'spring', stiffness: 420, damping: 13, delay: 0.35 } },
}

export function Experience() {
  const reduced = useReducedMotion()
  const listRef = useRef<HTMLOListElement>(null)
  const itemRefs = useRef<(HTMLLIElement | null)[]>([])
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const headTop = useTransform(scaleY, (v) => `${Math.min(1, Math.max(0, v)) * 100}%`)
  const headOpacity = useTransform(scaleY, [0, 0.02, 0.97, 1], [0, 1, 1, 0])

  // Where each job's icon sits along the line (0..1)
  const marks = useRef<number[]>([])
  useLayoutEffect(() => {
    const measure = () => {
      const ol = listRef.current
      if (!ol) return
      const h = ol.offsetHeight || 1
      marks.current = itemRefs.current.map((li) => (li ? (li.offsetTop + 22) / h : 1))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  // How many jobs the line has reached (only grows)
  const [reached, setReached] = useState(reduced ? experience.length : 0)
  useMotionValueEvent(scaleY, 'change', (v) => {
    const n = marks.current.filter((m) => v >= m - 0.01).length
    setReached((r) => Math.max(r, n))
  })
  const shown = reduced ? experience.length : reached

  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-line bg-bg-soft py-24 sm:py-28">
      <div className="container-page">
        <div className="flex items-start justify-between gap-8">
          <SectionHeading
            id="experience-title"
            eyebrow="Experience"
            title="Where I've been building."
            description="Hands-on work on a production hiring platform, plus a cloud security virtual internship."
          />
          <Slot name="experience" color="#1d4ed8" className="mt-2 hidden h-28 w-28 shrink-0 lg:block" />
        </div>

        <ol ref={listRef} className="relative mt-14 space-y-6">
          {/* Track, the line that draws itself, and the glowing dot leading it */}
          <li aria-hidden="true" className="absolute top-2 bottom-2 left-[21px] w-px bg-line sm:left-[23px]">
            <motion.div style={{ scaleY }} className="h-full w-full origin-top bg-gradient-to-b from-brand via-brand-2 to-accent" />
            {!reduced && (
              <motion.span
                style={{ top: headTop, opacity: headOpacity }}
                className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand shadow-[0_0_0_4px_rgb(37_99_235/0.18),0_0_18px_4px_rgb(59_130_246/0.55)]"
              />
            )}
          </li>
          {experience.map((exp, i) => {
            const Icon = ICONS[i] ?? Briefcase
            const on = i < shown
            const state = on ? 'show' : 'hide'
            return (
              <li
                key={exp.company}
                ref={(el) => {
                  itemRefs.current[i] = el
                }}
                className="relative pl-14 sm:pl-16"
              >
                {/* Icon node: pops and fills with blue when the line arrives */}
                <span className="absolute top-1 left-0 h-11 w-11 sm:h-12 sm:w-12" aria-hidden="true">
                  {on && !reduced && (
                    <motion.span
                      initial={{ scale: 1, opacity: 0.55 }}
                      animate={{ scale: 2.2, opacity: 0 }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                      className="absolute inset-0 rounded-xl border-2 border-brand"
                    />
                  )}
                  <motion.span
                    animate={on ? { scale: [0.7, 1.22, 1] } : { scale: 0.85 }}
                    transition={{ duration: 0.55, times: [0, 0.55, 1] }}
                    className={`relative grid h-full w-full place-items-center rounded-xl border transition-colors duration-300 ${
                      on ? 'border-brand bg-brand text-white shadow-[0_8px_20px_-8px_rgb(37_99_235/0.7)]' : 'border-line bg-white text-subtle'
                    }`}
                  >
                    <Icon size={19} />
                  </motion.span>
                </span>

                <Tilt max={3} radius="rounded-2xl">
                  <motion.article variants={card} initial={reduced ? 'show' : 'hide'} animate={state} className="card p-6 sm:p-8">
                    <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <motion.div variants={rise}>
                        <h3 className="text-[1.2rem] font-bold sm:text-[1.35rem]">{exp.role}</h3>
                        <p className="mt-1 font-medium text-brand">{exp.company}</p>
                        {exp.location && (
                          <p className="mt-1 inline-flex items-center gap-1.5 text-[0.86rem] text-subtle">
                            <MapPin size={14} aria-hidden="true" />
                            {exp.location}
                          </p>
                        )}
                      </motion.div>
                      <motion.p
                        variants={pop}
                        className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-bg-soft px-3 py-1 font-mono text-[0.76rem] text-muted"
                      >
                        {exp.period}
                        {exp.status && (
                          <motion.span
                            variants={stamp}
                            className="ml-1 inline-block rounded-full bg-emerald-50 px-2 py-0.5 font-sans text-[0.7rem] font-semibold text-emerald-700"
                          >
                            {exp.status}
                          </motion.span>
                        )}
                      </motion.p>
                    </header>

                    <motion.p variants={rise} className="mt-5 leading-relaxed text-muted">
                      {exp.summary}
                    </motion.p>
                    <motion.ul variants={group} className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {exp.points.map((p) => (
                        <motion.li key={p} variants={rise} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink">
                          <motion.span variants={pop} className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                          {p}
                        </motion.li>
                      ))}
                    </motion.ul>
                    <motion.ul variants={group} className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-5" aria-label="Technologies">
                      {exp.tags.map((t) => (
                        <motion.li key={t} variants={pop} className="rounded-md bg-surface px-2 py-0.5 font-mono text-[0.74rem] text-brand">
                          {t}
                        </motion.li>
                      ))}
                    </motion.ul>
                  </motion.article>
                </Tilt>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
