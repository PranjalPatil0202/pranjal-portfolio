import { Fragment } from 'react'
import { ArrowRight, Database, Layers, MonitorSmartphone, Server, Cpu } from 'lucide-react'

const STEPS = [
  { icon: MonitorSmartphone, title: 'React app', note: 'Job posted / resume added' },
  { icon: Server, title: 'Express API', note: 'Enqueues a matching job' },
  { icon: Layers, title: 'Redis queue', note: 'Holds jobs until processed' },
  { icon: Cpu, title: 'FastAPI matcher', note: 'Scores candidate vs. job' },
  { icon: Database, title: 'PostgreSQL', note: 'Scores saved, shown as matches' },
]

export function MatchingPipeline() {
  return (
    <figure className="rounded-2xl border border-line bg-white p-5 sm:p-6">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-display font-bold text-ink">Asynchronous matching pipeline</span>
        <span className="font-mono text-[0.72rem] text-subtle">request returns before scoring finishes</span>
      </figcaption>

      <ol className="mt-5 flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-0">
        {STEPS.map((s, i) => {
          const Icon = s.icon
          const isQueue = s.title === 'Redis queue'
          return (
            <Fragment key={s.title}>
              <li
                className={`flex flex-1 items-center gap-3 rounded-xl border p-3 lg:flex-col lg:items-start lg:p-4 ${
                  isQueue ? 'border-brand/30 bg-surface' : 'border-line bg-bg-soft'
                }`}
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${
                    isQueue ? 'bg-brand text-white' : 'bg-white text-brand'
                  }`}
                >
                  <Icon size={17} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[0.88rem] font-semibold text-ink">{s.title}</p>
                  <p className="text-[0.78rem] leading-snug text-muted">{s.note}</p>
                </div>
              </li>
              {i < STEPS.length - 1 && (
                <li aria-hidden="true" className="flex items-center justify-center py-0.5 lg:px-1.5 lg:py-0">
                  <svg width="28" height="12" viewBox="0 0 28 12" className="hidden text-brand/60 lg:block">
                    <line x1="0" y1="6" x2="22" y2="6" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="flow-line" />
                    <path d="M21 1l6 5-6 5" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                  <ArrowRight size={16} className="rotate-90 text-brand/60 lg:hidden" />
                </li>
              )}
            </Fragment>
          )
        })}
      </ol>
    </figure>
  )
}
