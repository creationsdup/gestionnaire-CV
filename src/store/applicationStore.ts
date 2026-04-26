import { create } from 'zustand'
import { type Application, type AppStatus } from '@/data/mock'

const LOGO_COLORS = [
  '#C4673B', '#6B8E63', '#B25A57', '#4A6B82',
  '#7B6FA0', '#C4933B', '#4A8282', '#82674A',
]

function generateLogo(company: string): string {
  return company.trim().slice(0, 2).toUpperCase() || '??'
}

function generateColor(company: string): string {
  const code = company.charCodeAt(0) || 0
  return LOGO_COLORS[code % LOGO_COLORS.length]
}

interface ApplicationStore {
  applications: Application[]
  addApplication: (app: Application) => void
  updateApplication: (id: string, patch: Partial<Application>) => void
  removeApplication: (id: string) => void
}

export const useApplicationStore = create<ApplicationStore>()((set) => ({
  applications: [],

  addApplication: (app) =>
    set((s) => ({ applications: [app, ...s.applications] })),

  updateApplication: (id, patch) =>
    set((s) => ({
      applications: s.applications.map((a) => (a.id === id ? { ...a, ...patch } : a)),
    })),

  removeApplication: (id) =>
    set((s) => ({ applications: s.applications.filter((a) => a.id !== id) })),
}))

export function buildApplication(
  fields: {
    company: string
    role: string
    status: AppStatus
    location?: string
    mode?: string
    duration?: string
    deadline?: string
    salary?: string
    source?: string
    contact?: string
    url?: string
  }
): Application {
  return {
    id: `app_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    logo: generateLogo(fields.company),
    color: generateColor(fields.company),
    match: 0,
    ...fields,
  }
}
