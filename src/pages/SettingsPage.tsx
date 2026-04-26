import { useState } from 'react'
import { useUIStore } from '@/store/uiStore'
import { Icon } from '@/components/ui/Icon'

type Palette = 'cream' | 'sage' | 'rose' | 'denim'

const PALETTES: { id: Palette; label: string; accent: string; bg: string }[] = [
  { id: 'cream', label: 'Crème', accent: '#C4673B', bg: '#FAF6F0' },
  { id: 'sage', label: 'Sauge', accent: '#6B8E63', bg: '#F3F2EC' },
  { id: 'rose', label: 'Rose', accent: '#B25A57', bg: '#FAF3F1' },
  { id: 'denim', label: 'Denim', accent: '#4A6B82', bg: '#F1F3F5' },
]

type SettingsSection = 'Apparence' | 'Compte' | 'Notifications' | 'Intégrations' | 'Données'

const EMPTY_ACCOUNT = { name: '', email: '', school: '', level: 'M1' }

export function SettingsPage() {
  const { palette, setPalette, lang, setLang, showToast } = useUIStore()
  const [section, setSection] = useState<SettingsSection>('Apparence')
  const [account, setAccount] = useState({ ...EMPTY_ACCOUNT })
  const [saved, setSaved] = useState({ ...EMPTY_ACCOUNT })

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>Paramètres</h1>
          <div className="sub">Compte, apparence, notifications, intégrations.</div>
        </div>
      </div>

      <div className="grid gap-6 items-start lg:grid-cols-[220px_1fr]">
        {/* Nav paramètres */}
        <nav className="flex flex-col gap-0.5">
          {([
            ['Compte', 'user'],
            ['Apparence', 'sparkles'],
            ['Notifications', 'bell'],
            ['Intégrations', 'link'],
            ['Données', 'layers'],
          ] as [SettingsSection, string][]).map(([label, icon]) => (
            <button
              key={label}
              onClick={() => setSection(label)}
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-left transition-colors"
              style={{
                background: section === label ? 'var(--bg-raised)' : 'transparent',
                color: section === label ? 'var(--ink)' : 'var(--ink-3)',
                border: section === label ? '1px solid var(--line)' : '1px solid transparent',
                boxShadow: section === label ? 'var(--shadow-sm)' : 'none',
              }}
            >
              <Icon name={icon as never} size={14} />
              {label}
            </button>
          ))}
        </nav>

        {/* Contenu */}
        <div className="flex flex-col gap-6">
          {section === 'Apparence' && (
            <div className="card">
              <h2 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 16px', letterSpacing: '-0.01em' }}>Apparence</h2>
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 10 }}>Palette de couleurs</div>
                <div className="grid gap-2 grid-cols-2 sm:grid-cols-4">
                  {PALETTES.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setPalette(p.id)}
                      style={{
                        padding: '14px 10px', borderRadius: 10,
                        border: '2px solid ' + (palette === p.id ? p.accent : 'var(--line)'),
                        background: p.bg, cursor: 'pointer', transition: 'all 120ms',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                      }}
                    >
                      <div style={{ width: 32, height: 32, borderRadius: '50%', background: p.accent, boxShadow: palette === p.id ? `0 0 0 3px ${p.accent}40` : 'none', transition: 'box-shadow 120ms' }} />
                      <span style={{ fontSize: 14, fontWeight: palette === p.id ? 600 : 400, color: palette === p.id ? p.accent : 'var(--ink-2)' }}>{p.label}</span>
                      {palette === p.id && (
                        <div style={{ width: 16, height: 16, borderRadius: '50%', background: p.accent, display: 'grid', placeItems: 'center' }}>
                          <Icon name="check" size={10} style={{ color: '#fff' }} />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ borderTop: '1px solid var(--line)', paddingTop: 20 }}>
                <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 10 }}>Langue de l'interface</div>
                <div className="flex gap-3">
                  {(['fr', 'en'] as const).map((l) => (
                    <button
                      key={l}
                      onClick={() => setLang(l)}
                      style={{
                        padding: '10px 24px', borderRadius: 8, fontSize: 14, fontWeight: 500,
                        border: '1.5px solid ' + (lang === l ? 'var(--accent)' : 'var(--line)'),
                        background: lang === l ? 'var(--accent-soft)' : 'var(--bg-raised)',
                        color: lang === l ? 'var(--accent-ink)' : 'var(--ink-2)',
                        cursor: 'pointer', transition: 'all 120ms',
                      }}
                    >
                      {l === 'fr' ? '🇫🇷 Français' : '🇬🇧 English'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {section === 'Compte' && (
            <div className="card">
              <h2 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 16px', letterSpacing: '-0.01em' }}>Compte</h2>
              <div className="flex items-center gap-4 mb-5">
                <div className="avatar" style={{ width: 52, height: 52, fontSize: 18 }}><Icon name="user" size={20} /></div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>{saved.name || 'Mon compte'}</div>
                  {saved.email && <div style={{ fontSize: 14, color: 'var(--ink-3)' }}>{saved.email}</div>}
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <div className="form-row">
                  <label>Prénom et nom</label>
                  <input value={account.name} onChange={e => setAccount({ ...account, name: e.target.value })} placeholder="Ex : Marie Dupont" />
                </div>
                <div className="form-row">
                  <label>Email</label>
                  <input value={account.email} onChange={e => setAccount({ ...account, email: e.target.value })} type="email" placeholder="Ex : marie.dupont@gmail.com" />
                </div>
                <div className="form-row">
                  <label>École / Université</label>
                  <input value={account.school} onChange={e => setAccount({ ...account, school: e.target.value })} placeholder="Ex : ESSEC Business School" />
                </div>
                <div className="form-row">
                  <label>Niveau</label>
                  <select value={account.level} onChange={e => setAccount({ ...account, level: e.target.value })}>
                    <option>Licence 3</option><option>M1</option><option>M2</option><option>Jeune diplômé·e</option>
                  </select>
                </div>
              </div>
              <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--line)', display: 'flex', gap: 8 }}>
                <button
                  className="btn btn-primary"
                  onClick={() => { setSaved({ ...account }); showToast('Paramètres sauvegardés') }}
                >
                  Sauvegarder
                </button>
                <button className="btn" onClick={() => { setAccount({ ...saved }); showToast('Modifications annulées') }}>
                  Annuler
                </button>
              </div>
            </div>
          )}

          {section === 'Intégrations' && (
            <div className="card">
              <h2 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 16px', letterSpacing: '-0.01em' }}>Intégrations</h2>
              <div className="flex flex-col gap-3">
                {[
                  { name: 'LinkedIn', desc: 'Importer tes expériences automatiquement', icon: 'link', connected: false },
                  { name: 'Google Calendar', desc: 'Synchro de tes entretiens et deadlines', icon: 'calendar', connected: true },
                  { name: 'Gmail', desc: 'Centraliser tes emails RH dans le détail candidature', icon: 'mail', connected: false },
                ].map((integration) => (
                  <div key={integration.name} className="flex items-center gap-4 p-3 rounded-lg" style={{ border: '1px solid var(--line)', background: 'var(--bg-sunken)' }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--bg-raised)', display: 'grid', placeItems: 'center', flexShrink: 0, boxShadow: 'var(--shadow-sm)' }}>
                      <Icon name={integration.icon as never} size={16} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 15, fontWeight: 600 }}>{integration.name}</div>
                      <div style={{ fontSize: 14, color: 'var(--ink-3)' }}>{integration.desc}</div>
                    </div>
                    {integration.connected
                      ? <span className="chip" style={{ background: 'var(--success-soft)', color: '#3D5837', borderColor: 'var(--success-soft)' }}><Icon name="check" size={11} /> Connecté</span>
                      : <button className="btn btn-sm" onClick={() => showToast(`Intégration ${integration.name} bientôt disponible`)}>Connecter</button>
                    }
                  </div>
                ))}
              </div>
            </div>
          )}

          {(section === 'Notifications' || section === 'Données') && (
            <div className="card">
              <h2 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 12px' }}>{section}</h2>
              <div style={{ fontSize: 15, color: 'var(--ink-3)' }}>Cette section n'est pas encore configurée.</div>
            </div>
          )}

          {(section === 'Compte' || section === 'Intégrations') && (
            <div className="card" style={{ border: '1px solid var(--danger-soft)' }}>
              <h2 style={{ fontSize: 14, fontWeight: 600, margin: '0 0 12px', color: 'var(--danger)' }}>Zone dangereuse</h2>
              <div className="flex items-center justify-between">
                <div>
                  <div style={{ fontSize: 15, fontWeight: 500 }}>Supprimer mon compte</div>
                  <div style={{ fontSize: 14, color: 'var(--ink-3)' }}>Cette action est irréversible. Toutes tes données seront supprimées.</div>
                </div>
                <button
                className="btn btn-sm"
                style={{ borderColor: 'var(--danger)', color: 'var(--danger)' }}
                onClick={() => {
                  if (window.confirm('Supprimer définitivement ton compte ? Cette action est irréversible.')) {
                    showToast('Fonctionnalité non disponible en mode démo')
                  }
                }}
              >
                Supprimer
              </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
