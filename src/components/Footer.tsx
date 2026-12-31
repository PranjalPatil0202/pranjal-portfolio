import { Mail } from 'lucide-react'
import { personal, socials } from '../data/personal'
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display font-bold text-ink">{personal.name}</p>
          <p className="mt-1 text-[0.88rem] text-muted">{personal.title}</p>
        </div>
        <div className="flex flex-col gap-4 sm:items-end">
          <ul className="flex items-center gap-1" aria-label="Social links">
            <li>
              <a href={socials.github.href} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in new tab)" className="grid h-10 w-10 place-items-center rounded-lg text-muted transition hover:bg-surface hover:text-brand">
                <GithubIcon className="h-[18px] w-[18px]" />
              </a>
            </li>
            <li>
              <a href={socials.linkedin.href} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in new tab)" className="grid h-10 w-10 place-items-center rounded-lg text-muted transition hover:bg-surface hover:text-brand">
                <LinkedinIcon className="h-[18px] w-[18px]" />
              </a>
            </li>
            <li>
              <a href={socials.email.href} aria-label={`Email ${personal.email}`} className="grid h-10 w-10 place-items-center rounded-lg text-muted transition hover:bg-surface hover:text-brand">
                <Mail size={18} aria-hidden="true" />
              </a>
            </li>
          </ul>
          <p className="text-[0.82rem] text-subtle">© {year} {personal.fullName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
