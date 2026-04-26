import { useNavigate } from 'react-router-dom'
import type { Application } from '@/data/mock'

const FRENCH_MONTHS: Record<string, number> = {
  janvier: 0, février: 1, mars: 2, avril: 3, mai: 4, juin: 5,
  juillet: 6, août: 7, septembre: 8, octobre: 9, novembre: 10, décembre: 11,
}

function parseFrenchDate(dateStr: string | undefined): Date | null {
  if (!dateStr) return null
  const parts = dateStr.toLowerCase().trim().split(/\s+/)
  if (parts.length < 2) return null
  const day = parseInt(parts[0])
  const month = FRENCH_MONTHS[parts[1]]
  if (isNaN(day) || month === undefined) return null
  return new Date(new Date().getFullYear(), month, day)
}

function daysUntil(date: Date): number {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const target = new Date(date)
  target.setHours(0, 0, 0, 0)
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
}

interface Props {
  applications: Application[]
  onSend?: (app: Application) => void
}

export function UrgencyCard({ applications, onSend }: Props) {
  const navigate = useNavigate()

  const candidates = applications
    .filter(a => a.status === 'applied' && a.deadline)
    .map(a => {
      const date = parseFrenchDate(a.deadline)
      return date ? { app: a, days: daysUntil(date) } : null
    })
    .filter((x): x is { app: Application; days: number } => x !== null && x.days >= 0 && x.days <= 14)
    .sort((a, b) => a.days - b.days)

  if (candidates.length === 0) return null

  const { app, days } = candidates[0]
  const truncatedRole = app.role.length > 28 ? app.role.slice(0, 28) + '…' : app.role

  return (
    <div
      className="card"
      style={{
        background: '#fff8f0',
        border: '1px solid #fcd9a8',
        padding: '14px 16px',
      }}
    >
      <div style={{ fontSize: 13, fontWeight: 500, color: '#92400e', marginBottom: 4 }}>
        Prochaine relance
      </div>
      <div style={{ fontSize: 12, color: '#b45309', marginBottom: 10 }}>
        {app.company} · {truncatedRole}
      </div>
      <div className="flex items-baseline gap-1" style={{ marginBottom: 12 }}>
        <span style={{ fontSize: 22, fontWeight: 700, color: '#f59e0b' }}>{days}</span>
        <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>
          {days === 0 ? "aujourd'hui" : days === 1 ? 'jour restant' : 'jours restants'}
        </span>
      </div>
      <button
        className="btn btn-primary"
        style={{
          width: '100%',
          justifyContent: 'center',
          background: '#f59e0b',
          borderColor: '#f59e0b',
          fontSize: 13,
        }}
        onClick={() => (onSend ? onSend(app) : navigate(`/candidatures/${app.id}`))}
      >
        Envoyer la relance →
      </button>
    </div>
  )
}
