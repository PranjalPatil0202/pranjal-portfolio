import { useEffect, useState } from 'react'

/**
 * The cube-logo intro plays every time the page is opened or refreshed (about 1.5 s,
 * click to skip), and never for people who prefer reduced motion. While it plays, the hero's entrance animations wait for it.
 */
function decide(): boolean {
  if (typeof window === 'undefined') return false
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  } catch {
    // matchMedia unavailable: still play it
  }
  return true
}

export const PLAY_INTRO = decide()
/** Seconds the hero entrance waits for the intro to finish */
export const INTRO_DELAY = PLAY_INTRO ? 1.55 : 0

/**
 * True once `fraction` of the intro has played (immediately if it isn't playing),
 * so heavy 3D can wait for it. 1 = after the intro; lower starts under the fading overlay.
 */
export function useAfterIntro(fraction = 1) {
  const [done, setDone] = useState(!PLAY_INTRO)
  useEffect(() => {
    if (done) return
    const t = setTimeout(() => setDone(true), INTRO_DELAY * 1000 * fraction + 100)
    return () => clearTimeout(t)
  }, [done, fraction])
  return done
}
