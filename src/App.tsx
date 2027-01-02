import { Component, lazy, Suspense, type ReactNode } from 'react'
import { MotionConfig, useReducedMotion } from 'motion/react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Achievements } from './components/Achievements'
import { Certifications } from './components/Certifications'
import { GitHubActivity } from './components/GitHubActivity'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { ScrollProgress } from './components/fx/ScrollProgress'
import { Preloader } from './components/fx/Preloader'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useAfterIntro } from './lib/intro'

// The traveling 3D shape loads in its own chunk after the page has painted
const loadCompanion = () => import('./components/three/Companion')
if (typeof window !== 'undefined') setTimeout(() => void loadCompanion(), 300)
const Companion = lazy(loadCompanion)

/** If WebGL fails, drop the 3D shape quietly; the CSS spheres in each slot stay visible */
class Quiet extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default function App() {
  useSmoothScroll()
  const reduced = useReducedMotion()
  const introDone = useAfterIntro()
  return (
    // reducedMotion="user" disables transform animations for people who prefer reduced motion
    <MotionConfig reducedMotion="user">
      <Preloader />
      <ScrollProgress />
      {!reduced && introDone && (
        <Quiet>
          <Suspense fallback={null}>
            <Companion />
          </Suspense>
        </Quiet>
      )}
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Certifications />
        <GitHubActivity />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
