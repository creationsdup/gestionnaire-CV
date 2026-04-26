import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Icon } from '@/components/ui/Icon'
import { useUIStore } from '@/store/uiStore'
import { cn } from '@/lib/utils'

export function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const { toast } = useUIStore()

  useEffect(() => { setMobileOpen(false) }, [location.pathname])

  return (
    <div className="flex" style={{ height: '100vh', overflow: 'hidden' }}>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          style={{ background: 'rgba(43,36,29,0.45)' }}
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar — overlay on mobile, static in flow on desktop */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex-shrink-0',
          'transition-transform duration-200 ease-in-out',
          'md:static md:z-auto md:translate-x-0 md:transition-none',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
        style={{ width: 'var(--sidebar-width)' }}
      >
        <Sidebar />
      </aside>

      {/* Main content */}
      <main
        className="flex-1 overflow-y-auto"
        style={{ padding: 'var(--content-padding)', background: 'var(--bg)' }}
      >
        {/* Mobile app bar (hamburger) */}
        <div
          className="sticky top-0 z-30 flex items-center gap-3 md:hidden"
          style={{
            background: 'var(--bg-raised)',
            borderBottom: '1px solid var(--line)',
            padding: '13px var(--content-padding)',
            margin: 'calc(-1 * var(--content-padding)) calc(-1 * var(--content-padding)) 0',
          }}
        >
          <button className="btn btn-sm btn-icon" onClick={() => setMobileOpen(true)}>
            <Icon name="menu" size={17} />
          </button>
          <span style={{ fontWeight: 600, fontSize: 15, color: 'var(--ink)' }}>Tracker Candidature</span>
        </div>

        <Outlet />
      </main>

      {/* Toast */}
      {toast && (
        <div
          style={{
            position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
            background: 'var(--ink)', color: '#fff',
            padding: '10px 18px', borderRadius: 'var(--radius)',
            fontSize: 14, fontWeight: 500,
            boxShadow: 'var(--shadow-lg)',
            zIndex: 9999,
            whiteSpace: 'nowrap',
            animation: 'fadeInUp 180ms ease',
          }}
        >
          {toast}
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateX(-50%) translateY(8px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </div>
  )
}
