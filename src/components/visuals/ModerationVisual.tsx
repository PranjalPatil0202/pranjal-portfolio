import { ShieldAlert, ShieldCheck } from 'lucide-react'

// Illustration of a moderation feed. Sample comments, not real model output.
const COMMENTS = [
  { text: 'Great explanation, this helped a lot!', lang: 'EN', flagged: false },
  { text: "You're an idiot, nobody wants you here.", lang: 'EN', flagged: true },
  { text: 'बहुत बढ़िया काम, धन्यवाद!', lang: 'HI', flagged: false },
  { text: 'Tum bilkul bekaar ho, chup raho.', lang: 'HI-Latn', flagged: true },
]

export function ModerationVisual() {
  return (
    <div
      role="img"
      aria-label="Illustration of a moderation dashboard: comments in English and Hindi labelled clean or flagged"
      className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft"
    >
      <div className="flex items-center justify-between border-b border-line bg-gradient-to-r from-ink to-[#1e293b] px-5 py-3.5">
        <p className="flex items-center gap-2 font-display text-[0.9rem] font-bold text-white">
          <ShieldCheck size={16} className="text-accent" aria-hidden="true" />
          Moderation queue
        </p>
        <span className="flex items-center gap-1.5 font-mono text-[0.65rem] text-white/70">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" /> live
        </span>
      </div>
      <ul className="divide-y divide-line">
        {COMMENTS.map((c) => (
          <li key={c.text} className="flex items-start gap-3 px-5 py-3.5">
            <span className="mt-0.5 w-12 shrink-0 rounded bg-bg-soft px-1.5 py-0.5 text-center font-mono text-[0.6rem] text-subtle">
              {c.lang}
            </span>
            <p className={`min-w-0 flex-1 text-[0.82rem] leading-snug ${c.flagged ? 'text-ink' : 'text-muted'}`}>{c.text}</p>
            {c.flagged ? (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-[0.66rem] font-semibold text-red-700">
                <ShieldAlert size={11} /> Flagged
              </span>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[0.66rem] font-semibold text-emerald-700">
                <ShieldCheck size={11} /> Clean
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
