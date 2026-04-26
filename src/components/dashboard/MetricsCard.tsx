import type { Application } from '@/data/mock'

interface Props {
  applications: Application[]
}

export function MetricsCard({ applications }: Props) {
  const sent = applications.filter(a =>
    ['applied', 'interview', 'offer', 'rejected'].includes(a.status)
  ).length
  const reachedInterview = applications.filter(a =>
    ['interview', 'offer'].includes(a.status)
  ).length
  const transformRate = sent > 0 ? Math.round((reachedInterview / sent) * 100) : 0

  return (
    <div className="card">
      <h3
        style={{
          margin: '0 0 10px',
          fontSize: 11,
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          color: 'var(--ink-3)',
        }}
      >
        Métriques clés
      </h3>
      <div className="grid gap-2" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div
          style={{
            background: 'var(--bg-sunken)',
            borderRadius: 'var(--radius)',
            padding: '10px 12px',
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 500, color: 'var(--ink)', lineHeight: 1.2 }}>
            {transformRate}
            <span style={{ fontSize: 14, color: 'var(--ink-3)' }}>%</span>
          </div>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 3 }}>
            Taux de transformation
          </div>
        </div>
        <div
          style={{
            background: 'var(--bg-sunken)',
            borderRadius: 'var(--radius)',
            padding: '10px 12px',
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 500, color: 'var(--ink)', lineHeight: 1.2 }}>
            —
          </div>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 3 }}>
            Délai moyen de réponse
          </div>
        </div>
      </div>
    </div>
  )
}
