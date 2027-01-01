import { Code2, LayoutTemplate, Server, Database, Cloud, BrainCircuit, Wrench } from 'lucide-react'
import type { SkillCategory } from './types'

export const skills: SkillCategory[] = [
  { title: 'Languages', icon: Code2, blurb: 'Core programming languages', skills: ['Python', 'Java', 'JavaScript'] },
  { title: 'Frontend', icon: LayoutTemplate, blurb: 'Interfaces and dashboards', skills: ['React.js', 'Vite', 'HTML', 'CSS'] },
  {
    title: 'Backend',
    icon: Server,
    blurb: 'APIs, services and auth',
    skills: ['FastAPI', 'Flask', 'Django', 'Node.js', 'Express.js', 'Prisma', 'JWT Authentication'],
  },
  { title: 'Databases', icon: Database, blurb: 'Relational and document stores', skills: ['PostgreSQL', 'MySQL', 'MongoDB'] },
  { title: 'DevOps & Cloud', icon: Cloud, blurb: 'Containers and infrastructure', skills: ['Docker', 'Linux', 'AWS'] },
  {
    title: 'AI / ML',
    icon: BrainCircuit,
    blurb: 'Models, NLP and LLMs',
    skills: ['Machine Learning', 'NLP', 'Scikit-learn', 'Pandas', 'NumPy', 'LLM Integration (Ollama)'],
  },
  {
    title: 'Tools & Fundamentals',
    icon: Wrench,
    blurb: 'Workflow and computer science',
    skills: ['Git', 'GitHub', 'Postman', 'Render', 'Vercel', 'DSA', 'OOP', 'DBMS', 'REST APIs'],
  },
]

/**
 * Which projects actually use each skill (from the resume and the project repos).
 * Keys must match skill names above; values are project ids from projects.ts.
 * Skills without verified project use are left out and shown without a link.
 */
export const skillEvidence: Record<string, string[]> = {
  Python: ['call-for-naukri', 'resumeiq', 'toxicshield'],
  JavaScript: ['call-for-naukri', 'resumeiq', 'toxicshield'],
  'React.js': ['call-for-naukri', 'resumeiq', 'toxicshield'],
  Vite: ['call-for-naukri', 'resumeiq', 'toxicshield'],
  FastAPI: ['call-for-naukri', 'toxicshield'],
  Django: ['resumeiq'],
  'Node.js': ['call-for-naukri'],
  'Express.js': ['call-for-naukri'],
  Prisma: ['call-for-naukri'],
  'JWT Authentication': ['call-for-naukri', 'resumeiq', 'toxicshield'],
  PostgreSQL: ['call-for-naukri'],
  MongoDB: ['toxicshield'],
  Docker: ['toxicshield'],
  'Machine Learning': ['resumeiq', 'toxicshield'],
  NLP: ['resumeiq', 'toxicshield'],
  'Scikit-learn': ['resumeiq'],
  'LLM Integration (Ollama)': ['call-for-naukri'],
  Postman: ['call-for-naukri'],
  Vercel: ['resumeiq', 'toxicshield'],
  'REST APIs': ['call-for-naukri', 'resumeiq', 'toxicshield'],
}
