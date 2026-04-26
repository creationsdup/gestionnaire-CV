import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '@/components/ui/Icon'
import { type Application, type AppStatus } from '@/data/mock'
import { useApplicationStore } from '@/store/applicationStore'
import { useUIStore } from '@/store/uiStore'
import { cn } from '@/lib/utils'

function CompanyLogo({ logo, color, size = 26 }: { logo: string; color: string; size?: number }) {
  return (
    <div
      className="flex items-center justify-center font-semibold flex-shrink-0"
      style={{ width: size, height: size, background: color + '18', color, fontSize: size * 0.44, borderRadius: 6 }}
    >
      {logo}
    </div>
  )
}

function AppCard({ app, onClick }: { app: Application; onClick: () => void }) {
  return (
    <div className="app-card" onClick={onClick}>
      <div className="co">
        <CompanyLogo logo={app.logo} color={app.color} />
        <div className="co-name">{app.company}</div>
        <div className="match">{app.match}%</div>
      </div>
      <div className="role">{app.role}</div>
      <div className="meta">
        {app.deadline && (
          <span className={`deadline ${app.deadlineUrgent ? 'urgent' : ''}`}>
            <Icon name="clock" size={11} /> {app.deadline}
          </span>
        )}
        {app.appliedDate && (
          <span className="deadline"><Icon name="check" size={11} /> {app.appliedDate}</span>
        )}
        {app.nextDate && (
          <span className="deadline urgent"><Icon name="calendar" size={11} /> {app.nextDate}</span>
        )}
        {app.offerDate && (
          <span className="deadline" style={{ color: 'var(--success)', fontWeight: 500 }}>
            <Icon name="star" size={11} /> {app.offerDate}
          </span>
        )}
      </div>
    </div>
  )
}

const STATUS_LABEL: Record<AppStatus, string> = {
  draft: 'À postuler', applied: 'Envoyé', interview: 'Entretien', offer: 'Offre', rejected: 'Refus',
}
const STATUS_COLOR: Record<AppStatus, string> = {
  draft: 'var(--ink-3)', applied: 'var(--info)', interview: 'var(--warning)', offer: 'var(--success)', rejected: 'var(--danger)',
}

const COLUMNS: { id: AppStatus; label: string }[] = [
  { id: 'draft', label: 'À postuler' },
  { id: 'applied', label: 'Envoyé' },
  { id: 'interview', label: 'Entretien' },
  { id: 'offer', label: 'Offre' },
]

function KanbanView({ apps, onCardClick, onAddClick }: { apps: Application[]; onCardClick: (id: string) => void; onAddClick: () => void }) {
  return (
    <div className="kanban">
      {COLUMNS.map((col) => {
        const items = apps.filter((a) => a.status === col.id)
        return (
          <div className="column" key={col.id}>
            <div className="column-header">
              <span className="chip-dot" style={{ background: STATUS_COLOR[col.id], width: 7, height: 7 }} />
              {col.label}
              <span className="count">{items.length}</span>
            </div>
            {items.map((app) => (
              <AppCard key={app.id} app={app} onClick={() => onCardClick(app.id)} />
            ))}
            <button className="btn btn-ghost btn-sm" style={{ width: '100%', justifyContent: 'center', color: 'var(--ink-3)', marginTop: 4 }} onClick={onAddClick}>
              <Icon name="plus" size={12} /> Ajouter
            </button>
          </div>
        )
      })}
    </div>
  )
}

