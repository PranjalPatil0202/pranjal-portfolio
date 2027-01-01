import { useEffect, useRef } from 'react'
import { useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'

/**
 * A band of squares that fills in as you scroll, turning the page into the colour
 * of the section below it. Cells near the bottom fill first, with some randomness,
 * so the edge looks pixelated. Redraws only when the scroll position changes.
 */
export function PixelDissolve({ color = '#0f172a', className = '' }: { color?: string; className?: string }) {
  const reduced = useReducedMotion()
  const wrap = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const cells = useRef<{ cs: number; cols: number; rows: number; th: Float32Array; w: number; h: number } | null>(null)
  const lastP = useRef(-1)
  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start 95%', 'end 40%'] })

  const draw = (p: number) => {
    const c = canvas.current
    const g = cells.current
    if (!c || !g) return
    if (Math.abs(p - lastP.current) < 0.004) return
    lastP.current = p
    const ctx = c.getContext('2d')
    if (!ctx) return
    const d = window.devicePixelRatio || 1
    ctx.setTransform(d, 0, 0, d, 0, 0)
    ctx.clearRect(0, 0, g.w, g.h)
    ctx.fillStyle = color
    for (let r = 0; r < g.rows; r++) {
      const down = 1 - (r + 0.5) / g.rows // 0 at the bottom row, 1 at the top
      for (let col = 0; col < g.cols; col++) {
        if (0.62 * down + 0.38 * g.th[r * g.cols + col] < p) ctx.fillRect(col * g.cs, r * g.cs, g.cs + 0.5, g.cs + 0.5)
      }
    }
  }

  useEffect(() => {
    const el = wrap.current
    const c = canvas.current
    if (!el || !c) return
    const build = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      const d = window.devicePixelRatio || 1
      c.width = w * d
      c.height = h * d
      const cs = Math.max(14, Math.round(w / 64))
      const cols = Math.ceil(w / cs)
      const rows = Math.ceil(h / cs)
      let seed = 11
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
      const th = new Float32Array(cols * rows)
      for (let i = 0; i < th.length; i++) th[i] = rnd()
      cells.current = { cs, cols, rows, th, w, h }
      lastP.current = -1
      draw(reduced ? 0.55 : scrollYProgress.get() * 1.05)
    }
    build()
    const ro = new ResizeObserver(build)
    ro.observe(el)
    return () => ro.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (!reduced) draw(v * 1.05)
  })

  return (
    <div ref={wrap} aria-hidden="true" className={`relative ${className}`}>
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
