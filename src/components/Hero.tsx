import { motion } from 'motion/react'
import { ArrowDown, FileText, Mail } from 'lucide-react'
import { asset, personal, socials } from '../data/personal'
import { Button } from './ui/Button'
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons'

const ease = [0.22, 1, 0.36, 1] as const
const item = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
})

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-36 lg:pb-28">
      {/* Background: dot grid fading out + one soft glow */}
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_35%,black,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgb(59_130_246/0.18),transparent_65%)]"
      />

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <motion.p {...item(0)} className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-surface px-3 py-1 text-[0.82rem] font-medium text-brand">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand/40 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            Python Developer Intern · B.Tech CSE &rsquo;27
          </motion.p>

          <motion.p {...item(0.05)} className="mt-6 font-display text-lg font-semibold text-muted sm:text-xl">
            Hi, I&rsquo;m {personal.name}.
          </motion.p>

          <motion.h1
            {...item(0.1)}
            id="hero-title"
            className="mt-3 text-[2.5rem] leading-[1.04] font-extrabold tracking-[-0.03em] sm:text-[3.4rem] lg:text-[4rem]"
          >
            Building Intelligent Software.{' '}
            <span className="bg-gradient-to-r from-brand via-brand-2 to-accent bg-clip-text text-transparent">
              Engineering Scalable Solutions.
            </span>
          </motion.h1>

          <motion.p {...item(0.18)} className="mt-6 max-w-xl text-[1.08rem] leading-relaxed text-muted">
            I&rsquo;m a Computer Science Engineering student and Software Developer passionate about building scalable
            applications, developing intelligent AI-powered systems, and creating meaningful digital experiences.
          </motion.p>

          <motion.ul {...item(0.24)} className="mt-7 flex flex-wrap gap-2" aria-label="Focus areas">
            {personal.identity.map((label) => (
              <li key={label} className="chip">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-brand to-accent" aria-hidden="true" />
                {label}
              </li>
            ))}
          </motion.ul>

          <motion.div {...item(0.3)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="#projects" icon={<ArrowDown size={17} className="transition-transform group-hover:translate-y-0.5" />}>
              Explore My Work
            </Button>
            <Button
              variant="secondary"
              href={personal.resumeUrl}
              external
              aria-label="View resume (opens Google Drive in a new tab)"
              icon={<FileText size={17} />}
            >
              View Resume
            </Button>
          </motion.div>

          <motion.ul {...item(0.36)} className="mt-8 flex flex-wrap items-center gap-2" aria-label="Profiles">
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
        </div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="relative mx-auto w-full max-w-[360px] sm:max-w-[400px] lg:mx-0 lg:ml-auto"
        >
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

          {/* Small CSS 3D cube, purely decorative */}
          <div aria-hidden="true" className="absolute -top-7 -left-7 h-14 w-14 [perspective:400px] sm:-left-10">
            <div className="cube relative h-14 w-14 [--h:28px]">
              <span /><span /><span /><span /><span /><span />
            </div>
          </div>

          <div className="absolute -bottom-6 left-1/2 w-[86%] -translate-x-1/2 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-soft sm:left-auto sm:-right-6 sm:w-auto sm:translate-x-0">
            <p className="font-mono text-[0.68rem] tracking-[0.14em] text-subtle uppercase">Currently</p>
            <p className="mt-0.5 text-[0.9rem] font-semibold text-ink">Working on Call For Naukri</p>
            <p className="text-[0.8rem] text-muted">React · Node.js · FastAPI</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
