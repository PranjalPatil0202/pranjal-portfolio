import { MotionConfig } from 'motion/react'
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
import { Finale } from './components/Finale'
import { Footer } from './components/Footer'
import { ScrollProgress } from './components/fx/ScrollProgress'
import { Marquee } from './components/fx/Marquee'
import { useSmoothScroll } from './hooks/useSmoothScroll'

const STACK = ['Python', 'FastAPI', 'React', 'Node.js', 'Django', 'PostgreSQL', 'MongoDB', 'Docker', 'NLP', 'LLMs']

export default function App() {
  useSmoothScroll()
  return (
    // reducedMotion="user" disables transform animations for people who prefer reduced motion
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <div className="border-y border-line bg-white">
          <Marquee items={STACK} />
        </div>
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Certifications />
        <GitHubActivity />
        <Finale />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
