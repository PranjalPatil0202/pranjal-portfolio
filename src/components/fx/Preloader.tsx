import { useEffect, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { PLAY_INTRO } from '../../lib/intro'

/**
 * Intro: small 3D cubes fly in and build the "PN" logo, hold for a moment with the name,
 * then burst outward while the white screen fades to reveal the hero.
 * Plays once per session (see lib/intro.ts); click, tap or Escape skips it.
 */

// 5 x 7 pixel letters
const P = ['XXXX.', 'X...X', 'X...X', 'XXXX.', 'X....', 'X....', 'X....']
const N = ['X...X', 'XX..X', 'XX..X', 'X.X.X', 'X..XX', 'X..XX', 'X...X']
const DURATION = 1.55

// Small seeded random so the pattern looks the same every visit
function rng(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647
}

function Cube({ size }: { size: number }) {
  const h = size / 2
  const face = 'absolute inset-0 rounded-[3px]'
  return (
    <>
      <span className={`${face} bg-gradient-to-br from-brand-2 to-brand`} style={{ transform: `translateZ(${h}px)` }} />
      <span className={`${face} bg-[#93c5fd]`} style={{ transform: `rotateX(90deg) translateZ(${h}px)` }} />
      <span className={`${face} bg-brand-600`} style={{ transform: `rotateY(90deg) translateZ(${h}px)` }} />
    </>
  )
}

export function Preloader() {
  const [show, setShow] = useState(PLAY_INTRO)
  const size = typeof window !== 'undefined' && window.innerWidth < 640 ? 13 : 19
  const gap = Math.round(size * 0.18)
  const step = size + gap

  const cubes = useMemo(() => {
    const r = rng(7)
    const list: { x: number; y: number; from: number[]; to: number[]; land: number }[] = []
    const cols = 11
    const rows = 7
    ;[P, N].forEach((letter, li) =>
      letter.forEach((row, y) =>
        [...row].forEach((c, x) => {
          if (c !== 'X') return
          const gx = x + li * 6
          const px = (gx - (cols - 1) / 2) * step
          const py = (y - (rows - 1) / 2) * step
          const a = r() * Math.PI * 2
          const len = Math.hypot(px, py) || 1
          list.push({
            x: px,
            y: py,
            // fly in from a random spot in front of the screen
            from: [Math.cos(a) * (260 + r() * 240), Math.sin(a) * (200 + r() * 200), 500 + r() * 300],
            // burst outward, away from the logo's centre
            to: [(px / len) * (420 + r() * 380), (py / len) * (320 + r() * 320), 300 + r() * 500],
            land: 0.26 + r() * 0.2,
          })
        }),
      ),
    )
    return list
  }, [step])

  useEffect(() => {
    if (!show) return
    const t = setTimeout(() => setShow(false), DURATION * 1000 + 80)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setShow(false)
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', onKey)
    }
  }, [show])

  if (!show) return null

  return (
    <motion.div
      aria-hidden="true"
      onClick={() => setShow(false)}
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 0] }}
      transition={{ duration: DURATION, times: [0, 0.7, 1], ease: 'easeOut' }}
      className="fixed inset-0 z-[100] grid cursor-pointer place-items-center bg-white [perspective:900px]"
    >
      <motion.div
        className="preserve-3d relative"
        initial={{ rotateX: -22, rotateY: -30 }}
        animate={{ rotateX: [-22, -10, -10], rotateY: [-30, -12, 8] }}
        transition={{ duration: DURATION, times: [0, 0.5, 1], ease: 'easeOut' }}
      >
        {cubes.map((c, i) => (
          <motion.span
            key={i}
            className="preserve-3d absolute"
            style={{ width: size, height: size, left: c.x - size / 2, top: c.y - size / 2 }}
            initial={{ x: c.from[0], y: c.from[1], z: c.from[2], rotateX: 180, rotateY: 180, opacity: 0 }}
            animate={{
              x: [c.from[0], 0, 0, c.to[0]],
              y: [c.from[1], 0, 0, c.to[1]],
              z: [c.from[2], 0, 0, c.to[2]],
              rotateX: [180, 0, 0, -160],
              rotateY: [180, 0, 0, 140],
              opacity: [0, 1, 1, 0],
              scale: [0.4, 1, 1, 0.2],
            }}
            transition={{ duration: DURATION, times: [0, c.land + 0.14, 0.68, 0.98], ease: [0.22, 1, 0.36, 1] }}
          >
            <Cube size={size} />
          </motion.span>
        ))}
      </motion.div>
      <motion.p
        className="absolute top-1/2 left-1/2 -translate-x-1/2 font-display text-[0.95rem] font-semibold tracking-[0.2em] whitespace-nowrap text-ink uppercase sm:text-[1.05rem]"
        style={{ marginTop: step * 4.6 }}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: [0, 0, 1, 1, 0], y: [8, 8, 0, 0, -6] }}
        transition={{ duration: DURATION, times: [0, 0.32, 0.46, 0.62, 0.72] }}
      >
        Pranjal Patil
      </motion.p>
    </motion.div>
  )
}
