import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { Briefcase, MapPin, ShieldCheck } from 'lucide-react'
import { experience } from '../data/experience'
import { SectionHeading } from './ui/SectionHeading'
import { Reveal } from './ui/Reveal'
import { Slot } from './fx/Slot'
import { Tilt } from './fx/Tilt'

const ICONS = [Briefcase, ShieldCheck]

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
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
          {/* Track + line that draws itself as you scroll */}
          <li aria-hidden="true" className="absolute top-2 bottom-2 left-[21px] w-px bg-line sm:left-[23px]">
            <motion.div style={{ scaleY }} className="h-full w-full origin-top bg-gradient-to-b from-brand via-brand-2 to-accent" />
          </li>
          {experience.map((exp, i) => {
            const Icon = ICONS[i] ?? Briefcase
            const isCurrent = exp.period.includes('Present')
            return (
              <li key={exp.company} className="relative pl-14 sm:pl-16">
                <span
                  className={`absolute top-1 left-0 grid h-11 w-11 place-items-center rounded-xl border sm:h-12 sm:w-12 ${
                    isCurrent ? 'border-brand bg-brand text-white shadow-[0_8px_20px_-8px_rgb(37_99_235/0.7)]' : 'border-line bg-white text-brand'
                  }`}
                  aria-hidden="true"
                >
                  <Icon size={19} />
                </span>
                <Reveal delay={0.05 * i}>
                  <Tilt max={3} radius="rounded-2xl">
                  <article className="card p-6 sm:p-8">
                    <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-[1.2rem] font-bold sm:text-[1.35rem]">{exp.role}</h3>
                        <p className="mt-1 font-medium text-brand">{exp.company}</p>
                        {exp.location && (
                          <p className="mt-1 inline-flex items-center gap-1.5 text-[0.86rem] text-subtle">
                            <MapPin size={14} aria-hidden="true" />
                            {exp.location}
                          </p>
                        )}
                      </div>
                      <p
                        className={`inline-flex shrink-0 items-center gap-2 self-start rounded-full px-3 py-1 font-mono text-[0.76rem] ${
                          isCurrent ? 'bg-surface text-brand' : 'bg-bg-soft text-muted'
                        }`}
                      >
                        {isCurrent && <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />}
                        {exp.period}
                        {exp.status && (
                          <span className="ml-1 rounded-full bg-emerald-50 px-2 py-0.5 font-sans text-[0.7rem] font-semibold text-emerald-700">
                            {exp.status}
                          </span>
                        )}
                      </p>
                    </header>

                    <p className="mt-5 leading-relaxed text-muted">{exp.summary}</p>
                    <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {exp.points.map((p) => (
                        <li key={p} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-5" aria-label="Technologies">
                      {exp.tags.map((t) => (
                        <li key={t} className="rounded-md bg-surface px-2 py-0.5 font-mono text-[0.74rem] text-brand">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </article>
                  </Tilt>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
