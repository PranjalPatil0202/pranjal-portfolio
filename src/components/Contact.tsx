import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { personal, socials } from '../data/personal'
import { Reveal } from './ui/Reveal'
import { WordReveal } from './fx/WordReveal'
import { Button } from './ui/Button'
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons'
import { PixelDissolve } from './fx/PixelDissolve'
import { Slot } from './fx/Slot'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unavailable (e.g. insecure context): fall back to the mailto link
      window.location.href = socials.email.href
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-bg-soft">
      {/* The page dissolves into the dark contact section, square by square */}
      <PixelDissolve color="#0f172a" className="h-[34vh] min-h-[180px]" />
      <div className="relative overflow-hidden bg-ink pt-10 pb-24 text-white sm:pb-32">
        <div aria-hidden="true" className="absolute inset-0 [background-image:radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
        <div aria-hidden="true" className="absolute top-0 -right-24 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgb(37_99_235/0.45),transparent_65%)]" />
        <div aria-hidden="true" className="absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgb(6_182_212/0.22),transparent_65%)]" />
        {/* The traveling shape ends here, glowing behind the contact links */}
        <Slot name="contact" color="#3b82f6" className="absolute top-[12%] right-[5%] hidden h-[min(340px,28vw)] w-[min(340px,28vw)] lg:block" />

        <div className="container-page relative z-[2]">
        <Reveal>
          <div className="relative grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="eyebrow !text-accent">
                <span className="h-px w-6 bg-accent" aria-hidden="true" />
                Contact
              </p>
              <h2 id="contact-title" className="mt-4 text-[2.3rem] leading-[1.05] font-extrabold !text-white sm:text-[3.2rem]">
                <WordReveal text="Let’s Build Something Meaningful." />
              </h2>
              <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-white/70">
                I&rsquo;m always interested in connecting with developers, engineers, recruiters and people working on
                innovative technology.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href={socials.email.href} className="!bg-white !text-ink hover:!bg-surface" icon={<Mail size={17} />}>
                  Email me
                </Button>
                <button
                  type="button"
                  onClick={copy}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/20 px-5 text-[0.95rem] font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
                >
                  {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
                  {copied ? 'Copied' : 'Copy email'}
                </button>
                <span className="sr-only" role="status" aria-live="polite">
                  {copied ? 'Email address copied to clipboard' : ''}
                </span>
              </div>
            </div>

            <ul className="grid gap-3">
              {[
                { ...socials.email, Icon: Mail, external: false },
                { ...socials.linkedin, Icon: LinkedinIcon, external: true },
                { ...socials.github, Icon: GithubIcon, external: true },
              ].map(({ label, href, handle, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur-md transition hover:border-white/25 hover:bg-white/[0.08]"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-white">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.76rem] text-white/55">{label}</span>
                      <span className="block truncate text-[0.92rem] font-medium text-white">{handle}</span>
                    </span>
                    <ArrowUpRight size={17} className="shrink-0 text-white/50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" aria-hidden="true" />
                    {external && <span className="sr-only">(opens in new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        </div>
      </div>
    </section>
  )
}
