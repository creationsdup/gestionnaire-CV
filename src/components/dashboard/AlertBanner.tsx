import { useNavigate } from 'react-router-dom'
import type { Application } from '@/data/mock'

interface Props {
  applications: Application[]
}

export function AlertBanner({ applications }: Props) {
  const navigate = useNavigate()
  const interviews = applications.filter(a => a.status === 'interview')
  if (interviews.length === 0) return null

  const app = interviews[0]

  return (
    <div
      className="flex items-center gap-3 rounded px-4 py-3"
      style={{
        background: 'var(--info-soft)',
        border: '0.5px solid var(--info)',
        fontSize: 14,
      }}
    >
      <div
        className="flex-shrink-0 rounded-full"
        style={{ width: 8, height: 8, background: 'var(--info)' }}
      />
      <span className="flex-1" style={{ color: 'var(--ink-2)' }}>
        Entretien en cours —{' '}
        <strong style={{ color: 'var(--ink)' }}>{app.role}</strong> chez {app.company}
      </span>
      <button
        style={{
          flexShrink: 0,
          background: 'none',
          border: 'none',
          padding: 0,
          color: 'var(--accent)',
          fontWeight: 500,
          fontSize: 13,
          cursor: 'pointer',
        }}
        onClick={() => navigate(`/candidatures/${app.id}`)}
      >
        Préparer l'entretien →
      </button>
    </div>
  )
}
