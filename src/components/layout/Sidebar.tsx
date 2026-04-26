import { NavLink } from 'react-router-dom'
import { Icon } from '@/components/ui/Icon'
import { useUIStore } from '@/store/uiStore'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { to: '/', icon: 'home' as const, label: 'Tableau de bord', count: null },
  { to: '/candidatures', icon: 'briefcase' as const, label: 'Candidatures', count: null },
  { to: '/cv', icon: 'file' as const, label: 'CV Builder', count: null },
  { to: '/bibliotheque', icon: 'layers' as const, label: 'Bibliothèque', count: null },
  { to: '/calendrier', icon: 'calendar' as const, label: 'Calendrier', count: null },
]

const BOTTOM_ITEMS = [
  { to: '/parametres', icon: 'settings' as const, label: 'Paramètres' },
]

export function Sidebar() {
  const { lang, setLang } = useUIStore()

  return (
    <aside
      className="flex flex-col gap-4 border-r h-screen overflow-y-auto sticky top-0"
      style={{
        width: '100%',
        background: 'var(--bg)',
        borderColor: 'var(--line)',
        padding: '20px 14px',
      }}
    >
      {/* Brand */}
      <div className="flex items-center gap-2.5 mb-2">
        <div
          className="flex items-center justify-center rounded-lg font-bold text-sm flex-shrink-0"
          style={{
            width: 28, height: 28,
            background: 'var(--accent)',
            color: '#fff',
          }}
        >
          T
        </div>
        <span className="font-semibold text-sm" style={{ color: 'var(--ink)' }}>
          Tracker Candidature
        </span>
      </div>

      {/* Main nav */}
      <div className="flex-1 flex flex-col gap-4 overflow-y-auto">
        <div>
          <div
            className="text-xs font-semibold uppercase tracking-widest mb-2 px-2"
            style={{ color: 'var(--ink-4)', letterSpacing: '0.08em' }}
          >
            Navigation
          </div>
          <nav className="flex flex-col gap-0.5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'text-ink'
                      : 'text-ink-3 hover:text-ink hover:bg-bg-hover',
                  )
                }
                style={({ isActive }) => ({
                  background: isActive ? 'var(--bg-raised)' : undefined,
                  boxShadow: isActive ? 'var(--shadow-sm)' : undefined,
                  color: isActive ? 'var(--ink)' : undefined,
                })}
              >
                <Icon name={item.icon} size={15} />
                <span className="flex-1">{item.label}</span>
                {item.count !== null && (
                  <span
                    className="text-xs px-1.5 py-0.5 rounded-full font-mono"
                    style={{ background: 'var(--line)', color: 'var(--ink-3)' }}
                  >
                    {item.count}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

      </div>

      {/* Bottom nav */}
      <div className="flex flex-col gap-0.5">
        {BOTTOM_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium transition-colors',
                isActive ? 'text-ink' : 'text-ink-3 hover:text-ink hover:bg-bg-hover',
              )
            }
            style={({ isActive }) => ({
              background: isActive ? 'var(--bg-raised)' : undefined,
              boxShadow: isActive ? 'var(--shadow-sm)' : undefined,
              color: isActive ? 'var(--ink)' : undefined,
            })}
          >
            <Icon name={item.icon} size={15} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>

      {/* User footer */}
      <div
        className="flex items-center gap-2.5 pt-3"
        style={{ borderTop: '1px solid var(--line)' }}
      >
        <div className="avatar"><Icon name="user" size={13} /></div>
        <div className="flex-1 min-w-0">
          <div className="text-xs font-semibold truncate" style={{ color: 'var(--ink)' }}>
            Mon compte
          </div>
        </div>
        <div
          className="flex rounded overflow-hidden flex-shrink-0"
          style={{ border: '1px solid var(--line)', background: 'var(--bg-sunken)' }}
        >
          {(['fr', 'en'] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className="px-1.5 py-0.5 text-xs font-medium border-none transition-colors"
              style={{
                background: lang === l ? 'var(--bg-raised)' : 'transparent',
                color: lang === l ? 'var(--ink)' : 'var(--ink-3)',
                boxShadow: lang === l ? 'var(--shadow-sm)' : 'none',
              }}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}
