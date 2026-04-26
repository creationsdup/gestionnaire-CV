import { useNavigate } from 'react-router-dom'
import { Icon } from '@/components/ui/Icon'
import { useApplicationStore } from '@/store/applicationStore'
import { useUIStore } from '@/store/uiStore'
import { AlertBanner } from '@/components/dashboard/AlertBanner'
import { StatusPills } from '@/components/dashboard/StatusPills'
import { LastApplicationsCard } from '@/components/dashboard/LastApplicationsCard'
import { UrgencyCard } from '@/components/dashboard/UrgencyCard'
import { MetricsCard } from '@/components/dashboard/MetricsCard'
import { GoalCard } from '@/components/dashboard/GoalCard'

function formatDate(date: Date): string {
  return date.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function DashboardPage() {
  const navigate = useNavigate()
  const { showToast } = useUIStore()
  const applications = useApplicationStore(s => s.applications)

  return (
    <div>
      {/* Topbar */}
      <div className="topbar">
        <div>
          <h1 style={{ fontSize: 22 }}>Tableau de bord</h1>
          <div className="sub" style={{ fontSize: 12 }}>
            {formatDate(new Date())}
          </div>
        </div>
        <div className="topbar-actions">
          <div className="search-input">
            <Icon name="search" size={14} />
            <input placeholder="Rechercher…" />
            <span className="kbd">⌘K</span>
          </div>
          <button
            className="btn btn-icon"
            onClick={() => showToast('Aucune nouvelle notification')}
          >
            <Icon name="bell" size={15} />
          </button>
          <button className="btn btn-primary" onClick={() => navigate('/candidatures/new')}>
            <Icon name="plus" size={14} /> Nouvelle candidature
          </button>
        </div>
      </div>

      {/* Deux colonnes */}
      <div className="flex flex-col gap-4 md:flex-row md:items-start">
        {/* Colonne gauche */}
        <div className="flex flex-col gap-4 flex-1 min-w-0">
          <AlertBanner applications={applications} />
          <StatusPills applications={applications} />
          <LastApplicationsCard applications={applications} />
        </div>

        {/* Colonne droite */}
        <div className="flex flex-col gap-4 w-full md:w-[260px] md:flex-shrink-0">
          <UrgencyCard
            applications={applications}
            onSend={app => showToast(`Relance envoyée à ${app.company}`)}
          />
          <MetricsCard applications={applications} />
          <GoalCard />
        </div>
      </div>
    </div>
  )
}
