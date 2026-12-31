import { projects } from '../data/projects'
import { SectionHeading } from './ui/SectionHeading'
import { ProjectShowcase } from './ProjectShowcase'
import { ProjectCard } from './ProjectCard'
import { ResumeVisual } from './visuals/ResumeVisual'
import { ModerationVisual } from './visuals/ModerationVisual'

export function Projects() {
  const [flagship, resumeiq, toxicshield] = projects
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-24 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="projects-title"
            eyebrow="Featured projects"
            title="Selected work."
            description="A production hiring platform from my internship, and two AI projects I built end to end."
          />
          <nav aria-label="Projects" className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <ul className="flex w-max gap-2">
              {projects.map((p) => (
                <li key={p.id}>
                  <a
                    href={`#${p.id}`}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-[0.85rem] font-medium text-muted transition hover:border-brand/40 hover:text-brand"
                  >
                    <span className="font-mono text-[0.72rem] text-brand">{p.index}</span>
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14">
          <ProjectShowcase project={flagship} />
        </div>

        <div className="mt-24 space-y-24 sm:mt-28 sm:space-y-28">
          <ProjectCard project={resumeiq} visual={<ResumeVisual />} accent="brand" />
          <ProjectCard project={toxicshield} visual={<ModerationVisual />} accent="ink" reverse />
        </div>
      </div>
    </section>
  )
}
