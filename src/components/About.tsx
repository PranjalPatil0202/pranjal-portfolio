import { GraduationCap } from 'lucide-react'
import { personal } from '../data/personal'
import { Reveal } from './ui/Reveal'
import { CountUp } from './fx/CountUp'

const FOCUS = [
  { k: 'Full-stack', v: 'React interfaces backed by Node.js, Django and FastAPI services.' },
  { k: 'Backend & APIs', v: 'REST APIs, PostgreSQL with Prisma, JWT and email-OTP authentication.' },
  { k: 'Multi-tenant SaaS', v: 'Role-based platforms where many companies share one product.' },
  { k: 'AI / ML & NLP', v: 'Resume analysis, toxicity detection and LLM integration with Ollama.' },
]

export function About() {
  const [degree, ...school] = personal.education
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line bg-bg-soft py-24 sm:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">
            <span className="h-px w-6 bg-brand" aria-hidden="true" />
            About
          </p>
          <h2 id="about-title" className="mt-4 text-[2.4rem] leading-[1.02] font-extrabold sm:text-[3.4rem]">
            Beyond <br className="hidden sm:block" />
            the Code.
          </h2>

          <div className="mt-10 card overflow-hidden">
            <div className="flex items-start gap-4 border-b border-line bg-gradient-to-br from-surface to-white p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand text-white">
                <GraduationCap size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="font-display font-bold text-ink">{degree.degree}</p>
                <p className="mt-0.5 text-[0.92rem] text-muted">{degree.school}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="chip !border-brand/20 !bg-white !text-brand">{degree.result}</span>
                  <span className="font-mono text-[0.78rem] text-subtle">{degree.period}</span>
                </div>
              </div>
            </div>
            <ul className="divide-y divide-line">
              {school.map((s) => (
                <li key={s.degree} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-6 py-4">
                  <div>
                    <p className="text-[0.93rem] font-semibold text-ink">{s.degree}</p>
                    <p className="text-[0.85rem] text-muted">{s.school}</p>
                  </div>
                  <p className="font-mono text-[0.78rem] text-subtle">
                    {s.period} · <span className="text-ink">{s.result}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:pt-14">
          <Reveal delay={0.05}>
            <p className="font-display text-[1.45rem] leading-snug font-semibold text-ink sm:text-[1.7rem]">
              I&rsquo;m a Computer Science Engineering student at PCET&rsquo;s Pimpri Chinchwad University with a{' '}
              <span className="text-brand">
                CGPA of <CountUp to={9.1} decimals={1} />
              </span>, and a Python and full-stack developer who likes turning
              ideas into working, production-minded software.
            </p>
            <div className="mt-6 space-y-4 text-[1.04rem] leading-relaxed text-muted">
              <p>
                As a Python Developer Intern at Bhalchandraya Innovative Services (June – December 2026), I worked on Call For Naukri, a
                multi-tenant AI job platform. My work there covered REST API development and testing, PostgreSQL with
                Prisma, JWT and email-OTP authentication, Ollama (Mistral) integration and frontend improvements.
              </p>
              <p>
                Outside work, my projects lean into AI: ResumeIQ analyzes resumes and recommends jobs with NLP, and
                ToxicShield AI detects offensive comments with Transformer models. I care about clean APIs, systems
                that stay fast as they grow, and strong fundamentals in data structures, OOP and databases.
              </p>
            </div>
          </Reveal>

          <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {FOCUS.map((f, i) => (
              <Reveal key={f.k} delay={0.05 * i} className="bg-white p-6">
                <dt className="flex items-center gap-2 font-display font-bold text-ink">
                  <span className="font-mono text-[0.72rem] text-brand">0{i + 1}</span>
                  {f.k}
                </dt>
                <dd className="mt-2 text-[0.93rem] leading-relaxed text-muted">{f.v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
