import type { Application } from '@/data/mock'

const STATUS_CONFIG = [
  { id: 'draft',     label: 'Sauvegardée', color: '#9ca3af' },
  { id: 'applied',   label: 'Postulée',    color: '#6366f1' },
  { id: 'interview', label: 'Entretien',   color: '#f59e0b' },
  { id: 'offer',     label: 'Offre',       color: '#10b981' },
  { id: 'rejected',  label: 'Refusée',     color: '#ef4444' },
] as const

interface Props {
  applications: Application[]
}

export function StatusPills({ applications }: Props) {
  return (
    <div className="grid grid-cols-3 gap-2 md:grid-cols-5">
      {STATUS_CONFIG.map(s => {
        const count = applications.filter(a => a.status === s.id).length
        return (
          <div
            key={s.id}
            className="card"
            style={{
              borderTop: `2px solid ${s.color}`,
              padding: '10px 12px',
              minHeight: 70,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              cursor: 'default',
            }}
            onMouseEnter={e => {
              ;(e.currentTarget as HTMLDivElement).style.borderTopWidth = '3px'
            }}
            onMouseLeave={e => {
              ;(e.currentTarget as HTMLDivElement).style.borderTopWidth = '2px'
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 500, lineHeight: 1.2, color: 'var(--ink)' }}>
              {count}
            </div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 3 }}>
              {s.label}
            </div>
          </div>
        )
      })}
    </div>
  )
}
