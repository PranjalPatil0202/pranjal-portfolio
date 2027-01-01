import { useEffect } from 'react'
import Lenis from 'lenis'

let lenis: Lenis | null = null

/** Scroll to a page offset, through Lenis when it is running. */
export function scrollToY(y: number, immediate = false) {
  if (lenis) lenis.scrollTo(y, { immediate, duration: 1.1 })
  else window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' })
}

/** Pause page scrolling (e.g. while a side panel is open). */
export function setScrollLocked(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

/** Inertial smooth scrolling (desktop feel). Skipped for reduced motion; anchor links keep the nav offset. */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis = new Lenis({ lerp: 0.1, anchors: true, autoRaf: true })
    document.documentElement.style.scrollBehavior = 'auto'
    return () => {
      lenis?.destroy()
      lenis = null
      document.documentElement.style.scrollBehavior = ''
    }
  }, [])
}
