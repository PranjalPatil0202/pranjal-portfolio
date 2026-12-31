import { ArrowRight, FileText, Sparkles } from 'lucide-react'

// Illustration of the ResumeIQ flow. Sample skills and roles, not real output.
const SKILLS = ['Python', 'Django', 'React', 'SQL', 'REST APIs', 'Git']
const ROLES = [
  { role: 'Backend Developer', fit: 'High fit' },
  { role: 'Full-Stack Developer', fit: 'High fit' },
  { role: 'Python Developer', fit: 'Good fit' },
]

export function ResumeVisual() {
  return (
    <div
      role="img"
      aria-label="Illustration: an uploaded resume is parsed into skills, which produce job recommendations"
      className="relative grid gap-3 rounded-2xl border border-line bg-gradient-to-br from-surface via-white to-white p-4 sm:grid-cols-[0.8fr_auto_1.2fr] sm:items-center sm:p-6"
    >
      {/* Resume document */}
      <div className="rounded-xl border border-line bg-white p-4 shadow-soft">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-surface text-brand">
            <FileText size={16} />
          </span>
          <div>
            <p className="text-[0.75rem] font-semibold text-ink">resume.pdf</p>
            <p className="text-[0.65rem] text-subtle">Uploaded</p>
          </div>
        </div>
        <div className="mt-4 space-y-2" aria-hidden="true">
          <div className="h-2 w-3/4 rounded bg-ink/10" />
          <div className="h-1.5 w-full rounded bg-ink/5" />
          <div className="h-1.5 w-5/6 rounded bg-ink/5" />
          <div className="h-1.5 w-2/3 rounded bg-brand/25" />
          <div className="h-1.5 w-full rounded bg-ink/5" />
          <div className="h-1.5 w-1/2 rounded bg-brand/25" />
        </div>
      </div>

      <ArrowRight size={18} className="mx-auto rotate-90 text-brand/60 sm:rotate-0" aria-hidden="true" />

      <div className="space-y-3">
        <div className="rounded-xl border border-line bg-white p-4">
          <p className="font-mono text-[0.65rem] tracking-[0.14em] text-subtle uppercase">Extracted skills</p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {SKILLS.map((s) => (
              <span key={s} className="rounded-md bg-surface px-2 py-0.5 text-[0.72rem] font-medium text-brand">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-line bg-white p-4">
          <p className="flex items-center gap-1.5 font-mono text-[0.65rem] tracking-[0.14em] text-subtle uppercase">
            <Sparkles size={12} className="text-brand" /> Recommended jobs
          </p>
          <ul className="mt-2.5 divide-y divide-line">
            {ROLES.map((r) => (
              <li key={r.role} className="flex items-center justify-between gap-2 py-1.5 text-[0.78rem]">
                <span className="font-medium text-ink">{r.role}</span>
                <span className="shrink-0 text-[0.7rem] text-subtle">{r.fit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
