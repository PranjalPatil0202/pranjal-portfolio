import { createRef, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useMediaQuery } from '../../hooks/useMediaQuery'

const NAV = 88 // space for the sticky navbar
const GAP = 24

/**
 * Cards that pin and stack as you scroll (desktop only).
 * A card taller than the viewport pins once its bottom is reached, so it can be read in full
 * before the next card slides over it. The covered card shrinks and dims slightly.
 */
export function StackedCards({ items }: { items: ReactNode[] }) {
  const n = items.length
  // Stable refs per position (items is a fresh array every render)
  const refs = useMemo(() => Array.from({ length: n }, () => createRef<HTMLDivElement>()), [n])
  return (
    <div className="space-y-8 lg:space-y-10">
      {items.map((item, i) => (
        <StackCard key={i} selfRef={refs[i]} nextRef={refs[i + 1]}>
          {item}
        </StackCard>
      ))}
    </div>
  )
}

function StackCard({
  children,
  selfRef,
  nextRef,
}: {
  children: ReactNode
  selfRef: RefObject<HTMLDivElement | null>
  nextRef?: RefObject<HTMLDivElement | null>
}) {
  const desktop = useMediaQuery('(min-width: 1024px)')
  const reduced = useReducedMotion()
  const inner = useRef<HTMLDivElement>(null)
  const [top, setTop] = useState(NAV)

  useLayoutEffect(() => {
    const el = inner.current
    if (!el) return
    const measure = () => setTop(Math.min(NAV, window.innerHeight - el.offsetHeight - GAP))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  // Progress of the NEXT card travelling up the screen drives this card's shrink
  const { scrollYProgress } = useScroll({ target: nextRef ?? selfRef, offset: ['start end', 'start start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94])
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.1])
  const animate = desktop && !reduced && !!nextRef

  return (
    <div ref={selfRef} className={desktop ? 'sticky' : undefined} style={desktop ? { top } : undefined}>
      <motion.div
        ref={inner}
        className="relative origin-top"
        style={animate ? { scale } : undefined}
      >
        {children}
        {animate && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[2rem] bg-ink"
            style={{ opacity: dim }}
          />
        )}
      </motion.div>
    </div>
  )
}
