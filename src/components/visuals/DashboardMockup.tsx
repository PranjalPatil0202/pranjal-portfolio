import { Briefcase, CreditCard, LayoutDashboard, MessageSquare, Sparkles, Users } from 'lucide-react'

// Illustrative recreation of a hiring dashboard. Names and values are placeholders,
// not data from the live platform.
const CANDIDATES = [
  { initials: 'CA', name: 'Candidate A', fit: 'Strong match', w: '88%', tone: 'bg-brand' },
  { initials: 'CB', name: 'Candidate B', fit: 'Good match', w: '70%', tone: 'bg-brand-2' },
  { initials: 'CC', name: 'Candidate C', fit: 'Partial match', w: '46%', tone: 'bg-accent' },
]

export function DashboardMockup() {
  return (
    <div
      role="img"
      aria-label="Illustration of a hiring dashboard: a job posting with AI-ranked candidate matches"
      className="overflow-hidden rounded-2xl border border-line bg-white shadow-lift"
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-line bg-bg-soft px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
        <span className="ml-3 truncate rounded-md bg-white px-3 py-0.5 font-mono text-[0.68rem] text-subtle">
          company-admin / jobs
        </span>
      </div>

      <div className="grid grid-cols-[52px_1fr] sm:grid-cols-[150px_1fr]">
        {/* Sidebar */}
        <div className="space-y-1 border-r border-line bg-white p-2 sm:p-3">
          {[
            { I: LayoutDashboard, l: 'Dashboard' },
            { I: Briefcase, l: 'Jobs', active: true },
            { I: MessageSquare, l: 'Chats' },
            { I: Users, l: 'Candidates' },
            { I: CreditCard, l: 'Billing' },
          ].map(({ I, l, active }) => (
            <div
              key={l}
              className={`flex items-center gap-2 rounded-lg px-2 py-2 text-[0.75rem] font-medium ${
                active ? 'bg-surface text-brand' : 'text-subtle'
              }`}
            >
              <I size={15} className="shrink-0" />
              <span className="hidden sm:inline">{l}</span>
            </div>
          ))}
        </div>

        {/* Main */}
        <div className="min-w-0 bg-bg-soft p-3 sm:p-5">
          <div className="rounded-xl border border-line bg-white p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-display text-[0.95rem] font-bold text-ink">Backend Developer</p>
                <p className="text-[0.72rem] text-subtle">Full-time · On-site</p>
              </div>
              <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[0.68rem] font-semibold text-emerald-700">
                Active
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {['Python', 'REST APIs', 'PostgreSQL'].map((s) => (
                <span key={s} className="rounded-md bg-bg-soft px-2 py-0.5 text-[0.68rem] font-medium text-muted">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-brand/15 bg-white p-4">
            <p className="flex items-center gap-1.5 text-[0.75rem] font-semibold text-brand">
              <Sparkles size={13} aria-hidden="true" /> AI-recommended matches
            </p>
            <ul className="mt-3 space-y-3">
              {CANDIDATES.map((c) => (
                <li key={c.name} className="flex items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface font-mono text-[0.65rem] font-semibold text-brand">
                    {c.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-[0.78rem] font-semibold text-ink">{c.name}</p>
                      <p className="hidden shrink-0 text-[0.68rem] text-subtle min-[420px]:block">{c.fit}</p>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-bg-soft">
                      <div className={`h-full rounded-full ${c.tone}`} style={{ width: c.w }} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
