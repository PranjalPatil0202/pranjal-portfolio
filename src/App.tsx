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
import { Footer } from './components/Footer'

export default function App() {
  return (
    // reducedMotion="user" disables transform animations for people who prefer reduced motion
    <MotionConfig reducedMotion="user">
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
