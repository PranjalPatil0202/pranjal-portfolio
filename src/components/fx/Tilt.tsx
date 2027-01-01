import { useRef, type ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'

/**
 * Tilts its child in 3D toward the mouse, with a soft light sheen that follows the cursor.
 * Mouse only (touch and reduced motion get a flat card).
 */
export function Tilt({
  children,
  max = 6,
  className = '',
  radius = 'rounded-2xl',
}: {
  children: ReactNode
  max?: number
  className?: string
  /** Corner radius of the sheen, to match the card */
  radius?: string
}) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 220, damping: 22 })
  const sy = useSpring(py, { stiffness: 220, damping: 22 })
  const rotateY = useTransform(sx, [0, 1], [-max, max])
  const rotateX = useTransform(sy, [0, 1], [max, -max])
  const sheen = useTransform(
    [sx, sy],
    ([x, y]) => `radial-gradient(420px circle at ${(x as number) * 100}% ${(y as number) * 100}%, rgb(255 255 255 / 0.55), transparent 45%)`,
  )
  const hover = useMotionValue(0)
  const sheenOpacity = useSpring(hover, { stiffness: 200, damping: 30 })

  if (reduced) return <div className={className}>{children}</div>

  return (
    <div className={`[perspective:1000px] ${className}`}>
      <motion.div
        ref={ref}
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse' || !ref.current) return
          const r = ref.current.getBoundingClientRect()
          px.set((e.clientX - r.left) / r.width)
          py.set((e.clientY - r.top) / r.height)
          hover.set(1)
        }}
        onPointerLeave={() => {
          px.set(0.5)
          py.set(0.5)
          hover.set(0)
        }}
        style={{ rotateX, rotateY }}
        className="preserve-3d relative h-full"
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: sheen, opacity: sheenOpacity }}
          className={`pointer-events-none absolute inset-0 ${radius} mix-blend-soft-light`}
        />
      </motion.div>
    </div>
  )
}
