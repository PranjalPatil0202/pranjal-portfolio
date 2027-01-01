import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'

interface Props {
  items: string[]
  /** Base speed in % of one row per second */
  speed?: number
}

const wrap = (min: number, max: number, v: number) => {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

/**
 * Infinite strip that speeds up with scroll velocity and flips direction when you scroll up.
 * The duplicate row is hidden from screen readers; still under reduced motion.
 */
export function Marquee({ items, speed = 2.2 }: Props) {
  const reduced = useReducedMotion()
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(velocity, [-2000, 0, 2000], [-5, 0, 5], { clamp: false })
  const dir = useRef(1)
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`)

  useAnimationFrame((_, delta) => {
    if (reduced) return
    const f = factor.get()
    if (f < 0) dir.current = -1
    else if (f > 0) dir.current = 1
    base.set(base.get() - dir.current * (speed * (delta / 1000)) * (1 + Math.abs(f)))
  })

  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <li key={t + i} className="flex items-center gap-10 whitespace-nowrap">
          <span
            className={
              i % 2
                ? 'font-display text-[2.2rem] font-extrabold tracking-tight text-transparent [-webkit-text-stroke:1.5px_var(--color-brand)] sm:text-[3.2rem]'
                : 'font-display text-[2.2rem] font-extrabold tracking-tight text-ink sm:text-[3.2rem]'
            }
          >
            {t}
          </span>
          <span className="h-3 w-3 rotate-45 rounded-[3px] bg-gradient-to-br from-brand to-accent" aria-hidden="true" />
        </li>
      ))}
    </ul>
  )

  return (
    <div className="relative flex overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <motion.div className="flex w-max" style={{ x }}>
        {row(false)}
        {row(true)}
      </motion.div>
    </div>
  )
}
