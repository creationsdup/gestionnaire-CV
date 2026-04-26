import { useState, useRef } from 'react'
import { Icon } from '@/components/ui/Icon'
import { EXPERIENCES, type ExpKind, type Experience } from '@/data/mock'
import { useUIStore } from '@/store/uiStore'

type FilterType = ExpKind | 'all'

const TAGS = ['Python', 'SQL', 'Data', 'Produit', 'Finance', 'Marketing', 'Rédaction', 'Leadership']

const FILTER_LABELS: Record<FilterType, string> = {
  all: 'Toutes',
  education: 'Formation',
  experience: 'Expériences',
  project: 'Projets',
  volunteer: 'Bénévolat',
}

const KIND_LABELS: Record<ExpKind, string> = {
  experience: 'Expérience pro',
  project: 'Projet',
  education: 'Formation',
  volunteer: 'Bénévolat',
}

export function LibraryPage() {
  const { showToast } = useUIStore()
  const [filter, setFilter] = useState<FilterType>('all')
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [activePeriod, setActivePeriod] = useState<string | null>(null)
  const [experiences, setExperiences] = useState<Experience[]>([...EXPERIENCES])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState({ title: '', org: '', date: '', kind: 'experience' as ExpKind })
  const titleRef = useRef<HTMLInputElement>(null)

  const PERIODS: [string, (date: string) => boolean][] = [
    ['2024 — présent', (d) => /202[4-9]/.test(d)],
    ['2022 — 2024', (d) => /202[23]/.test(d)],
    ['Avant 2022', (d) => !/202[2-9]/.test(d)],
  ]

  const filtered = experiences.filter((e) => {
    const matchType = filter === 'all' || e.kind === filter
    const matchTag = activeTag === null || e.tags.includes(activeTag)
    const matchSearch = search === '' || e.title.toLowerCase().includes(search.toLowerCase()) || e.org.toLowerCase().includes(search.toLowerCase())
    const matchPeriod = activePeriod === null || (PERIODS.find(([label]) => label === activePeriod)?.[1](e.date) ?? true)
    return matchType && matchTag && matchSearch && matchPeriod
  })

  const filterCounts = (type: FilterType) =>
    type === 'all' ? experiences.length : experiences.filter((e) => e.kind === type).length

  const openForm = () => {
    setForm({ title: '', org: '', date: '', kind: 'experience' })
    setEditingId(null)
    setShowForm(true)
    setTimeout(() => titleRef.current?.focus(), 0)
  }

  const openEdit = (e: Experience) => {
    setForm({ title: e.title, org: e.org, date: e.date, kind: e.kind })
    setEditingId(e.id)
    setShowForm(true)
    setTimeout(() => titleRef.current?.focus(), 0)
  }

  const submitForm = () => {
    if (!form.title.trim()) return
    if (editingId) {
      setExperiences(experiences.map(e =>
        e.id === editingId
          ? { ...e, title: form.title, org: form.org, date: form.date, kind: form.kind }
          : e
      ))
      showToast('Expérience modifiée')
    } else {
      const newExp: Experience = {
        id: `e_${Date.now()}`,
        kind: form.kind,
        title: form.title,
        org: form.org,
        date: form.date,
        logo: form.org.slice(0, 2).toUpperCase() || '?',
        bullets: [],
        tags: [],
        usedIn: 0,
        type: form.kind === 'education' ? 'edu' : 'pro',
        score: 50,
      }
      setExperiences([newExp, ...experiences])
      showToast('Bloc ajouté à ta bibliothèque')
    }
    setShowForm(false)
    setEditingId(null)
  }

  const deleteExp = (id: string) => {
    setExperiences(experiences.filter(e => e.id !== id))
    showToast('Bloc supprimé')
  }

  const copyExp = (e: Experience) => {
    const copy: Experience = { ...e, id: `e_${Date.now()}`, title: `${e.title} (copie)`, usedIn: 0 }
    setExperiences([copy, ...experiences])
    showToast('Bloc dupliqué')
  }

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>Ta bibliothèque</h1>
          <div className="sub">Toutes tes expériences. Ajoute-les, enrichis-les, réutilise-les.</div>
        </div>
        <div className="topbar-actions">
          <div className="search-input">
            <Icon name="search" size={14} />
            <input
              placeholder="Rechercher une expérience…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="btn btn-primary" onClick={openForm}>
            <Icon name="plus" size={14} /> Nouveau bloc
          </button>
        </div>
      </div>

      <div className="grid gap-5 items-start lg:grid-cols-[220px_1fr]">
        {/* Filtres */}
        <aside className="flex flex-col gap-4">
          <div>
            <h4 style={{ fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-3)', marginBottom: 8 }}>Type</h4>
            <div className="flex flex-col gap-0.5">
              {(['all', 'education', 'experience', 'project', 'volunteer'] as FilterType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left"
                  style={{
                    background: filter === type ? 'var(--bg-raised)' : 'transparent',
                    color: filter === type ? 'var(--ink)' : 'var(--ink-3)',
                    boxShadow: filter === type ? 'var(--shadow-sm)' : 'none',
                    border: filter === type ? '1px solid var(--line)' : '1px solid transparent',
                  }}
                >
                  <span>{FILTER_LABELS[type]}</span>
                  <span style={{ fontSize: 13, fontFamily: 'var(--font-mono)', color: 'var(--ink-4)' }}>{filterCounts(type)}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-3)', marginBottom: 8 }}>Tags fréquents</h4>
            <div className="flex flex-wrap gap-1.5">
              {TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                  className="chip tag"
                  style={{
                    cursor: 'pointer',
                    background: activeTag === tag ? 'var(--accent-soft)' : undefined,
                    color: activeTag === tag ? 'var(--accent-ink)' : undefined,
                    borderColor: activeTag === tag ? 'var(--accent)' : undefined,
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-3)', marginBottom: 8 }}>Période</h4>
            <div className="flex flex-col gap-0.5">
              {PERIODS.map(([label]) => (
                <button
                  key={label}
                  onClick={() => setActivePeriod(activePeriod === label ? null : label)}
                  className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left"
                  style={{
                    background: activePeriod === label ? 'var(--bg-raised)' : 'transparent',
                    color: activePeriod === label ? 'var(--ink)' : 'var(--ink-3)',
                    boxShadow: activePeriod === label ? 'var(--shadow-sm)' : 'none',
                    border: activePeriod === label ? '1px solid var(--line)' : '1px solid transparent',
                  }}
                >
                  <span>{label}</span>
                  <span style={{ fontSize: 13, fontFamily: 'var(--font-mono)', color: 'var(--ink-4)' }}>
                    {experiences.filter((e) => PERIODS.find(([l]) => l === label)?.[1](e.date)).length}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* LinkedIn CTA */}
          <div className="card" style={{ background: 'var(--accent-soft)', border: 'none', padding: 14 }}>
            <div className="flex gap-2 items-start">
              <Icon name="sparkles" style={{ color: 'var(--accent-ink)', marginTop: 2 }} />
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--accent-ink)' }}>Importer ton LinkedIn</div>
                <div style={{ fontSize: 14, color: 'var(--accent-ink)', opacity: 0.8, marginTop: 2, marginBottom: 10 }}>
                  On récupère tes expériences et tu les enrichis ensuite.
                </div>
                <button className="btn btn-sm" style={{ background: 'var(--bg-raised)' }} onClick={() => showToast('Intégration LinkedIn bientôt disponible')}>
                  <Icon name="link" size={12} /> Connecter
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Liste expériences */}
        <div className="flex flex-col gap-3">
          {/* Formulaire inline ajout / édition */}
          {showForm && (
            <div className="card" style={{ border: '1px solid var(--accent)', background: 'var(--accent-soft)' }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--accent-ink)', marginBottom: 12 }}>
                {editingId ? 'Modifier le bloc' : 'Nouveau bloc'}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 10 }}>
                <div className="form-row">
                  <label>Titre *</label>
                  <input ref={titleRef} value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Ex : Stage Data Analyst" />
                </div>
                <div className="form-row">
                  <label>Organisation</label>
                  <input value={form.org} onChange={e => setForm({ ...form, org: e.target.value })} placeholder="Ex : Doctolib" />
                </div>
                <div className="form-row">
                  <label>Période</label>
                  <input value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} placeholder="Ex : Juin — Août 2024" />
                </div>
                <div className="form-row">
                  <label>Type</label>
                  <select value={form.kind} onChange={e => setForm({ ...form, kind: e.target.value as ExpKind })}>
                    {(Object.entries(KIND_LABELS) as [ExpKind, string][]).map(([k, v]) => (
                      <option key={k} value={k}>{v}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="btn btn-primary btn-sm" onClick={submitForm} disabled={!form.title.trim()} style={{ opacity: form.title.trim() ? 1 : 0.5 }}>
                  {editingId ? 'Sauvegarder' : 'Ajouter'}
                </button>
                <button className="btn btn-sm" onClick={() => { setShowForm(false); setEditingId(null) }}>
                  Annuler
                </button>
              </div>
            </div>
          )}

          {filtered.length === 0 && (
            <div className="ph" style={{ height: 200 }}>
              {experiences.length === 0 ? 'Aucune expérience — clique sur "Nouveau bloc" pour commencer' : 'Aucune expérience ne correspond aux filtres'}
            </div>
          )}
          {filtered.map((e) => (
            <div
              key={e.id}
              className="card"
              style={{ transition: 'box-shadow 120ms' }}
              onMouseEnter={(el) => { el.currentTarget.style.boxShadow = 'var(--shadow)' }}
              onMouseLeave={(el) => { el.currentTarget.style.boxShadow = '' }}
            >
              {/* Head */}
              <div className="flex items-start gap-3 mb-3">
                <div
                  className="flex items-center justify-center rounded font-bold text-sm flex-shrink-0"
                  style={{ width: 36, height: 36, background: 'var(--bg-sunken)', color: 'var(--ink-2)', borderRadius: 8 }}
                >
                  {e.logo}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--ink)' }}>{e.title}</div>
                  <div style={{ fontSize: 14, color: 'var(--ink-3)', marginTop: 1 }}>{e.org}</div>
                  <div style={{ fontSize: 13, color: 'var(--ink-4)', fontFamily: 'var(--font-mono)', marginTop: 1 }}>{e.date}</div>
                </div>
                <div className="flex gap-1">
                  <button className="btn btn-ghost btn-sm btn-icon" title="Modifier" onClick={() => openEdit(e)}>
                    <Icon name="edit" size={13} />
                  </button>
                  <button className="btn btn-ghost btn-sm btn-icon" title="Dupliquer" onClick={() => copyExp(e)}>
                    <Icon name="copy" size={13} />
                  </button>
                  <button className="btn btn-ghost btn-sm btn-icon" title="Supprimer" onClick={() => deleteExp(e.id)}>
                    <Icon name="trash" size={13} />
                  </button>
                </div>
              </div>

              {/* Bullets */}
              {e.bullets.length > 0 ? (
                <ul style={{ margin: '0 0 10px 0', padding: '0 0 0 16px', fontSize: 15, color: 'var(--ink-2)', lineHeight: 1.6 }}>
                  {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              ) : (
                <div style={{ fontSize: 14, color: 'var(--ink-4)', fontStyle: 'italic', marginBottom: 10 }}>
                  Aucune description — clique sur modifier pour enrichir ce bloc.
                </div>
              )}

              {/* Tags */}
              {e.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {e.tags.map((tag) => <span key={tag} className="chip tag">{tag}</span>)}
                </div>
              )}

              {/* Footer */}
              <div className="flex items-center gap-2" style={{ fontSize: 13, color: 'var(--ink-3)', borderTop: '1px solid var(--line)', paddingTop: 10 }}>
                <Icon name="file" size={12} />
                <span>Utilisé dans {e.usedIn} CV</span>
                <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent)', fontSize: 14 }}>
                  ★ {e.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
