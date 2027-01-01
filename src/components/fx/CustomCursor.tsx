import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

/**
 * A blue dot that follows the mouse exactly, with a ring that trails on a spring.
 * The ring grows over links and buttons, shows "View" over elements marked
 * data-cursor="view", and squeezes on click. Mouse only; off for touch and reduced motion.
 */
type Mode = 'default' | 'link' | 'view' | 'text'

const INTERACTIVE = 'a[href], button, summary, [role="button"], label, [data-cursor]'
const TEXT = 'p, h1, h2, h3, h4, li, dd, dt'

export function CustomCursor() {
  const [enabled] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.6 })
  const ry = useSpring(y, { stiffness: 380, damping: 32, mass: 0.6 })
  const [mode, setMode] = useState<Mode>('default')
  const [down, setDown] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-custom-cursor')
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      const t = e.target as Element | null
      const hit = t?.closest?.(INTERACTIVE)
      if (hit) setMode(hit.getAttribute('data-cursor') === 'view' ? 'view' : 'link')
      else if (t?.closest?.(TEXT)) setMode('text')
      else setMode('default')
    }
    const leave = () => setVisible(false)
    const press = () => setDown(true)
    const release = () => setDown(false)
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    window.addEventListener('pointerdown', press)
    window.addEventListener('pointerup', release)
    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('pointerup', release)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  const ring = {
    default: { width: 34, height: 34, borderRadius: 999, backgroundColor: 'rgba(37,99,235,0)', borderColor: 'rgba(37,99,235,0.55)' },
    link: { width: 54, height: 54, borderRadius: 999, backgroundColor: 'rgba(59,130,246,0.16)', borderColor: 'rgba(37,99,235,0.35)' },
    view: { width: 84, height: 84, borderRadius: 999, backgroundColor: 'rgba(37,99,235,0.92)', borderColor: 'rgba(37,99,235,0)' },
    text: { width: 4, height: 28, borderRadius: 4, backgroundColor: 'rgba(37,99,235,0.7)', borderColor: 'rgba(37,99,235,0)' },
  }[mode]

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200]" style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.2s' }}>
      <motion.div style={{ x: rx, y: ry }} className="absolute top-0 left-0">
        <motion.div
          animate={{ ...ring, scale: down ? 0.82 : 1 }}
          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          className="grid -translate-x-1/2 -translate-y-1/2 place-items-center border-[1.5px]"
        >
          <motion.span
            animate={{ opacity: mode === 'view' ? 1 : 0, scale: mode === 'view' ? 1 : 0.6 }}
            className="font-display text-[0.8rem] font-bold tracking-wide text-white"
          >
            View
          </motion.span>
        </motion.div>
      </motion.div>
      <motion.div style={{ x, y }} className="absolute top-0 left-0">
        <motion.div
          animate={{ scale: mode === 'default' ? 1 : 0, opacity: mode === 'default' ? 1 : 0 }}
          transition={{ duration: 0.15 }}
          className="h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand"
        />
      </motion.div>
    </div>
  )
}
