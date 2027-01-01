import { projects } from '../data/projects'
import { SectionHeading } from './ui/SectionHeading'
import { ProjectShowcase } from './ProjectShowcase'
import { ProjectCard } from './ProjectCard'
import { ResumeVisual } from './visuals/ResumeVisual'
import { ModerationVisual } from './visuals/ModerationVisual'
import { StackedCards } from './fx/StackedCards'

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
          <StackedCards
            items={[
              <ProjectShowcase key="cfn" project={flagship} />,
              <div key="riq" className="rounded-[2rem] border border-line bg-white p-5 shadow-soft sm:p-10 lg:p-12">
                <ProjectCard project={resumeiq} visual={<ResumeVisual />} accent="brand" />
              </div>,
              <div key="ts" className="rounded-[2rem] border border-line bg-white p-5 shadow-soft sm:p-10 lg:p-12">
                <ProjectCard project={toxicshield} visual={<ModerationVisual />} accent="ink" reverse />
              </div>,
            ]}
          />
        </div>
      </div>
    </section>
  )
}
