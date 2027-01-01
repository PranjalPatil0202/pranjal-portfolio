import { useEffect, useState } from 'react'

/**
 * The cube-logo intro plays once per browser session, and never for people who prefer
 * reduced motion. While it plays, the hero's entrance animations wait for it.
 */
const KEY = 'pn-intro-seen'

function decide(): boolean {
  if (typeof window === 'undefined') return false
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    // ?intro in the address replays it (handy for checking it)
    if (new URLSearchParams(window.location.search).has('intro')) return true
    if (sessionStorage.getItem(KEY)) return false
    sessionStorage.setItem(KEY, '1')
  } catch {
    // storage blocked: still play it
  }
  return true
}

export const PLAY_INTRO = decide()
/** Seconds the hero entrance waits for the intro to finish */
export const INTRO_DELAY = PLAY_INTRO ? 1.55 : 0

/** True once the intro has finished (immediately if it isn't playing), so heavy 3D can wait for it */
export function useAfterIntro() {
  const [done, setDone] = useState(!PLAY_INTRO)
  useEffect(() => {
    if (done) return
    const t = setTimeout(() => setDone(true), INTRO_DELAY * 1000 + 100)
    return () => clearTimeout(t)
  }, [done])
  return done
}
