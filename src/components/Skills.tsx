import { motion } from 'motion/react'
import { skills } from '../data/skills'
import { SectionHeading } from './ui/SectionHeading'
import { Reveal } from './ui/Reveal'

// Layout: larger categories get wider cards so the grid fills evenly.
const SPAN: Record<string, string> = {
  Backend: 'lg:col-span-2',
  'AI / ML': 'lg:col-span-2',
  'Tools & Fundamentals': 'sm:col-span-2 lg:col-span-4',
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-24 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="skills-title"
          eyebrow="Technical skills"
          title="The toolkit behind the work."
          description="Languages, frameworks and tools I use across frontend, backend, data and machine learning."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((cat, i) => {
            const Icon = cat.icon
            return (
              <Reveal key={cat.title} delay={0.04 * i} className={SPAN[cat.title] ?? ''}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  className="group card relative h-full overflow-hidden p-6 transition-shadow duration-300 hover:shadow-lift"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgb(59_130_246/0.14),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="relative flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-surface text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[1.02rem] font-bold">{cat.title}</h3>
                      <p className="text-[0.8rem] text-subtle">{cat.blurb}</p>
                    </div>
                  </div>
                  <ul className="relative mt-5 flex flex-wrap gap-2">
                    {cat.skills.map((s) => (
                      <li
                        key={s}
                        className="rounded-lg border border-line bg-bg-soft px-2.5 py-1 text-[0.84rem] font-medium text-ink transition-colors duration-200 hover:border-brand/30 hover:bg-surface hover:text-brand"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
