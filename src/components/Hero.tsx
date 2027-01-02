import { Component, lazy, Suspense, useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, FileText, Mail } from 'lucide-react'
import { asset, personal, socials } from '../data/personal'
import { Button } from './ui/Button'
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons'
import { WordReveal } from './fx/WordReveal'
import { Magnetic } from './fx/Magnetic'
import { Slot } from './fx/Slot'
import { INTRO_DELAY, useAfterIntro } from '../lib/intro'

// The 3D scene loads in its own chunk, after the text has painted.
// Start downloading the 3D scene right away, while the intro plays, so it is ready when the intro ends
const loadHeroScene = () => import('./three/HeroScene')
if (typeof window !== 'undefined') void loadHeroScene()
const HeroScene = lazy(loadHeroScene)

const ease = [0.22, 1, 0.36, 1] as const
const item = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: delay + INTRO_DELAY, ease },
})

/** Soft CSS stand-in shown while the 3D chunk loads, or if WebGL is unavailable. */
function SceneFallback() {
  return (
    <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
      <div className="h-[62%] w-[62%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#93c5fd,#2563eb_55%,#1e3a8a)] opacity-80 blur-[2px]" />
    </div>
  )
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? <SceneFallback /> : this.props.children
  }
}

const HEADLINE = 'Building Intelligent Software. Engineering Scalable Solutions.'

export function Hero() {
  const reduced = useReducedMotion() ?? false
  // The (already downloaded) 3D scene mounts as the intro starts fading, so it is drawn the moment the hero appears
  const introDone = useAfterIntro(0.85)
  const sectionRef = useRef<HTMLElement>(null)
  // 0 at the top of the page, 1 once the hero has scrolled out of view
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90])
  const textOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.25])
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -130])
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 0.88])
  const photoRotate = useTransform(scrollYProgress, [0, 1], [0, -4])

  // Cursor spotlight over the dot grid (CSS variables, no re-render)
  const onMove = (e: React.PointerEvent) => {
    const el = sectionRef.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={onMove}
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-28 pb-20 [--mx:70%] [--my:30%] sm:pt-32 lg:pt-36 lg:pb-28"
    >
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_35%,black,transparent_75%)]" />
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(260px_circle_at_var(--mx)_var(--my),black,transparent)] [background-image:radial-gradient(rgb(37_99_235/0.55)_1.2px,transparent_1.2px)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-[-10%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgb(59_130_246/0.16),transparent_65%)]" />

      <div className="container-page relative grid items-center gap-16 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
        <motion.div className="relative z-10" style={reduced ? undefined : { y: textY, opacity: textOpacity }}>
          <motion.p {...item(0)} className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white/80 px-3 py-1 text-[0.82rem] font-medium text-brand backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand/40 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            Python &amp; Full-Stack Developer<span className="hidden min-[420px]:inline">&nbsp;· B.Tech CSE &rsquo;27</span>
          </motion.p>

          <motion.p {...item(0.05)} className="mt-6 font-display text-lg font-semibold text-muted sm:text-xl">
            Hi, I&rsquo;m {personal.name}.
          </motion.p>

          <h1 id="hero-title" className="mt-3 text-[2.5rem] leading-[1.04] font-extrabold tracking-[-0.03em] sm:text-[3.4rem] lg:text-[4.1rem]">
            <WordReveal
              onMount
              delay={0.1 + INTRO_DELAY}
              text={HEADLINE}
              wordClass={(i) =>
                i >= 3 ? 'bg-gradient-to-r from-brand via-brand-2 to-accent bg-clip-text text-transparent' : undefined
              }
            />
          </h1>

          <motion.p {...item(0.45)} className="mt-6 max-w-xl text-[1.08rem] leading-relaxed text-muted">
            I&rsquo;m a Computer Science Engineering student and Software Developer passionate about building scalable
            applications, developing intelligent AI-powered systems, and creating meaningful digital experiences.
          </motion.p>

          <motion.ul {...item(0.5)} className="mt-7 flex flex-wrap gap-2" aria-label="Focus areas">
            {personal.identity.map((label) => (
              <li key={label} className="chip bg-white/80 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-brand to-accent" aria-hidden="true" />
                {label}
              </li>
            ))}
          </motion.ul>

          <motion.div {...item(0.56)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Magnetic>
              <Button
                href="#projects"
                className="w-full sm:w-auto"
                icon={<ArrowDown size={17} className="transition-transform group-hover:translate-y-0.5" />}
              >
                Explore My Work
              </Button>
            </Magnetic>
            <Magnetic>
              <Button
                variant="secondary"
                className="w-full sm:w-auto"
                href={personal.resumeUrl}
                external
                aria-label="View resume (opens Google Drive in a new tab)"
                icon={<FileText size={17} />}
              >
                View Resume
              </Button>
            </Magnetic>
          </motion.div>

          <motion.ul {...item(0.62)} className="mt-8 flex flex-wrap items-center gap-2" aria-label="Profiles">
            {[
              { ...socials.github, Icon: GithubIcon },
              { ...socials.linkedin, Icon: LinkedinIcon },
            ].map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in new tab)`}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white text-muted transition hover:-translate-y-0.5 hover:border-brand/40 hover:text-brand"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
            <li>
              <a
                href={socials.email.href}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-[0.92rem] font-medium text-muted transition hover:bg-surface hover:text-brand"
              >
                <Mail size={17} aria-hidden="true" />
                <span className="whitespace-nowrap">{personal.email}</span>
              </a>
            </li>
          </motion.ul>
        </motion.div>

        {/* Portrait (same as the original design), with the 3D scene behind it */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 + INTRO_DELAY, ease }}
          className="relative mx-auto w-full max-w-[360px] sm:max-w-[400px] lg:mx-0 lg:ml-auto"
        >
          <motion.div className="relative" style={reduced ? undefined : { y: photoY, scale: photoScale, rotate: photoRotate }}>
          <div className="pointer-events-none absolute -inset-x-[34%] -inset-y-[30%]">
            <SceneBoundary>
              <Suspense fallback={<SceneFallback />}>
                {introDone ? <HeroScene reduced={reduced} progress={scrollYProgress} /> : <SceneFallback />}
              </Suspense>
            </SceneBoundary>
          </div>

          {/* Where the traveling shape starts: over the hero's own blob, invisible here */}
          <Slot name="hero" hidden className="absolute -top-[16%] -right-[20%] h-[32%] w-[32%]" />
          <div aria-hidden="true" className="absolute -inset-4 rounded-[2.2rem] bg-gradient-to-br from-brand/15 via-surface to-accent/15" />
          <div aria-hidden="true" className="absolute -inset-4 rounded-[2.2rem] border border-brand/10" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white bg-surface shadow-lift">
            <img
              src={asset(personal.photo.large)}
              srcSet={`${asset(personal.photo.small)} 480w, ${asset(personal.photo.large)} 800w`}
              sizes="(min-width: 640px) 400px, 360px"
              width={800}
              height={1000}
              alt={personal.photo.alt}
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-[50%_25%]"
            />
          </div>

          <div className="absolute -bottom-6 left-1/2 w-[86%] -translate-x-1/2 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-soft sm:left-auto sm:-right-6 sm:w-auto sm:translate-x-0">
            <p className="font-mono text-[0.68rem] tracking-[0.14em] text-subtle uppercase">Latest internship</p>
            <p className="mt-0.5 text-[0.9rem] font-semibold text-ink">Call For Naukri · Jun – Dec 2026</p>
            <p className="text-[0.8rem] text-muted">React · Node.js · FastAPI</p>
          </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