function TableView({ apps, onRowClick }: { apps: Application[]; onRowClick: (id: string) => void }) {
  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 15 }}>
        <thead>
          <tr style={{ borderBottom: '1px solid var(--line)', background: 'var(--bg-sunken)' }}>
            {['Entreprise', 'Poste', 'Statut', 'Match', 'Source', 'Date'].map((h) => (
              <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 13, fontWeight: 600, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {apps.map((app, i) => (
            <tr
              key={app.id}
              onClick={() => onRowClick(app.id)}
              style={{
                borderBottom: i < apps.length - 1 ? '1px solid var(--line)' : 'none',
                cursor: 'pointer',
                transition: 'background 100ms',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg-hover)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = '' }}
            >
              <td style={{ padding: '11px 14px' }}>
                <div className="flex items-center gap-2">
                  <CompanyLogo logo={app.logo} color={app.color} size={22} />
                  <span style={{ fontWeight: 600 }}>{app.company}</span>
                </div>
              </td>
              <td style={{ padding: '11px 14px', color: 'var(--ink-2)' }}>{app.role}</td>
              <td style={{ padding: '11px 14px' }}>
                <span className={cn('chip', app.status === 'interview' ? 'interview' : app.status === 'offer' ? 'offer' : app.status === 'applied' ? 'applied' : '')}>
                  <span className="chip-dot" style={{ background: STATUS_COLOR[app.status] }} />
                  {STATUS_LABEL[app.status]}
                </span>
              </td>
              <td style={{ padding: '11px 14px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent)' }}>
                {app.match}%
              </td>
              <td style={{ padding: '11px 14px', color: 'var(--ink-3)', fontSize: 14 }}>{app.source ?? '—'}</td>
              <td style={{ padding: '11px 14px', color: 'var(--ink-3)', fontSize: 14 }}>
                {app.appliedDate ?? app.deadline ?? app.offerDate ?? '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function ApplicationsPage() {
  const navigate = useNavigate()
  const { showToast } = useUIStore()
  const applications = useApplicationStore((s) => s.applications)
  const [view, setView] = useState<'kanban' | 'list'>('kanban')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<AppStatus | 'all'>('all')

  const filtered = applications.filter((a) => {
    const matchSearch = search === '' || a.company.toLowerCase().includes(search.toLowerCase()) || a.role.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || a.status === statusFilter
    return matchSearch && matchStatus
  })

  const handleCardClick = (id: string) => navigate(`/candidatures/${id}`)

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>Candidatures</h1>
          <div className="sub">{applications.length} candidature{applications.length !== 1 ? 's' : ''} · {applications.filter(a => a.status === 'interview').length} entretien{applications.filter(a => a.status === 'interview').length !== 1 ? 's' : ''} en cours</div>
        </div>
        <div className="topbar-actions">
          <div className="search-input">
            <Icon name="search" size={14} />
            <input placeholder="Rechercher…" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <button className="btn btn-sm" onClick={() => showToast('Filtres avancés bientôt disponibles')}><Icon name="filter" size={12} /> Filtrer</button>
          <button className="btn btn-primary" onClick={() => navigate('/candidatures/new')}>
            <Icon name="plus" size={14} /> Nouvelle candidature
          </button>
        </div>
      </div>

      {/* Filtres statut */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {([['all', 'Toutes', applications.length], ['draft', 'À postuler', applications.filter(a => a.status === 'draft').length], ['applied', 'Envoyées', applications.filter(a => a.status === 'applied').length], ['interview', 'Entretiens', applications.filter(a => a.status === 'interview').length], ['offer', 'Offres', applications.filter(a => a.status === 'offer').length]] as [string, string, number][]).map(([id, label, count]) => (
          <button
            key={id}
            onClick={() => setStatusFilter(id as AppStatus | 'all')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors border"
            style={{
              background: statusFilter === id ? 'var(--accent)' : 'var(--bg-raised)',
              color: statusFilter === id ? '#fff' : 'var(--ink-2)',
              borderColor: statusFilter === id ? 'var(--accent)' : 'var(--line)',
            }}
          >
            {label}
            <span style={{ opacity: 0.75, fontFamily: 'var(--font-mono)' }}>{count}</span>
          </button>
        ))}

        <div className="ml-auto flex items-center gap-2">
          <div className="seg">
            <button className={view === 'kanban' ? 'active' : ''} onClick={() => setView('kanban')}>Kanban</button>
            <button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')}>Liste</button>
          </div>
        </div>
      </div>

      {view === 'kanban'
        ? <KanbanView apps={filtered} onCardClick={handleCardClick} onAddClick={() => navigate('/candidatures/new')} />
        : <TableView apps={filtered} onRowClick={handleCardClick} />
      }
    </div>
  )
}
