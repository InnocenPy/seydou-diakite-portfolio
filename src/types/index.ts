export type SectionId =
  | 'hero'
  | 'about'
  | 'work'
  | 'stack'
  | 'experience'
  | 'contact'

export type MotifKey = 'ledger' | 'map' | 'clock' | 'building' | 'shop' | 'network'

export interface Project {
  id: string
  index: string
  title: string
  category: string
  summary: string
  description: string
  technologies: string[]
  motif: MotifKey
  accent: string
  /** No public URL exists for the selected projects; keep null instead of inventing one. */
  link: string | null
}

export interface SkillCategory {
  id: string
  index: string
  title: string
  blurb: string
  items: string[]
}

export interface ExperienceEntry {
  id: string
  company: string
  role: string
  period: string
  description: string
  current: boolean
  track: 'software' | 'finance'
}

export interface EducationEntry {
  id: string
  school: string
  program: string
  period: string
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'email'
  label: string
  href: string
  hint: string
}

export interface CameraStation {
  position: [number, number, number]
  target: [number, number, number]
}

export interface NavItem {
  id: Exclude<SectionId, 'hero'>
  label: string
  index: string
}
