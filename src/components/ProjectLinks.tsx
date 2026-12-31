import { ArrowUpRight } from 'lucide-react'
import type { ProjectLink } from '../data/types'
import { Button } from './ui/Button'
import { GithubIcon } from './ui/BrandIcons'

export function ProjectLinks({ links, name }: { links: ProjectLink[]; name: string }) {
  if (!links.length) return null
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      {links.map((l) => (
        <Button
          key={l.href}
          href={l.href}
          external
          variant={l.kind === 'live' ? 'primary' : 'secondary'}
          aria-label={`${l.label}: ${name} (opens in new tab)`}
          icon={
            l.kind === 'live' ? (
              <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            ) : undefined
          }
        >
          {l.kind === 'github' && <GithubIcon className="h-4 w-4" />}
          {l.label}
        </Button>
      ))}
    </div>
  )
}

export function IllustrationNote() {
  return <p className="mt-2.5 text-right font-mono text-[0.68rem] text-subtle">Illustration · sample data</p>
}
