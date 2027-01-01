import { useEffect } from 'react'
import Lenis from 'lenis'

/** Inertial smooth scrolling (desktop feel). Skipped for reduced motion; anchor links keep the nav offset. */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1, anchors: true, autoRaf: true })
    document.documentElement.style.scrollBehavior = 'auto'
    return () => {
      lenis.destroy()
      document.documentElement.style.scrollBehavior = ''
    }
  }, [])
}
