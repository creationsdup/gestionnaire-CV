import { useState, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Icon } from '@/components/ui/Icon'
import { TIMELINE, NOTES, type Note } from '@/data/mock'
import { useApplicationStore } from '@/store/applicationStore'
import { useUIStore } from '@/store/uiStore'

type Tab = 'overview' | 'notes' | 'emails' | 'tasks' | 'cv'

interface Task { label: string; due: string; done: boolean }

export function ApplicationDetailPage() {
  const navigate = useNavigate()
  const { showToast } = useUIStore()
  const applications = useApplicationStore((s) => s.applications)
  const { id } = useParams<{ id: string }>()
  const [tab, setTab] = useState<Tab>('overview')
  const app = applications.find((a) => a.id === id) ?? applications[0]

  // Notes state
  const [notes, setNotes] = useState<Note[]>([...NOTES])
  const [newNote, setNewNote] = useState('')
  const addNote = () => {
    if (!newNote.trim()) return
    const now = new Date()
    const date = `${now.getDate()} ${['jan.','fév.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'][now.getMonth()]}`
    setNotes([{ who: 'Moi', initials: 'M', date, body: newNote.trim() }, ...notes])
    setNewNote('')
  }

  // Tasks state
  const [tasks, setTasks] = useState<Task[]>([])
  const [addingTask, setAddingTask] = useState(false)
  const [newTaskLabel, setNewTaskLabel] = useState('')
  const newTaskRef = useRef<HTMLInputElement>(null)
  const toggleTask = (i: number) =>
    setTasks(tasks.map((t, idx) => idx === i ? { ...t, done: !t.done } : t))
  const addTask = () => {
    if (!newTaskLabel.trim()) return
    setTasks([...tasks, { label: newTaskLabel.trim(), due: '', done: false }])
    setNewTaskLabel('')
    setAddingTask(false)
  }
  const startAddingTask = () => {
    setAddingTask(true)
    setTimeout(() => newTaskRef.current?.focus(), 0)
  }

  if (!app) {
    return (
      <div>
        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/candidatures')}>
          <Icon name="chevronLeft" size={13} /> Retour
        </button>
        <div className="ph mt-6" style={{ height: 200 }}>Candidature introuvable</div>
      </div>
    )
  }

  const statusLabel: Record<string, string> = {
    draft: 'À postuler', applied: 'Envoyé', interview: 'Entretien', offer: 'Offre', rejected: 'Refus',
  }

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/candidatures')}>
          <Icon name="chevronLeft" size={13} /> Retour
        </button>
      </div>

      {/* Header */}
      <div className="flex items-start gap-4 mb-5">
        <div
          className="flex items-center justify-center rounded-xl font-bold text-lg flex-shrink-0"
          style={{ width: 52, height: 52, background: app.color + '20', color: app.color }}
        >
          {app.logo}
        </div>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: 24, fontWeight: 700, margin: 0, letterSpacing: '-0.02em' }}>{app.role}</h1>
          <div className="flex items-center gap-2 mt-1 flex-wrap" style={{ fontSize: 15, color: 'var(--ink-2)' }}>
            <span style={{ fontWeight: 500, color: 'var(--ink)' }}>{app.company}</span>
            {app.location && <><span style={{ color: 'var(--line-2)' }}>·</span><span className="flex items-center gap-1"><Icon name="pin" size={12} /> {app.location}</span></>}
            {app.mode && <><span style={{ color: 'var(--line-2)' }}>·</span><span>{app.mode}</span></>}
            {app.duration && <><span style={{ color: 'var(--line-2)' }}>·</span><span>{app.duration}</span></>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="chip">
            <span className="chip-dot" />
            {statusLabel[app.status] ?? app.status}
          </span>
          <button
            className="btn btn-sm btn-icon"
            onClick={() => showToast('Menu contextuel bientôt disponible')}
          >
            <Icon name="more" size={15} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tab-bar">
        {([
          ['overview', 'Aperçu'],
          ['notes', `Notes${notes.length > 0 ? ` · ${notes.length}` : ''}`],
          ['emails', 'Emails'],
          ['tasks', `Tâches${tasks.length > 0 ? ` · ${tasks.filter(t => !t.done).length}` : ''}`],
          ['cv', 'CV envoyé'],
        ] as [Tab, string][]).map(([tabId, label]) => (
          <button key={tabId} className={tab === tabId ? 'active' : ''} onClick={() => setTab(tabId)}>
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_280px]">
        {/* Main content */}
        <div>
          {tab === 'overview' && (
            <div>
              <div className="section-title" style={{ margin: '0 0 14px' }}>
                <h2 style={{ fontSize: 18 }}>Timeline</h2>
              </div>
              {TIMELINE.length === 0 ? (
                <div className="ph" style={{ height: 160 }}>Aucun événement dans la timeline</div>
              ) : (
                <div className="timeline">
                  {TIMELINE.map((e, i) => (
                    <div className={`timeline-item ${e.state}`} key={i}>
                      <div className="timeline-date">{e.date}</div>
                      <div className="timeline-title">{e.title}</div>
                      <div className="timeline-body">{e.body}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'notes' && (
            <div>
              <div className="card mb-4 flex gap-3 items-center" style={{ padding: 10 }}>
                <div className="avatar">M</div>
                <input
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addNote()}
                  placeholder="Ajouter une note…"
                  style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: 15, color: 'var(--ink)' }}
                />
                <button
                  className="btn btn-sm btn-primary"
                  onClick={addNote}
                  disabled={!newNote.trim()}
                  style={{ opacity: newNote.trim() ? 1 : 0.5 }}
                >
                  Ajouter
                </button>
              </div>
              {notes.length === 0 && (
                <div className="ph" style={{ height: 120 }}>Aucune note — sois le premier à en ajouter une</div>
              )}
              {notes.map((n, i) => (
                <div className="note" key={i}>
                  <div className="note-head">
                    <div className="avatar" style={{ width: 22, height: 22, fontSize: 13 }}>{n.initials}</div>
                    <span style={{ fontSize: 14, fontWeight: 500 }}>{n.who}</span>
                    <span className="note-date">{n.date}</span>
                  </div>
                  <div className="note-body">{n.body}</div>
                </div>
              ))}
            </div>
          )}

          {tab === 'emails' && (
            <div className="ph" style={{ height: 160 }}>
              Intégration Gmail bientôt disponible
            </div>
          )}

          {tab === 'tasks' && (
            <div className="flex flex-col gap-2">
              {tasks.length === 0 && !addingTask && (
                <div className="ph" style={{ height: 120 }}>Aucune tâche — ajoute-en une ci-dessous</div>
              )}
              {tasks.map((task, i) => (
                <div
                  className="note flex items-center gap-3"
                  key={i}
                  style={{ cursor: 'pointer' }}
                  onClick={() => toggleTask(i)}
                >
                  <div style={{
                    width: 18, height: 18, borderRadius: 5, flexShrink: 0,
                    border: '1.5px solid ' + (task.done ? 'var(--success)' : 'var(--ink-4)'),
                    background: task.done ? 'var(--success)' : 'transparent',
                    display: 'grid', placeItems: 'center', color: '#fff',
                    transition: 'all 120ms',
                  }}>
                    {task.done && <Icon name="check" size={10} />}
                  </div>
                  <div style={{ flex: 1, textDecoration: task.done ? 'line-through' : 'none', color: task.done ? 'var(--ink-3)' : 'var(--ink)', fontSize: 15 }}>
                    {task.label}
                  </div>
                  {task.due && <div style={{ fontSize: 13, fontFamily: 'var(--font-mono)', color: 'var(--ink-3)' }}>{task.due}</div>}
                </div>
              ))}

              {addingTask ? (
                <div className="note flex items-center gap-3">
                  <div style={{ width: 18, height: 18, borderRadius: 5, border: '1.5px solid var(--ink-4)', flexShrink: 0 }} />
                  <input
                    ref={newTaskRef}
                    value={newTaskLabel}
                    onChange={(e) => setNewTaskLabel(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') addTask()
                      if (e.key === 'Escape') { setAddingTask(false); setNewTaskLabel('') }
                    }}
                    placeholder="Intitulé de la tâche…"
                    style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: 15, color: 'var(--ink)' }}
                  />
                  <button className="btn btn-sm btn-primary" onClick={addTask} disabled={!newTaskLabel.trim()} style={{ opacity: newTaskLabel.trim() ? 1 : 0.5 }}>
                    OK
                  </button>
                  <button className="btn btn-sm" onClick={() => { setAddingTask(false); setNewTaskLabel('') }}>
                    Annuler
                  </button>
                </div>
              ) : (
                <button className="btn btn-sm mt-2" style={{ alignSelf: 'flex-start' }} onClick={startAddingTask}>
                  <Icon name="plus" size={12} /> Ajouter une tâche
                </button>
              )}
            </div>
          )}

          {tab === 'cv' && (
            <div className="card flex gap-6 items-start" style={{ padding: 24 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
                  Version envoyée
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: 1.1, marginBottom: 8 }}>
                  Aucun CV associé
                </div>
                <div style={{ fontSize: 15, color: 'var(--ink-2)', marginBottom: 14 }}>
                  Assemble un CV dans le CV Builder puis associe-le à cette candidature.
                </div>
                <div className="flex gap-2">
                  <button className="btn btn-sm" onClick={() => showToast('Téléchargement PDF bientôt disponible')}>
                    <Icon name="download" size={13} /> Télécharger
                  </button>
                  <button className="btn btn-sm" onClick={() => navigate('/cv')}>
                    <Icon name="copy" size={13} /> Ouvrir le CV Builder
                  </button>
                </div>
              </div>
              <div className="ph" style={{ width: 180, height: 254 }}>Aperçu CV</div>
            </div>
          )}
        </div>

        {/* Side panel */}
        <div className="flex flex-col gap-4">
          {app.nextDate && (
            <div className="side-block">
              <h4>Prochaine étape</h4>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, lineHeight: 1.1, letterSpacing: '-0.01em' }}>
                {app.nextLabel ?? 'Entretien'}
              </div>
              <div style={{ fontSize: 15, color: 'var(--ink-2)', marginTop: 4, marginBottom: 12 }}>
                {app.nextDate}
              </div>
              <div className="flex gap-2">
                <button
                  className="btn btn-sm btn-primary"
                  style={{ flex: 1, justifyContent: 'center' }}
                  onClick={() => showToast('Lien de visio non configuré')}
                >
                  Rejoindre
                </button>
                <button
                  className="btn btn-sm btn-icon"
                  onClick={() => navigate('/calendrier')}
                  title="Voir dans le calendrier"
                >
                  <Icon name="calendar" size={14} />
                </button>
              </div>
            </div>
          )}

          <div className="side-block">
            <h4>Détails</h4>
            <div className="kv">
              <span className="k">Statut</span>
              <span className="v">{statusLabel[app.status] ?? app.status}</span>
            </div>
            {app.source && <div className="kv"><span className="k">Source</span><span className="v">{app.source}</span></div>}
            {app.salary && <div className="kv"><span className="k">Salaire</span><span className="v">{app.salary}</span></div>}
            {app.duration && <div className="kv"><span className="k">Durée</span><span className="v">{app.duration}</span></div>}
            <div className="kv">
              <span className="k">Match</span>
              <span className="v" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                {app.match}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
