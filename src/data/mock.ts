// Données statiques du prototype — à remplacer par hooks Supabase

export type AppStatus = 'draft' | 'applied' | 'interview' | 'offer' | 'rejected'
export type ExpKind = 'experience' | 'project' | 'education' | 'volunteer'

export interface Application {
  id: string
  company: string
  logo: string
  color: string
  role: string
  status: AppStatus
  location?: string
  mode?: string
  duration?: string
  deadline?: string
  deadlineUrgent?: boolean
  appliedDate?: string
  nextDate?: string
  nextLabel?: string
  offerDate?: string
  offerDeadline?: string
  match: number
  salary?: string
  source?: string
  contact?: string
  url?: string
}

export interface Experience {
  id: string
  kind: ExpKind
  title: string
  org: string
  date: string
  logo: string
  bullets: string[]
  tags: string[]
  usedIn: number
  type: 'pro' | 'side' | 'edu'
  score: number
}

export interface TimelineEvent {
  date: string
  title: string
  body: string
  state: 'done' | 'active' | 'pending'
}

export interface Note {
  who: string
  initials: string
  date: string
  body: string
}

export const APPLICATIONS: Application[] = []

export const EXPERIENCES: Experience[] = []

export const CV_SELECTED: string[] = []
export const CV_RECOMMENDED: string[] = []

export const TIMELINE: TimelineEvent[] = []

export const NOTES: Note[] = []

export const PROFILE = {
  first: '',
  last: '',
  role: '',
  email: '',
  phone: '',
  location: '',
  linkedin: '',
  github: '',
  summary: '',
  skills: [] as string[],
  softSkills: [] as string[],
  languages: [] as { name: string; level: string }[],
  hobbies: [] as string[],
}

export const CV_TEMPLATES = [
  { id: 'ats', label: 'ATS', desc: 'Une seule colonne, lisible par tous les robots', ats: true, allowsPhoto: false },
  { id: 'classic', label: 'Classique', desc: 'Format académique, sobre', ats: true, allowsPhoto: true },
  { id: 'modern', label: 'Moderne', desc: 'Barre latérale colorée', ats: false, allowsPhoto: true },
  { id: 'creative', label: 'Créatif', desc: 'Mise en page éditoriale', ats: false, allowsPhoto: true },
  { id: 'compact', label: 'Compact', desc: 'Dense, idéal 2 pages → 1', ats: true, allowsPhoto: true },
  { id: 'timeline', label: 'Chronologie', desc: 'Années en gros à gauche', ats: false, allowsPhoto: true },
]
