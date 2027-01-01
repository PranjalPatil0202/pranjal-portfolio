import type { Experience } from './types'

export const experience: Experience[] = [
  {
    role: 'Python Developer Intern',
    company: 'Bhalchandraya Innovative Services Pvt. Ltd.',
    period: 'Jun 2026 – Dec 2026',
    status: 'Completed',
    location: 'Pimpri, Pune · On-site',
    summary:
      'Worked on Call For Naukri, a multi-tenant AI job platform with a React/Vite frontend, a Node.js/Express backend and a Python FastAPI resume-matching service.',
    points: [
      'Developed and tested REST APIs using PostgreSQL and Prisma, with JWT and email-OTP authentication.',
      'Integrated Ollama (Mistral) for AI content generation.',
      'Tested APIs using Postman and Thunder Client.',
      'Built frontend V1/V2 UI improvements and performed application performance analysis.',
    ],
    tags: ['React', 'Vite', 'Node.js', 'Express', 'FastAPI', 'PostgreSQL', 'Prisma', 'JWT', 'Ollama'],
  },
  {
    role: 'Zero Trust Cloud Security Virtual Internship',
    company: 'Zscaler',
    period: '10 weeks',
    summary: 'Gained hands-on knowledge of cloud security concepts.',
    points: ['Zero Trust architecture', 'Authentication', 'Access control', 'Cloud security fundamentals'],
    tags: ['Zero Trust', 'Cloud Security'],
  },
]
