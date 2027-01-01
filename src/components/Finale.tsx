import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { scrollToY } from '../hooks/useSmoothScroll'

/**
 * Pinned "gather" moment before Contact: the stack glides in piece by piece as you scroll,
 * a few particles puff out where each tile lands, then two statement lines take over.
 */
const TILES = [
  { name: 'Python', dot: '#3572A5' },
  { name: 'FastAPI', dot: '#059669' },
  { name: 'Django', dot: '#0c4b33' },
  { name: 'React', dot: '#06b6d4' },
  { name: 'Node.js', dot: '#16a34a' },
  { name: 'PostgreSQL', dot: '#2563eb' },
  { name: 'MongoDB', dot: '#15803d' },
  { name: 'Docker', dot: '#0ea5e9' },
  { name: 'NLP & LLMs', dot: '#7c3aed' },
]
// [x%, y%] landing spots; from = entry direction
const DESK: [number, number][] = [[13, 60], [31, 60], [50, 60], [69, 60], [87, 60], [22, 80], [41, 80], [60, 80], [79, 80]]
const MOBI: [number, number][] = [[19, 54], [50, 54], [81, 54], [19, 68], [50, 68], [81, 68], [19, 82], [50, 82], [81, 82]]
const FROM: [number, number][] = [[-1, 0], [0, -1], [1, 0], [-1, 0], [0, -1], [1, 0], [-1, 0.3], [0, 1], [1, 0.3]]
const ORDER = [4, 0, 8, 2, 6, 1, 7, 3, 5] // landing order, so it doesn't fill left to right

const glide = (t: number) => 1 - (1 - t ** 1.6) ** 3 // soft start, long settle

export function Finale() {
  const reduced = useReducedMotion() ?? false
  const desktop = useMediaQuery('(min-width: 768px)')
  const track = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  const still = useMotionValue(1)
  const p = reduced ? still : scrollYProgress

  const l1 = useTransform(p, [0.5, 0.64, 0.78, 0.86], [0, 1, 1, 0])
  const l1y = useTransform(p, [0.5, 0.64, 0.78, 0.86], [30, 0, 0, -22])
  const l2 = useTransform(p, [0.84, 0.97], [0, 1])
  const l2y = useTransform(p, [0.84, 0.97], [30, 0])

  const skip = () => {
    const el = document.getElementById('contact')
    if (el) scrollToY(el.getBoundingClientRect().top + window.scrollY - 72)
  }

  return (
    <section id="finale" aria-label="What I work with" className="border-t border-line">
      <div ref={track} style={reduced ? undefined : { height: '210vh' }} className="relative">
        <div className={`${reduced ? 'relative h-[760px]' : 'sticky top-0 h-screen'} overflow-hidden bg-bg-soft`}>
          <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_50%_70%,black,transparent_75%)]" />
          <div aria-hidden="true" className="absolute inset-x-[10%] bottom-[6%] h-24 rounded-[50%] bg-[radial-gradient(closest-side,rgb(37_99_235/0.12),transparent)]" />

          <div className="container-page relative pt-24 sm:pt-28">
            <p className="eyebrow">
              <span className="h-px w-6 bg-brand" aria-hidden="true" />
              The stack
            </p>
            <div className="relative mt-5 h-[9rem] sm:h-[11rem]">
              <motion.h2
                style={{ opacity: l1, y: l1y }}
                className="absolute inset-0 text-[2.6rem] leading-[0.95] font-extrabold tracking-[-0.03em] sm:text-[4.6rem]"
              >
                PYTHON TO REACT.
                <span className="block text-brand">Full stack, end to end.</span>
              </motion.h2>
              <motion.p
                style={{ opacity: l2, y: l2y }}
                className="absolute inset-0 font-display text-[2.6rem] leading-[0.95] font-extrabold tracking-[-0.03em] text-ink sm:text-[4.6rem]"
              >
                APIS, DATA &amp; AI.
                <span className="block bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent">Next, yours?</span>
              </motion.p>
            </div>
          </div>

          <ul aria-label="Technologies">
            {TILES.map((t, i) => {
              const order = ORDER.indexOf(i)
              const a = 0.02 + order * 0.055
              return (
                <Tile
                  key={t.name}
                  name={t.name}
                  dot={t.dot}
                  pos={(desktop ? DESK : MOBI)[i]}
                  from={FROM[i]}
                  window={[a, a + 0.2]}
                  p={p}
                  small={!desktop}
                />
              )
            })}
          </ul>

          {!reduced && (
            <button
              type="button"
              onClick={skip}
              className="absolute right-5 bottom-5 inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 font-mono text-[0.72rem] tracking-[0.14em] text-muted uppercase transition hover:bg-white hover:text-brand sm:right-8 sm:bottom-7"
            >
              Skip to contact <ArrowDown size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

interface TileProps {
  name: string
  dot: string
  pos: [number, number]
  from: [number, number]
  window: [number, number]
  p: MotionValue<number>
  small: boolean
}

function Tile({ name, dot, pos, from, window: [a, b], p, small }: TileProps) {
  const k = useTransform(p, [a, b], [0, 1], { clamp: true })
  const e = useTransform(k, glide)
  const x = useTransform(e, (v) => `${from[0] * (1 - v) * 60}vw`)
  const y = useTransform(e, (v) => `${from[1] * (1 - v) * 60}vh`)
  const opacity = useTransform(k, [0, 0.35], [0, 1])
  const scale = useTransform(e, [0, 1], [0.88, 1])
  const rotate = useTransform(e, [0, 1], [from[0] * 10, 0])
  // particle puff around the landing moment
  const puff = useTransform(p, [b - 0.06, b + 0.1], [0, 1], { clamp: true })

  return (
    <li className="absolute" style={{ left: `${pos[0]}%`, top: `${pos[1]}%` }}>
      <div className="-translate-x-1/2 -translate-y-1/2">
        {Array.from({ length: 6 }, (_, j) => (
          <Particle key={j} j={j} puff={puff} />
        ))}
        <motion.div
          style={{ x, y, opacity, scale, rotate }}
          className={`relative flex items-center gap-2.5 rounded-2xl border border-line bg-white whitespace-nowrap shadow-[0_18px_40px_-22px_rgb(15_23_42/0.45)] ${
            small ? 'gap-2 px-2.5 py-2 text-[0.8rem]' : 'px-5 py-3.5 text-[1.08rem]'
          } font-display font-bold text-ink`}
        >
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: dot }} aria-hidden="true" />
          {name}
        </motion.div>
      </div>
    </li>
  )
}

function Particle({ j, puff }: { j: number; puff: MotionValue<number> }) {
  const ang = (j / 6) * Math.PI * 2 + j * 0.4
  const dist = 46 + (j % 3) * 18
  const x = useTransform(puff, (v) => Math.cos(ang) * dist * glide(v))
  const y = useTransform(puff, (v) => Math.sin(ang) * dist * glide(v) + v * v * 14)
  const opacity = useTransform(puff, [0, 0.2, 0.7, 1], [0, 1, 0.6, 0])
  const rotate = useTransform(puff, [0, 1], [0, 140 + j * 30])
  return (
    <motion.span
      aria-hidden="true"
      style={{ x, y, opacity, rotate }}
      className={`absolute top-1/2 left-1/2 -mt-1 -ml-1 h-2 w-2 rounded-[2px] ${j % 2 ? 'bg-accent' : 'bg-brand'}`}
    />
  )
}
