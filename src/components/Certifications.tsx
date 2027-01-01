import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { BadgeCheck, ExternalLink, RotateCw } from 'lucide-react'
import { certifications } from '../data/certifications'
import { Reveal } from './ui/Reveal'
import type { Certification } from '../data/types'

const ISSUER_STYLE: Record<string, string> = {
  'Red Hat': 'bg-red-50 text-red-700',
  Meta: 'bg-blue-50 text-blue-700',
  Amazon: 'bg-amber-50 text-amber-800',
}

/** A card that turns over in 3D (hover with a mouse, or tap / Enter) to show what the course covers */
function FlipCard({ c }: { c: Certification }) {
  const reduced = useReducedMotion()
  const [flipped, setFlipped] = useState(false)
  const face = 'backface-hidden absolute inset-0 flex flex-col rounded-2xl border p-5 text-left'
  return (
    <div className="h-44 [perspective:1000px] sm:h-56">
      <motion.button
        type="button"
        aria-pressed={flipped}
        aria-label={`${c.title}, ${c.issuer}${c.code ? `, ${c.code}` : ''}. ${c.focus}`}
        onClick={() => setFlipped((f) => !f)}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setFlipped(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setFlipped(false)}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 16 }}
        className="preserve-3d relative block h-full w-full rounded-2xl"
      >
        {/* Front */}
        <span aria-hidden="true" className={`${face} border-line bg-white shadow-soft`}>
          <span className="flex items-center justify-between">
            <span className={`rounded-md px-2 py-0.5 text-[0.72rem] font-semibold ${ISSUER_STYLE[c.issuer] ?? 'bg-surface text-brand'}`}>
              {c.issuer}
            </span>
            <BadgeCheck size={18} className="text-brand" />
          </span>
          <span className="mt-4 block flex-1 font-display text-[1rem] leading-snug font-bold text-ink">{c.title}</span>
          <span className="flex items-center justify-between">
            <span className="font-mono text-[0.75rem] text-subtle">{c.code ?? 'Certificate'}</span>
            <RotateCw size={14} className="text-subtle" />
          </span>
        </span>
        {/* Back */}
        <span
          aria-hidden="true"
          className={`${face} border-brand/20 bg-gradient-to-br from-brand to-brand-600 text-white shadow-lift [transform:rotateY(180deg)]`}
        >
          <span className="font-mono text-[0.68rem] tracking-[0.14em] text-white/70 uppercase">What it covers</span>
          <span className="mt-3 block flex-1 text-[0.95rem] leading-relaxed font-medium">{c.focus}</span>
          <span className="font-mono text-[0.72rem] text-white/70">
            {c.issuer}
            {c.code ? ` · ${c.code}` : ''}
          </span>
        </span>
      </motion.button>
    </div>
  )
}

export function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certifications-title" className="bg-bg-soft pb-20 sm:pb-24">
      <div className="container-page">
        <Reveal className="flex items-end justify-between gap-4">
          <h2 id="certifications-title" className="text-[1.5rem] font-bold sm:text-[1.75rem]">
            Certifications
          </h2>
          <p className="hidden text-[0.88rem] text-subtle sm:block">Hover or tap a card to turn it over</p>
        </Reveal>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {certifications.map((c, i) => (
            <li key={c.title}>
              <Reveal delay={0.04 * i}>
                <FlipCard c={c} />
                {c.verifyUrl && (
                  <a
                    href={c.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[0.82rem] font-semibold text-brand hover:underline"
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
