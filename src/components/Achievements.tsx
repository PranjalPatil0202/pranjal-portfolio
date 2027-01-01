import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { achievements } from '../data/achievements'
import type { Achievement } from '../data/types'
import { SectionHeading } from './ui/SectionHeading'
import { CountUp } from './fx/CountUp'
import { Tilt } from './fx/Tilt'
import { useMediaQuery } from '../hooks/useMediaQuery'

/*
 * Achievements start tucked in a folder. On desktop, as soon as the folder scrolls into
 * view, all four cards pop up out of it one right after another and fan out into a row
 * above it. On phones (and with reduced motion) the cards simply pop in.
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

const CARD_H = 260
const TOP = 30 // where the fanned-out cards sit
const POCKET_TOP = TOP + CARD_H + 44
const POCKET_H = 200
const STAGE_H = POCKET_TOP + POCKET_H + 10

function PocketCard({ a, i, out, cardW }: { a: Achievement; i: number; out: boolean; cardW: number }) {
  const k = i - (N - 1) / 2
  // inside the folder: only the top of the card peeks out
  const rise = POCKET_TOP - TOP - 70
  const hidden = { x: k * 10, y: rise, rotate: k * -5, scale: 0.92 }
  const shown = { x: k * (cardW + GAP), y: [rise, -50, Math.abs(k) * 14], rotate: k * 3, scale: [0.92, 1.06, 1] }
  return (
    <motion.li
      initial={hidden}
      animate={out ? shown : hidden}
      transition={{ duration: 0.75, delay: 0.1 + i * 0.13, ease: [0.22, 1, 0.36, 1], times: [0, 0.55, 1] }}
      style={{ width: cardW, marginLeft: -cardW / 2, zIndex: i + 1, top: TOP, height: CARD_H }}
      className="absolute left-1/2"
    >
      <Tilt className="h-full">
        <CardBody a={a} i={i} />
      </Tilt>
    </motion.li>
  )
}

/** The folder: when it scrolls into view, all four cards pop out in one go */
function PocketStage() {
  const stage = useRef<HTMLDivElement>(null)
  const out = useInView(stage, { once: true, amount: 0.6 })
  const [w, setW] = useState(1140)
  useEffect(() => {
    const el = stage.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const cardW = Math.min(270, (w - GAP * (N - 1)) / N)

  return (
    <div className="container-page">
      <SectionHeading id="achievements-title" eyebrow="Achievements" title="Milestones along the way." />
      <div ref={stage} className="relative mt-10" style={{ height: STAGE_H }}>
        {/* Back of the folder (behind the cards) */}
        <div
          aria-hidden="true"
          style={{ top: POCKET_TOP - 24 }}
          className="absolute left-1/2 h-10 w-[min(640px,70%)] -translate-x-1/2 rounded-t-[1.4rem] bg-brand-600/90"
        />
        <ul className="absolute inset-0">
          {achievements.map((a, i) => (
            <PocketCard key={a.title} a={a} i={i} out={out} cardW={cardW} />
          ))}
        </ul>
        {/* Front of the folder (in front of the cards) */}
        <motion.div
          aria-hidden="true"
          animate={out ? { y: [0, 10, 0] } : { y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ top: POCKET_TOP, height: POCKET_H, zIndex: 20 }}
          className="absolute left-1/2 w-[min(680px,74%)] -translate-x-1/2 overflow-hidden rounded-[1.6rem] bg-gradient-to-b from-brand-2 to-brand-600 shadow-[0_30px_60px_-30px_rgb(29_78_216/0.8)]"
        >
          <div className="absolute inset-2.5 rounded-[1.2rem] border-2 border-dashed border-white/30" />
          <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white/25 to-transparent" />
          <div className="relative flex h-full flex-col items-center justify-center text-white">
            <p className="font-mono text-[0.72rem] tracking-[0.2em] text-white/75 uppercase">Achievements</p>
            <p className="mt-1 font-display text-[1.5rem] font-extrabold">{String(N).padStart(2, '0')} milestones</p>
          </div>
        </motion.div>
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
  const desktop = useMediaQuery('(min-width: 1024px)')
  const pinned = desktop && !reduced
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="border-t border-line bg-bg-soft pt-24 pb-16 sm:pt-28">
      {pinned ? <PocketStage /> : <SimpleGrid reduced={reduced} />}
    </section>
  )
}
