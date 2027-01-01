import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { achievements } from '../data/achievements'
import type { Achievement } from '../data/types'
import { SectionHeading } from './ui/SectionHeading'
import { CountUp } from './fx/CountUp'
import { Tilt } from './fx/Tilt'
import { useMediaQuery } from '../hooks/useMediaQuery'

/*
 * Achievements start tucked in a "pocket". On desktop the section pins while you scroll,
 * and the cards pop up out of the pocket one by one and fan out into a row; then the
 * pocket drops away. On phones (and with reduced motion) the cards simply pop in.
 */

const N = achievements.length
const GAP = 20

function CardBody({ a, i }: { a: Achievement; i: number }) {
  const Icon = a.icon
  return (
    <div className="group card h-full p-6 shadow-lift">
      <div className="flex items-center justify-between">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-surface text-brand transition-transform duration-300 group-hover:-rotate-6">
          <Icon size={19} aria-hidden="true" />
        </span>
        <span className="font-mono text-[0.72rem] text-subtle">0{i + 1}</span>
      </div>
      {a.count ? (
        <h3 className="mt-5">
          <span className="block font-display text-[2.4rem] leading-none font-extrabold tracking-tight text-brand">
            <CountUp to={a.count.to} suffix={a.count.suffix} />
          </span>
          <span className="mt-2 block text-[1.05rem] font-bold">{a.count.label}</span>
        </h3>
      ) : (
        <h3 className="mt-5 text-[1.05rem] font-bold">{a.title}</h3>
      )}
      <p className="mt-1.5 text-[0.9rem] leading-relaxed text-muted">{a.detail}</p>
    </div>
  )
}

function PocketCard({ a, i, p, cardW, rise }: { a: Achievement; i: number; p: MotionValue<number>; cardW: number; rise: number }) {
  const s0 = 0.08 + i * 0.17
  const s1 = s0 + 0.2
  const mid = (s0 + s1) / 2
  const k = i - (N - 1) / 2
  const x = useTransform(p, [s0, s1], [k * 10, k * (cardW + GAP)])
  const y = useTransform(p, [s0, mid, s1], [rise, -40, Math.abs(k) * 16])
  const rotate = useTransform(p, [s0, s1], [k * -5, k * 3])
  const scale = useTransform(p, [s0, mid, s1], [0.9, 1.06, 1])
  return (
    <motion.li
      style={{ x, y, rotate, scale, width: cardW, marginLeft: -cardW / 2, zIndex: i + 1 }}
      className="absolute top-[6%] left-1/2 h-[260px]"
    >
      <Tilt className="h-full">
        <CardBody a={a} i={i} />
      </Tilt>
    </motion.li>
  )
}

function PinnedPocket() {
  const ref = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.6 })
  const [box, setBox] = useState({ w: 1140, h: 560 })
  useEffect(() => {
    const el = stage.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const cardW = Math.min(270, (box.w - GAP * (N - 1)) / N)
  // pocket sits in the lower part of the stage; cards start with just their tops peeking out
  const pocketTop = Math.max(300, box.h * 0.62)
  const rise = pocketTop - box.h * 0.06 - 70

  const pocketY = useTransform(p, [0.84, 0.97], [0, 220])
  const pocketO = useTransform(p, [0.84, 0.97], [1, 0])
  const hint = useTransform(p, [0, 0.08], [1, 0])

  return (
    <div ref={ref} style={{ height: '250vh' }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden pt-24 pb-6">
        <div className="container-page relative z-[2]">
          <SectionHeading id="achievements-title" eyebrow="Achievements" title="Milestones along the way." />
        </div>
        <div ref={stage} className="container-page relative z-[2] mt-6 flex-1">
          {/* Back of the pocket (behind the cards) */}
          <motion.div
            aria-hidden="true"
            style={{ top: pocketTop - 26, y: pocketY, opacity: pocketO }}
            className="absolute left-1/2 h-10 w-[min(640px,70%)] -translate-x-1/2 rounded-t-[1.4rem] bg-brand-600/90"
          />
          <ul className="absolute inset-0">
            {achievements.map((a, i) => (
              <PocketCard key={a.title} a={a} i={i} p={p} cardW={cardW} rise={rise} />
            ))}
          </ul>
          {/* Front of the pocket (in front of the cards) */}
          <motion.div
            aria-hidden="true"
            style={{ top: pocketTop, y: pocketY, opacity: pocketO, zIndex: 20 }}
            className="absolute left-1/2 h-[220px] w-[min(680px,74%)] -translate-x-1/2 overflow-hidden rounded-[1.6rem] bg-gradient-to-b from-brand-2 to-brand-600 shadow-[0_30px_60px_-30px_rgb(29_78_216/0.8)]"
          >
            <div className="absolute inset-2.5 rounded-[1.2rem] border-2 border-dashed border-white/30" />
            <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white/25 to-transparent" />
            <div className="relative flex h-full flex-col items-center justify-center text-white">
              <p className="font-mono text-[0.72rem] tracking-[0.2em] text-white/75 uppercase">Achievements</p>
              <p className="mt-1 font-display text-[1.6rem] font-extrabold">{String(N).padStart(2, '0')} milestones</p>
              <motion.p style={{ opacity: hint }} className="mt-2 text-[0.85rem] text-white/80">
                Scroll to pull them out
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

function SimpleGrid({ reduced }: { reduced: boolean }) {
  return (
    <div className="container-page">
      <SectionHeading id="achievements-title" eyebrow="Achievements" title="Milestones along the way." />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2">
        {achievements.map((a, i) => (
          <motion.li
            key={a.title}
            initial={reduced ? false : { opacity: 0, y: 70, rotate: i % 2 ? 5 : -5, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            viewport={{ once: true, margin: '0px 0px -12% 0px' }}
            transition={{ type: 'spring', stiffness: 160, damping: 15, delay: (i % 2) * 0.08 }}
          >
            <CardBody a={a} i={i} />
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

export function Achievements() {
  const reduced = useReducedMotion() ?? false
  const desktop = useMediaQuery('(min-width: 1024px) and (min-height: 700px)')
  const pinned = desktop && !reduced
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-title"
      className={`border-t border-line bg-bg-soft ${pinned ? '' : 'pt-24 pb-16 sm:pt-28'}`}
    >
      {pinned ? <PinnedPocket /> : <SimpleGrid reduced={reduced} />}
    </section>
  )
}
