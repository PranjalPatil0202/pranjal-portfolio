import { ArrowUpRight } from 'lucide-react'
import github from '../data/github.json'
import { socials } from '../data/personal'
import { Reveal } from './ui/Reveal'
import { Tilt } from './fx/Tilt'
import { GithubIcon } from './ui/BrandIcons'

interface Repo {
  name: string
  description: string | null
  language: string | null
  url: string
  homepage: string | null
  pushedAt: string
}

// Two soft pastel tints per language for the glow behind the frosted glass on hover
const GLOW: Record<string, [string, string]> = {
  Python: ['#bfdbfe', '#fde68a'],
  JavaScript: ['#fef08a', '#fed7aa'],
  TypeScript: ['#bfdbfe', '#c7d2fe'],
  Java: ['#fed7aa', '#fde68a'],
}
const DEFAULT_GLOW: [string, string] = ['#bfdbfe', '#a5f3fc']

const LANG_COLOR: Record<string, string> = {
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  Java: '#b07219',
  CSS: '#663399',
  'Jupyter Notebook': '#DA5B0B',
}

const fmt = new Intl.DateTimeFormat('en-IN', { month: 'short', year: 'numeric' })

/** Real public repos fetched at build time. Hidden entirely if the fetch failed. */
export function GitHubActivity() {
  const repos = (github.repos as Repo[]).slice(0, 6)
  if (!repos.length) return null

  return (
    <section id="github" aria-labelledby="github-title" className="bg-bg-soft pb-24 sm:pb-28">
      <div className="container-page">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="github-title" className="text-[1.5rem] font-bold sm:text-[1.75rem]">
              Recently on GitHub
            </h2>
            <p className="mt-1 text-[0.88rem] text-subtle">Public repositories, most recently updated first</p>
          </div>
          <a
            href={socials.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-line bg-white px-4 text-[0.88rem] font-semibold text-ink transition hover:border-brand/40 hover:text-brand"
          >
            <GithubIcon className="h-4 w-4" />@{socials.github.handle}
          </a>
        </Reveal>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((r, i) => (
            <li key={r.name}>
              <Reveal delay={0.04 * i} className="h-full">
                <Tilt max={5} className="h-full">
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group card glass-card flex h-full flex-col p-5 transition duration-300 hover:border-brand/30 hover:shadow-lift"
                >
                  {/* Hover: a language-coloured glow swirls behind frosted glass, and a light streak sweeps across */}
                  <span aria-hidden="true" className="glass-glow">
                    <span style={{ background: (GLOW[r.language ?? ''] ?? DEFAULT_GLOW)[0] }} />
                    <span style={{ background: (GLOW[r.language ?? ''] ?? DEFAULT_GLOW)[1] }} />
                  </span>
                  <span aria-hidden="true" className="glass-frost" />
                  <span aria-hidden="true" className="glass-shine" />
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-mono text-[0.9rem] font-semibold break-all text-ink group-hover:text-brand">{r.name}</h3>
                    <ArrowUpRight size={16} className="shrink-0 text-subtle transition group-hover:text-brand" aria-hidden="true" />
                  </div>
                  <p className="mt-2 flex-1 text-[0.86rem] leading-relaxed text-muted">{r.description}</p>
                  <div className="mt-4 flex items-center gap-4 text-[0.76rem] text-subtle">
                    {r.language && (
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: LANG_COLOR[r.language] ?? '#94a3b8' }} aria-hidden="true" />
                        {r.language}
                      </span>
                    )}
                    <span>Updated {fmt.format(new Date(r.pushedAt))}</span>
                  </div>
                </a>
                </Tilt>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
