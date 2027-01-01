import { achievements } from '../data/achievements'
import { SectionHeading } from './ui/SectionHeading'
import { Reveal } from './ui/Reveal'
import { CountUp } from './fx/CountUp'
import { Tilt } from './fx/Tilt'

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="border-t border-line bg-bg-soft pt-24 pb-16 sm:pt-28">
      <div className="container-page">
        <SectionHeading id="achievements-title" eyebrow="Achievements" title="Milestones along the way." />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a, i) => {
            const Icon = a.icon
            return (
              <li key={a.title}>
                <Reveal delay={0.05 * i} className="h-full">
                <Tilt className="h-full">
                <div className="group card h-full p-6 transition-shadow duration-300 hover:shadow-lift">
                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-surface text-brand transition-transform duration-300 group-hover:-rotate-6">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[0.72rem] text-subtle">0{i + 1}</span>
                  </div>
                  {a.count ? (
                    <h3 className="mt-5">
                      <span className="block font-display text-[2.4rem] leading-none font-extrabold tracking-tight text-brand">
                        <CountUp to={a.count.to} suffix={a.count.suffix} />
                      </span>
                      <span className="mt-2 block text-[1.05rem] font-bold">{a.count.label}</span>
                    </h3>
                  ) : (
                    <h3 className="mt-5 text-[1.05rem] font-bold">{a.title}</h3>
                  )}
                  <p className="mt-1.5 text-[0.9rem] leading-relaxed text-muted">{a.detail}</p>
                </div>
                </Tilt>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
