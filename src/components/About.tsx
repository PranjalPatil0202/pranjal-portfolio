import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { GraduationCap } from 'lucide-react'
import { personal } from '../data/personal'
import { Reveal } from './ui/Reveal'
import { CountUp } from './fx/CountUp'
import { Slot } from './fx/Slot'
import { Tilt } from './fx/Tilt'
import { WordReveal } from './fx/WordReveal'

const FOCUS = [
  { k: 'Full-stack', v: 'React interfaces backed by Node.js, Django and FastAPI services.' },
  { k: 'Backend & APIs', v: 'REST APIs, PostgreSQL with Prisma, JWT and email-OTP authentication.' },
  { k: 'Multi-tenant SaaS', v: 'Role-based platforms where many companies share one product.' },
  { k: 'AI / ML & NLP', v: 'Resume analysis, toxicity detection and LLM integration with Ollama.' },
]

/**
 * Highlights that float around the 3D shape. x/y are % of the scene;
 * side decides which edge the chip hangs from, so it never leaves the scene.
 */
const ORBIT = [
  { k: 'CGPA', v: '9.09', x: 50, y: 7, side: 'center' },
  { k: 'Degree', v: 'B.Tech CSE ’27', x: 88, y: 34, side: 'right' },
  { k: 'Internship', v: 'Completed', x: 80, y: 84, side: 'right' },
  { k: 'Stack', v: 'Full-stack', x: 20, y: 84, side: 'left' },
  { k: 'Focus', v: 'AI / ML & NLP', x: 12, y: 34, side: 'left' },
] as const

const ANCHOR = { left: '-22%', center: '-50%', right: '-78%' } as const

function OrbitChip({ chip, i, progress }: { chip: (typeof ORBIT)[number]; i: number; progress: MotionValue<number> }) {
  const start = 0.28 + i * 0.1
  const opacity = useTransform(progress, [start, start + 0.12], [0, 1])
  const scale = useTransform(progress, [start, start + 0.12], [0.6, 1])
  const blur = useTransform(progress, [start, start + 0.12], ['blur(6px)', 'blur(0px)'])
  return (
    <motion.li style={{ left: `${chip.x}%`, top: `${chip.y}%`, opacity, scale, filter: blur }} className="absolute h-0 w-0">
      <div
        className="orbit-chip absolute top-0 left-0 w-max rounded-2xl border border-brand/15 bg-white/90 px-3.5 py-2 text-center shadow-soft backdrop-blur"
        style={{ ['--ax' as string]: ANCHOR[chip.side], animationDelay: `${-i * 0.9}s` }}
      >
        <p className="font-mono text-[0.62rem] tracking-[0.14em] text-subtle uppercase">{chip.k}</p>
        <p className="mt-0.5 font-display text-[0.9rem] font-bold whitespace-nowrap text-ink sm:text-[0.98rem]">{chip.v}</p>
      </div>
    </motion.li>
  )
}

/** The dotted ring, the 3D shape in its centre, and highlights appearing one by one */
function OrbitScene() {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'center 45%'] })
  const ring = useTransform(scrollYProgress, [0.05, 0.45], [0, 1])
  const spin = useTransform(scrollYProgress, [0, 1], [-40, 0])
  const full = useMotionValue(1) // reduced motion: everything shown at once

  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[500px]">
      <motion.svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="absolute inset-[9%] h-[82%] w-[82%] overflow-visible"
        style={reduced ? undefined : { rotate: spin }}
      >
        <circle cx="50" cy="50" r="49" fill="none" stroke="rgb(37 99 235 / 0.08)" strokeWidth="9" />
        <motion.circle
          cx="50"
          cy="50"
          r="49"
          fill="none"
          stroke="#2563eb"
          strokeOpacity="0.45"
          strokeWidth="0.5"
          strokeLinecap="round"
          strokeDasharray="0.4 2.2"
          style={reduced ? undefined : { pathLength: ring }}
        />
        <circle cx="50" cy="50" r="33" fill="none" stroke="rgb(37 99 235 / 0.16)" strokeWidth="0.3" strokeDasharray="1 3" />
      </motion.svg>
      <Slot name="about" className="absolute top-1/2 left-1/2 h-[40%] w-[40%] -translate-x-1/2 -translate-y-1/2" />
      <ul aria-label="Highlights" className="absolute inset-0">
        {ORBIT.map((c, i) => (
          <OrbitChip key={c.k} chip={c} i={i} progress={reduced ? full : scrollYProgress} />
        ))}
      </ul>
    </div>
  )
}

