import type { LucideIcon } from 'lucide-react'

export interface SocialLink {
  label: string
  href: string
  handle: string
}

export interface SkillCategory {
  title: string
  icon: LucideIcon
  blurb: string
  skills: string[]
}

export interface Experience {
  role: string
  company: string
  period: string
  location?: string
  summary: string
  points: string[]
  tags: string[]
  /** e.g. 'Completed' */
  status?: string
}

export interface ProjectLink {
  label: string
  href: string
  kind: 'live' | 'github'
}

export interface ProjectTheme {
  /** Stage background */
  bg: string
  /** 'dark' = light text on a dark background */
  tone: 'dark' | 'light'
  /** Accent for the second headline line and chips */
  accent: string
}

export interface Project {
  id: string
  theme: ProjectTheme
  /** Short line shown under the name in the showcase */
  tagline: string
  index: string
  name: string
  category: string
  summary: string
  problem: string
  stack: string[]
  features: string[]
  /** How the pieces fit together, in plain steps */
  architecture: { title: string; body: string }[]
  /** Only what the resume says Pranjal did */
  contributions?: string[]
  links: ProjectLink[]
}

export interface Certification {
  issuer: string
  title: string
  code?: string
  /** One line on what the course covers, shown on the back of the card */
  focus: string
  /** Add a real verification URL later; the button stays hidden until then */
  verifyUrl?: string
}

export interface Achievement {
  title: string
  /** Optional number to count up to, shown large above the title */
  count?: { to: number; suffix?: string; label: string }
  detail: string
  icon: LucideIcon
}
