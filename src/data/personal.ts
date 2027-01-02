import type { SocialLink } from './types'

export const personal = {
  name: 'Pranjal Patil',
  fullName: 'Pranjal Nandu Patil',
  initials: 'PP',
  title: 'Software Engineer | Full-Stack Developer | AI/ML Enthusiast',
  email: 'pranjal9814patil@gmail.com',
  /** Public Google Drive link to the resume (opens Drive's viewer, which has a Download button) */
  resumeUrl: 'https://drive.google.com/file/d/1uWoEwXIvRkFYW8qGwpoFx0kFYzMxBa0D/view',
  photo: {
    small: 'images/pranjal-480.webp',
    large: 'images/pranjal-800.webp',
    alt: 'Portrait of Pranjal Patil in a navy blazer',
  },
  identity: ['Software Engineering', 'Full-Stack Development', 'Backend Engineering', 'AI/ML & LLM Integration'],
  education: [
    {
      school: "PCET's Pimpri Chinchwad University, Pune",
      degree: 'B.Tech in Computer Science Engineering',
      period: '2023 – 2027',
      result: 'CGPA 9.09',
    },
    {
      school: 'S.B. Patil College of Science and Commerce, Ravet',
      degree: 'Higher Secondary Certificate (HSC)',
      period: '2021 – 2023',
      result: '73.33%',
    },
    {
      school: 'S.B. Patil Public School, Ravet',
      degree: 'Secondary School Certificate (SSC)',
      period: '2020 – 2021',
      result: '87.5%',
    },
  ],
} as const

export const socials: Record<'github' | 'linkedin' | 'email', SocialLink> = {
  github: { label: 'GitHub', href: 'https://github.com/PranjalPatil0202', handle: 'PranjalPatil0202' },
  linkedin: {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/pranjal-patil-a98882292',
    handle: 'pranjal-patil-a98882292',
  },
  email: { label: 'Email', href: `mailto:${personal.email}`, handle: personal.email },
}

/** Resolves a public/ asset against Vite's base path */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`
