import { useNavigate } from 'react-router-dom'
import type { Application } from '@/data/mock'

const STATUS_LABELS: Record<string, string> = {
  draft:     'À postuler',
  applied:   'Postulée',
  interview: 'Entretien',
  offer:     'Offre',
  rejected:  'Refusée',
}

function CompanyLogo({ logo, color, size = 30 }: { logo: string; color: string; size?: number }) {
  return (
    <div
      className="flex items-center justify-center font-semibold flex-shrink-0"
      style={{
        width: size,
        height: size,
        background: color + '18',
        color,
        fontSize: size * 0.44,
        borderRadius: 6,
      }}
    >
      {logo}
    </div>
  )
}

interface Props {
  applications: Application[]
}

export function LastApplicationsCard({ applications }: Props) {
  const navigate = useNavigate()
  const recent = applications.slice(0, 5)
  const companies = [...new Set(applications.map(a => a.company))].slice(0, 8)

  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      <div
        className="flex items-center justify-between"
        style={{ padding: '13px 16px', borderBottom: '1px solid var(--line)' }}
      >
        <h3 style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>Dernières candidatures</h3>
        <button
          className="btn btn-sm btn-ghost"
          style={{ fontSize: 12, color: 'var(--accent)' }}
          onClick={() => navigate('/candidatures')}
        >
          Voir tout →
        </button>
      </div>

      {recent.length === 0 ? (
        <div
          className="ph"
          style={{ padding: '32px 16px', fontSize: 13, textAlign: 'center' }}
        >
          Aucune candidature — ajoute-en une pour commencer
        </div>
      ) : (
        <div>
          {recent.map((app, i) => (
            <div
              key={app.id}
              className="flex items-center gap-3"
              style={{
                padding: '11px 16px',
                borderBottom: i < recent.length - 1 ? '1px solid var(--line)' : 'none',
                cursor: 'pointer',
                transition: 'background 100ms',
              }}
              onClick={() => navigate(`/candidatures/${app.id}`)}
              onMouseEnter={e => {
                ;(e.currentTarget as HTMLDivElement).style.background = 'var(--bg-hover)'
              }}
              onMouseLeave={e => {
                ;(e.currentTarget as HTMLDivElement).style.background = ''
              }}
            >
              <CompanyLogo logo={app.logo} color={app.color} />
              <div className="flex-1 min-w-0">
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: 13,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {app.role}
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{app.company}</div>
              </div>
              <span className="chip" style={{ fontSize: 11, flexShrink: 0 }}>
                {STATUS_LABELS[app.status] ?? app.status}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Secteurs explorés */}
      <div style={{ padding: '12px 16px', borderTop: '1px solid var(--line)' }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: 'var(--ink-3)',
            marginBottom: 8,
          }}
        >
          Secteurs explorés
        </div>
        {companies.length === 0 ? (
          <div style={{ fontSize: 12, color: 'var(--ink-4)' }}>Aucune candidature</div>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {companies.map(company => (
              <span
                key={company}
                style={{
                  display: 'inline-block',
                  fontSize: 12,
                  padding: '3px 8px',
                  background: 'var(--bg-sunken)',
                  border: '1px solid var(--line)',
                  borderRadius: 'var(--radius-sm)',
                  color: 'var(--ink-2)',
                }}
              >
                {company}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