export function About() {
  const [degree, ...school] = personal.education
  return (
    <section id="about" aria-labelledby="about-title" className="overflow-x-clip border-t border-line bg-bg-soft py-24 sm:py-28">
      <div className="container-page">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-14">
          <div className="lg:pt-6">
            <Reveal>
              <p className="eyebrow">
                <span className="h-px w-6 bg-brand" aria-hidden="true" />
                About
              </p>
              <h2 id="about-title" className="mt-4 text-[2.4rem] leading-[1.02] font-extrabold sm:text-[3.4rem]">
                <WordReveal text="Beyond the Code." />
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-8 font-display text-[1.35rem] leading-snug font-semibold text-ink sm:text-[1.55rem]">
                I&rsquo;m a final-year Computer Science Engineering student at PCET&rsquo;s Pimpri Chinchwad University{' '}
                <span className="text-brand">
                  (CGPA <CountUp to={9.09} decimals={2} />)
                </span>{' '}
                who enjoys building software end to end, from REST APIs and databases to React interfaces and AI features.
              </p>
              <div className="mt-6 space-y-4 text-[1.04rem] leading-relaxed text-muted">
                <p>
                  From June to December 2026 I worked as a Python Developer Intern at Bhalchandraya Innovative Services on
                  Call For Naukri, a multi-tenant AI hiring platform. There I built and tested REST APIs with PostgreSQL and
                  Prisma, worked on JWT and email-OTP authentication, integrated Ollama (Mistral) for AI content and improved
                  the frontend.
                </p>
                <p>
                  On my own, I build AI projects. ResumeIQ reads resumes with NLP and recommends jobs, and ToxicShield AI
                  flags offensive comments in English, Hindi and Hinglish using Transformer models.
                </p>
                <p className="font-medium text-ink">
                  I&rsquo;m now looking for software engineering, Python or full-stack roles where I can keep shipping real
                  products.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:sticky lg:top-24">
            <OrbitScene />
          </div>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {FOCUS.map((f, i) => (
              <li key={f.k}>
              <Reveal delay={0.05 * i} className="h-full">
                <Tilt className="h-full">
                  <div className="card h-full p-6">
                    <h3 className="flex items-center gap-2 text-[1rem] font-bold text-ink">
                      <span className="font-mono text-[0.72rem] text-brand">0{i + 1}</span>
                      {f.k}
                    </h3>
                    <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{f.v}</p>
                  </div>
                </Tilt>
              </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={0.1} className="lg:col-span-5">
            <Tilt max={4} radius="rounded-2xl" className="h-full">
              <div className="card h-full overflow-hidden">
                <div className="flex items-start gap-4 border-b border-line bg-gradient-to-br from-surface to-white p-6">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand text-white">
                    <GraduationCap size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display font-bold text-ink">{degree.degree}</p>
                    <p className="mt-0.5 text-[0.92rem] text-muted">{degree.school}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="chip !border-brand/20 !bg-white !text-brand">{degree.result}</span>
                      <span className="font-mono text-[0.78rem] text-subtle">{degree.period}</span>
                    </div>
                  </div>
                </div>
                <ul className="divide-y divide-line">
                  {school.map((s) => (
                    <li key={s.degree} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-6 py-4">
                      <div>
                        <p className="text-[0.93rem] font-semibold text-ink">{s.degree}</p>
                        <p className="text-[0.85rem] text-muted">{s.school}</p>
                      </div>
                      <p className="font-mono text-[0.78rem] text-subtle">
                        {s.period} · <span className="text-ink">{s.result}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Tilt>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
