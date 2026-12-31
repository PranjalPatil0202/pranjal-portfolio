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
