import { BadgeCheck, ExternalLink } from 'lucide-react'
import { certifications } from '../data/certifications'
import { Reveal } from './ui/Reveal'

const ISSUER_STYLE: Record<string, string> = {
  'Red Hat': 'bg-red-50 text-red-700',
  Meta: 'bg-blue-50 text-blue-700',
  Amazon: 'bg-amber-50 text-amber-800',
}

export function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certifications-title" className="bg-bg-soft pb-20 sm:pb-24">
      <div className="container-page">
        <Reveal className="flex items-end justify-between gap-4">
          <h2 id="certifications-title" className="text-[1.5rem] font-bold sm:text-[1.75rem]">
            Certifications
          </h2>
          <p className="hidden text-[0.88rem] text-subtle sm:block">{certifications.length} credentials</p>
        </Reveal>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {certifications.map((c, i) => (
            <li key={c.title}>
              <Reveal
                delay={0.04 * i}
                className="card flex h-full flex-col p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="flex items-center justify-between">
                  <span className={`rounded-md px-2 py-0.5 text-[0.72rem] font-semibold ${ISSUER_STYLE[c.issuer] ?? 'bg-surface text-brand'}`}>
                    {c.issuer}
                  </span>
                  <BadgeCheck size={18} className="text-brand" aria-hidden="true" />
                </div>
                <h3 className="mt-4 flex-1 text-[0.98rem] leading-snug font-bold">{c.title}</h3>
                {c.code && <p className="mt-3 font-mono text-[0.75rem] text-subtle">{c.code}</p>}
                {c.verifyUrl && (
                  <a
                    href={c.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-[0.82rem] font-semibold text-brand hover:underline"
                  >
                    Verify <ExternalLink size={13} aria-hidden="true" />
                  </a>
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
