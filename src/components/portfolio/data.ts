/** Calendar month as `YYYY-MM`. */
export type YearMonth = `${number}-${number}`

export interface ExperienceItem {
  start: YearMonth
  /** Omit for the current role. */
  end?: YearMonth
  role: string
  company: string
  location: string
}

export interface ProjectImage {
  /** Path under `public/`, e.g. `/images/urban-dwelling.jpg`. */
  src: string
  alt: string
  width: number
  height: number
}

export interface Project {
  type: string
  name: string
  location: string
  image?: ProjectImage
}

export interface Certification {
  name: string
  org: string
}

export interface SoftwareSkill {
  name: string
  /** Proficiency, 0–100. */
  percentage: number
}

export const PROFILE = {
  email: 'ogabifavour11@email.com',
  linkedIn: 'https://www.linkedin.com/in/favour-ogabi-382500114/',
} as const

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const

export const FACTS = [
  { label: 'In practice', value: '6+ years' },
  { label: 'Firms contributed to', value: '5' },
  { label: 'Certifications', value: '3' },
  { label: 'Education', value: 'BSc Architecture, Covenant University' },
] as const

export const EXPERIENCE: readonly ExperienceItem[] = [
  { start: '2020-09', role: 'Architect', company: 'Advanced Engineering Consultants', location: 'Lagos, Nigeria' },
  { start: '2017-05', end: '2017-07', role: 'Architectural Intern', company: 'Desired Choice Step', location: 'Ibadan, Nigeria' },
  { start: '2016-05', end: '2016-07', role: 'Student Architect', company: 'OAC Architects', location: 'Lagos, Nigeria' },
  { start: '2015-07', end: '2015-07', role: 'Student Architect', company: 'Doro Associates', location: 'Ibadan, Nigeria' },
  { start: '2015-05', end: '2015-06', role: 'Student Architect', company: 'Prime Taad Construction', location: 'Ibadan, Nigeria' },
]

export const PROJECTS: readonly Project[] = [
  { type: 'Residential', name: 'Urban Dwelling Series', location: 'Lagos, Nigeria' },
  { type: 'Commercial', name: 'Corporate Hub Design', location: 'Lagos, Nigeria' },
  { type: 'Mixed-use', name: 'Community Complex', location: 'Ibadan, Nigeria' },
]

export const CERTIFICATIONS: readonly Certification[] = [
  { name: 'National Youth Service Corps', org: 'NYSC, Nigeria' },
  { name: 'Fusion Design Competition', org: 'Architecture & Design' },
  { name: 'Young Architects Day', org: 'WW2BAA3, International' },
]

export const SOFTWARE_SKILLS: readonly SoftwareSkill[] = [
  { name: 'AutoCAD', percentage: 95 },
  { name: 'Revit', percentage: 90 },
  { name: 'SketchUp', percentage: 88 },
  { name: 'Lumion', percentage: 85 },
  { name: 'Fusion 360', percentage: 80 },
  { name: 'ArchiCAD', percentage: 75 },
]

export const SKILLS: readonly string[] = [
  'Architectural Design',
  'Space Planning',
  'Construction Documentation',
  'Attention to Detail',
  'Relationship Building',
  'Project Management',
  'Organization Skills',
  'Team Collaboration',
  'Deadline Delivery',
  'Client Communication',
]
