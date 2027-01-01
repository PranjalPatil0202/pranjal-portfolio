import type { Project } from './types'

export const projects: Project[] = [
  {
    id: 'call-for-naukri',
    index: '01',
    theme: { bg: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 60%, #1e40af 100%)', tone: 'dark', accent: '#a5f3fc' },
    tagline: 'Hiring, matched by AI.',
    name: 'Call For Naukri',
    category: 'AI-Powered Multi-Tenant Hiring Platform',
    summary:
      'A multi-tenant SaaS hiring platform that connects candidates and companies through AI-powered recruitment workflows.',
    problem:
      'Companies need to find the right candidates quickly, and candidates need to be seen for the roles they fit. Matching every resume against every job by hand does not scale, and running AI scoring inside a web request would make the app slow.',
    stack: ['React', 'Vite', 'Node.js', 'Express.js', 'Python FastAPI', 'PostgreSQL', 'Prisma', 'Redis', 'Ollama (Mistral)'],
    features: [
      'Multi-tenant architecture',
      'Candidate, company-admin and super-admin roles',
      'Subscription billing',
      'Real-time chat',
      'AI resume-to-job matching',
      'Candidate scoring against job requirements',
      'Asynchronous matching with a Redis job queue',
      'AI content generation with Ollama (Mistral)',
      'JWT and email-OTP authentication',
    ],
    architecture: [
      {
        title: 'React/Vite frontend',
        body: 'Separate experiences for candidates, company admins and super admins, served from one codebase.',
      },
      {
        title: 'Node.js / Express API',
        body: 'Handles tenants, jobs, billing, chat and authentication (JWT + email OTP), with PostgreSQL accessed through Prisma.',
      },
      {
        title: 'Redis job queue',
        body: 'Matching requests are queued instead of running inside the request, so the app responds immediately.',
      },
      {
        title: 'FastAPI matching service',
        body: 'A Python microservice scores candidates against job requirements; the scores are saved for the app to show as matches.',
      },
    ],
    contributions: [
      'Developed and tested REST APIs with PostgreSQL and Prisma',
      'Worked on JWT and email-OTP authentication',
      'Integrated Ollama (Mistral) for AI content generation',
      'Tested APIs with Postman and Thunder Client',
      'Built frontend V1/V2 UI improvements',
      'Performed application performance analysis',
    ],
    links: [{ label: 'Visit callfornaukri.com', href: 'https://callfornaukri.com', kind: 'live' }],
  },
  {
    id: 'resumeiq',
    index: '02',
    theme: { bg: 'linear-gradient(135deg, #eff6ff 0%, #e0f2fe 100%)', tone: 'light', accent: '#2563eb' },
    tagline: 'Resumes, read by NLP.',
    name: 'ResumeIQ',
    category: 'AI-Powered Resume Analyzer & Job Recommendation System',
    summary:
      'A full-stack web application that analyzes uploaded resumes and recommends relevant job opportunities using NLP techniques.',
    problem:
      'Job seekers rarely know which of their skills a role is looking for. ResumeIQ reads a resume, pulls out the skills and suggests jobs that fit them.',
    stack: ['Django', 'Django REST Framework', 'React.js', 'Scikit-learn', 'NLP', 'JWT'],
    features: [
      'Resume upload and parsing',
      'NLP-based analysis',
      'Skill-based job matching',
      'Personalized job recommendations',
      'RESTful APIs with Django',
      'Interactive React dashboard',
      'JWT authentication',
    ],
    architecture: [
      {
        title: 'React dashboard',
        body: 'The user signs in, uploads a resume and sees the extracted skills and job recommendations.',
      },
      {
        title: 'Django REST API',
        body: 'Django REST Framework endpoints authenticate requests with JWT, accept the PDF and extract its text for NLP-based skill extraction.',
      },
      {
        title: 'Skill matching',
        body: 'Skills are compared with job requirements using TF-IDF vectors and cosine similarity, and the ranked recommendations are returned to the dashboard as JSON.',
      },
    ],
    links: [
      {
        label: 'Live project',
        href: 'https://resume-iq-job-fit-analyzer.vercel.app',
        kind: 'live',
      },
      { label: 'Source code', href: 'https://github.com/PranjalPatil0202/ResumeIQ-JobFit-Analyzer', kind: 'github' },
    ],
  },
  {
    id: 'toxicshield',
    index: '03',
    theme: { bg: 'linear-gradient(135deg, #0f172a 0%, #172554 100%)', tone: 'dark', accent: '#67e8f9' },
    tagline: 'Comments, moderated live.',
    name: 'ToxicShield AI',
    category: 'AI-Powered Offensive Comment Detection System',
    summary:
      'A full-stack moderation system that uses Hugging Face Transformers to detect offensive comments across languages.',
    problem:
      'Online communities need to catch abusive comments quickly, often in more than one language, without a person reading every message.',
    stack: ['Python', 'React', 'FastAPI', 'MongoDB', 'Hugging Face Transformers', 'NLP', 'Machine Learning'],
    features: [
      'Multilingual detection (English, Hindi, Hinglish)',
      'AI-based text classification',
      'Offensive comment analysis',
      'Real-time moderation',
      'Secure REST APIs',
      'JWT authentication',
    ],
    architecture: [
      {
        title: 'React interface',
        body: 'Users submit comments for analysis; a dashboard shows a live moderation feed over WebSockets.',
      },
      {
        title: 'FastAPI backend',
        body: 'JWT-secured REST endpoints receive text, run it through the model and return the verdict; results are pushed to connected clients in real time.',
      },
      {
        title: 'Transformer model + MongoDB',
        body: 'A DistilBERT model (Hugging Face Transformers) classifies English, Hindi and Hinglish text; MongoDB stores analyzed comments and moderation logs.',
      },
    ],
    links: [
      { label: 'Live project', href: 'https://toxicshield-ai.vercel.app/', kind: 'live' },
      { label: 'Source code', href: 'https://github.com/PranjalPatil0202/toxicshield-ai', kind: 'github' },
    ],
  },
]
