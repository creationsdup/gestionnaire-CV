import { useState, useEffect, useRef } from 'react'
import { Icon } from '@/components/ui/Icon'
import { useUIStore } from '@/store/uiStore'

type CalendarView = 'month' | 'week' | 'agenda'
type EventColor = 'warning' | 'danger' | 'success' | 'info' | 'accent' | 'muted'
type EventKind = 'Entretien' | 'Deadline' | 'Offre' | 'Relance' | 'À faire' | 'Autre'

interface CalEvent {
  id: string
  kind: EventKind
  label: string
  color: EventColor
  time?: string
  sub?: string
  duration?: number
  company?: string
}

// WHY: keyed by "YYYY-MM-DD" pour supporter plusieurs mois
type EventStore = Record<string, CalEvent[]>

const KIND_COLOR: Record<EventKind, EventColor> = {
  'Entretien': 'warning',
  'Deadline':  'danger',
  'Offre':     'success',
  'Relance':   'info',
  'À faire':   'accent',
  'Autre':     'muted',
}

const COLOR_MAP: Record<EventColor, { bg: string; fg: string; dot: string }> = {
  warning: { bg: 'var(--warning-soft)', fg: '#8B6816', dot: 'var(--warning)' },
  danger:  { bg: 'var(--danger-soft)',  fg: 'var(--danger)', dot: 'var(--danger)' },
  success: { bg: 'var(--success-soft)', fg: '#3D5837', dot: 'var(--success)' },
  info:    { bg: 'var(--info-soft)',    fg: 'var(--info)', dot: 'var(--info)' },
  accent:  { bg: 'var(--accent-soft)', fg: 'var(--accent-ink)', dot: 'var(--accent)' },
  muted:   { bg: 'var(--bg-sunken)',   fg: 'var(--ink-3)', dot: 'var(--ink-4)' },
}


const DAYS_SHORT  = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']
const MONTH_NAMES = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre']
const HOURS       = Array.from({ length: 13 }, (_, i) => i + 8)
const KIND_OPTIONS: EventKind[] = ['Entretien', 'Deadline', 'Offre', 'Relance', 'À faire', 'Autre']

function dateKey(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

function buildCells(year: number, month: number) {
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstDow    = new Date(year, month, 1).getDay()
  const offset      = (firstDow + 6) % 7
  const prevDays    = new Date(year, month, 0).getDate()
  const cells: { day: number; muted: boolean }[] = []
  for (let i = 0; i < offset; i++)
    cells.push({ day: prevDays - (offset - 1 - i), muted: true })
  for (let d = 1; d <= daysInMonth; d++)
    cells.push({ day: d, muted: false })
  let nd = 1
  while (cells.length % 7 !== 0) cells.push({ day: nd++, muted: true })
  return cells
}

function getWeekDays(year: number, month: number, day: number): Date[] {
  const d   = new Date(year, month, day)
  const dow = (d.getDay() + 6) % 7
  return Array.from({ length: 7 }, (_, i) => {
    const cur = new Date(year, month, day - dow + i)
    return cur
  })
}

// ---- Formulaire modal ----

interface EventFormState {
  label: string
  kind: EventKind
  date: string
  time: string
  duration: string
  company: string
  sub: string
}

const EMPTY_FORM = (date: string): EventFormState => ({
  label: '', kind: 'Entretien', date, time: '', duration: '60', company: '', sub: '',
})

interface EventModalProps {
  initialDate: string
  onClose: () => void
  onSave: (dateKey: string, event: CalEvent) => void
}

function EventModal({ initialDate, onClose, onSave }: EventModalProps) {
  const labelRef = useRef<HTMLInputElement>(null)
  const [form, setForm] = useState<EventFormState>(EMPTY_FORM(initialDate))
  const [error, setError] = useState('')

  useEffect(() => {
    labelRef.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const set = (k: keyof EventFormState, v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    if (k === 'label') setError('')
  }

  const handleSubmit = () => {
    if (!form.label.trim()) { setError('Le titre est requis'); return }
    if (!form.date) { setError('La date est requise'); return }
    const color = KIND_COLOR[form.kind]
    const event: CalEvent = {
      id: `ev_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      kind: form.kind,
      label: form.label.trim(),
      color,
      time: form.time || undefined,
      duration: form.duration ? Number(form.duration) : undefined,
      company: form.company.trim() || undefined,
      sub: form.sub.trim() || undefined,
    }
    onSave(form.date, event)
    onClose()
  }

  const kindColor = KIND_COLOR[form.kind]
  const col = COLOR_MAP[kindColor]

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(2px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16,
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        className="card"
        style={{
          width: '100%', maxWidth: 480,
          boxShadow: 'var(--shadow-lg)',
          animation: 'fadeInUp 160ms ease',
          display: 'flex', flexDirection: 'column', gap: 0,
          padding: 0, overflow: 'hidden',
        }}
      >
        {/* Header coloré selon le type */}
        <div style={{ padding: '16px 20px', background: col.bg, borderBottom: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div className="flex items-center gap-2">
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: col.dot, flexShrink: 0, display: 'inline-block' }} />
            <span style={{ fontSize: 15, fontWeight: 700, color: col.fg }}>Nouvel événement</span>
          </div>
          <button className="btn btn-ghost btn-sm btn-icon" onClick={onClose} style={{ color: col.fg }}>
            <Icon name="plus" size={14} style={{ transform: 'rotate(45deg)' }} />
          </button>
        </div>

        <div style={{ padding: '20px 20px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Titre */}
          <div className="form-row">
            <label>Titre <span style={{ color: 'var(--danger)' }}>*</span></label>
            <input
              ref={labelRef}
              value={form.label}
              onChange={(e) => set('label', e.target.value)}
              placeholder="Ex : Entretien RH – Doctolib"
              style={{ borderColor: error ? 'var(--danger)' : undefined }}
              onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit() }}
            />
            {error && <span style={{ fontSize: 13, color: 'var(--danger)', marginTop: 3 }}>{error}</span>}
          </div>

          {/* Type + Entreprise */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div className="form-row">
              <label>Type</label>
              <select value={form.kind} onChange={(e) => set('kind', e.target.value as EventKind)}>
                {KIND_OPTIONS.map((k) => <option key={k} value={k}>{k}</option>)}
              </select>
            </div>
            <div className="form-row">
              <label>Entreprise</label>
              <input
                value={form.company}
                onChange={(e) => set('company', e.target.value)}
                placeholder="Ex : Doctolib"
              />
            </div>
          </div>

          {/* Date + Heure */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div className="form-row">
              <label>Date <span style={{ color: 'var(--danger)' }}>*</span></label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => set('date', e.target.value)}
              />
            </div>
            <div className="form-row">
              <label>Heure</label>
              <input
                type="time"
                value={form.time}
                onChange={(e) => set('time', e.target.value)}
              />
            </div>
          </div>

          {/* Durée + Note */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div className="form-row">
              <label>Durée (min)</label>
              <input
                type="number"
                min={5}
                step={5}
                value={form.duration}
                onChange={(e) => set('duration', e.target.value)}
                placeholder="60"
              />
            </div>
            <div className="form-row">
              <label>Note courte</label>
              <input
                value={form.sub}
                onChange={(e) => set('sub', e.target.value)}
                placeholder="Ex : Format visio"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: '16px 20px', display: 'flex', gap: 8, justifyContent: 'flex-end', borderTop: '1px solid var(--line)', marginTop: 16 }}>
          <button className="btn btn-sm" onClick={onClose}>Annuler</button>
          <button className="btn btn-primary btn-sm" onClick={handleSubmit}>
            <Icon name="check" size={13} /> Créer l'événement
          </button>
        </div>
      </div>
    </div>
  )
}

// ---- Page principale ----

export function CalendarPage() {
  const { showToast } = useUIStore()
  const today = new Date()
  const [view, setView]             = useState<CalendarView>('month')
  const [calMonth, setCalMonth]     = useState(today.getMonth())
  const [calYear, setCalYear]       = useState(today.getFullYear())
  const [selectedDay, setSelectedDay] = useState(today.getDate())
  const [events, setEvents]         = useState<EventStore>({})
  const [showForm, setShowForm]     = useState(false)
  const [formDate, setFormDate]     = useState(dateKey(today.getFullYear(), today.getMonth(), today.getDate()))
  // Tous les types sont visibles par défaut ; décocher un type le masque
  const [activeKinds, setActiveKinds] = useState<EventKind[]>([...KIND_OPTIONS])

  const toggleKind = (k: EventKind) =>
    setActiveKinds((prev) => prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k])

  const isAllActive = activeKinds.length === KIND_OPTIONS.length

  const applyFilter = (evs: CalEvent[]) =>
    isAllActive ? evs : evs.filter((e) => activeKinds.includes(e.kind))

  const cells       = buildCells(calYear, calMonth)
  const selKey      = dateKey(calYear, calMonth, selectedDay)
  const selectedEvents = applyFilter(events[selKey] ?? [])

  const prevMonth = () => {
    if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1) }
    else setCalMonth(m => m - 1)
    setSelectedDay(1)
  }
  const nextMonth = () => {
    if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1) }
    else setCalMonth(m => m + 1)
    setSelectedDay(1)
  }
  const goToday = () => {
    setCalMonth(today.getMonth()); setCalYear(today.getFullYear()); setSelectedDay(today.getDate())
  }

  const openForm = (date: string) => { setFormDate(date); setShowForm(true) }

  const saveEvent = (key: string, event: CalEvent) => {
    setEvents((prev) => ({ ...prev, [key]: [event, ...(prev[key] ?? [])] }))
    showToast('Événement ajouté')
  }

  const deleteEvent = (key: string, id: string) => {
    setEvents((prev) => {
      const filtered = (prev[key] ?? []).filter((e) => e.id !== id)
      if (filtered.length === 0) { const next = { ...prev }; delete next[key]; return next }
      return { ...prev, [key]: filtered }
    })
    showToast('Événement supprimé')
  }

  const weekDays = getWeekDays(calYear, calMonth, selectedDay)

  // Agenda : tous les events triés et filtrés
  const agendaEntries = Object.entries(events)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, evs]): [string, CalEvent[]] => [key, applyFilter(evs)])
    .filter(([, evs]) => evs.length > 0)

  return (
    <div>
      {showForm && (
        <EventModal
          initialDate={formDate}
          onClose={() => setShowForm(false)}
          onSave={saveEvent}
        />
      )}

      {/* ---- Topbar ---- */}
      <div className="topbar" style={{ position: 'sticky', top: 'calc(-1 * var(--content-padding))', zIndex: 10 }}>
        <div>
          <h1>Calendrier</h1>
          <div className="sub">Tes entretiens, deadlines et relances au même endroit.</div>
        </div>
        <div className="topbar-actions">
          <div className="seg">
            <button className={view === 'month'  ? 'active' : ''} onClick={() => setView('month')}>Mois</button>
            <button className={view === 'week'   ? 'active' : ''} onClick={() => setView('week')}>Semaine</button>
            <button className={view === 'agenda' ? 'active' : ''} onClick={() => setView('agenda')}>Agenda</button>
          </div>
          <button className="btn btn-primary" onClick={() => openForm(selKey)}>
            <Icon name="plus" size={14} /> Ajouter
          </button>
        </div>
      </div>

      {/* ---- Layout principal ---- */}
      <div className="grid gap-5 items-start lg:grid-cols-[1fr_280px]">

        {/* ---- Colonne calendrier ---- */}
        <div>
          {/* Nav mois */}
          <div className="flex items-center gap-2 mb-3">
            <button className="btn btn-sm btn-icon" onClick={prevMonth}><Icon name="chevronLeft" size={13} /></button>
            <span style={{ fontSize: 17, fontWeight: 700 }}>{MONTH_NAMES[calMonth]} {calYear}</span>
            <button className="btn btn-sm btn-icon" onClick={nextMonth}><Icon name="chevronRight" size={13} /></button>
            <button className="btn btn-sm" style={{ marginLeft: 4 }} onClick={goToday}>Aujourd'hui</button>
          </div>

          {/* Filtres */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            <button
              onClick={() => setActiveKinds([...KIND_OPTIONS])}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors border"
              style={{
                background: isAllActive ? 'var(--accent)' : 'var(--bg-raised)',
                color: isAllActive ? '#fff' : 'var(--ink-2)',
                borderColor: isAllActive ? 'var(--accent)' : 'var(--line)',
              }}
            >
              Tous
            </button>
            {KIND_OPTIONS.map((k) => {
              const col     = COLOR_MAP[KIND_COLOR[k]]
              const visible = activeKinds.includes(k)
              return (
                <button
                  key={k}
                  onClick={() => toggleKind(k)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors border"
                  style={{
                    background: visible ? col.bg : 'var(--bg-raised)',
                    color: visible ? col.fg : 'var(--ink-4)',
                    borderColor: visible ? col.dot : 'var(--line)',
                    opacity: visible ? 1 : 0.55,
                    textDecoration: visible ? 'none' : 'line-through',
                  }}
                >
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: visible ? col.dot : 'var(--ink-4)', flexShrink: 0, display: 'inline-block' }} />
                  {k}
                </button>
              )
            })}
          </div>

          {/* ---- Vue Mois ---- */}
          {view === 'month' && (
            <div style={{ overflowX: 'auto' }}>
              <div className="card" style={{ padding: 0, overflow: 'hidden', minWidth: 560 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', background: 'var(--bg-sunken)', borderBottom: '1px solid var(--line)' }}>
                  {DAYS_SHORT.map((d) => (
                    <div key={d} style={{ padding: '10px 8px', fontSize: 12, fontWeight: 600, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.07em', textAlign: 'center' }}>
                      {d}
                    </div>
                  ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)' }}>
                  {cells.map((cell, i) => {
                    const key     = !cell.muted ? dateKey(calYear, calMonth, cell.day) : ''
                    const evs     = key ? applyFilter(events[key] ?? []) : []
                    const isSel   = !cell.muted && cell.day === selectedDay
                    const isToday = !cell.muted && cell.day === today.getDate() && calMonth === today.getMonth() && calYear === today.getFullYear()
                    return (
                      <div
                        key={i}
                        onClick={() => !cell.muted && setSelectedDay(cell.day)}
                        style={{
                          minHeight: 72, padding: '6px 5px',
                          borderRight:  i % 7 !== 6 ? '1px solid var(--line)' : 'none',
                          borderBottom: i < cells.length - 7 ? '1px solid var(--line)' : 'none',
                          background: isSel ? 'var(--accent-soft)' : cell.muted ? 'var(--bg-sunken)' : 'var(--bg-raised)',
                          cursor: cell.muted ? 'default' : 'pointer',
                          transition: 'background 100ms',
                          position: 'relative',
                        }}
                        onMouseEnter={(e) => { e.currentTarget.querySelector<HTMLElement>('.add-btn')?.style.setProperty('opacity', '1') }}
                        onMouseLeave={(e) => { e.currentTarget.querySelector<HTMLElement>('.add-btn')?.style.setProperty('opacity', '0') }}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span style={{
                            fontSize: 13, fontWeight: isToday ? 700 : 400,
                            color: cell.muted ? 'var(--ink-4)' : isToday ? '#fff' : 'var(--ink-2)',
                            background: isToday ? 'var(--accent)' : 'transparent',
                            width: 22, height: 22, borderRadius: '50%',
                            display: 'grid', placeItems: 'center', flexShrink: 0,
                          }}>
                            {cell.day}
                          </span>
                          {evs.length > 2
                            ? <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>+{evs.length - 2}</span>
                            : !cell.muted && (
                              <button
                                className="add-btn btn btn-ghost btn-icon"
                                style={{ width: 18, height: 18, opacity: 0, transition: 'opacity 120ms', padding: 0, borderRadius: 4 }}
                                onClick={(e) => { e.stopPropagation(); openForm(key) }}
                              >
                                <Icon name="plus" size={11} />
                              </button>
                            )
                          }
                        </div>
                        <div className="flex flex-col gap-0.5">
                          {evs.slice(0, 2).map((ev, j) => {
                            const col = COLOR_MAP[ev.color]
                            return (
                              <div key={j} style={{
                                background: col.bg, color: col.fg,
                                fontSize: 11, fontWeight: 500,
                                padding: '2px 4px', borderRadius: 3,
                                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                                display: 'flex', alignItems: 'center', gap: 3,
                              }}>
                                <span style={{ width: 5, height: 5, borderRadius: '50%', background: col.dot, flexShrink: 0 }} />
                                {ev.time && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 700 }}>{ev.time}</span>}
                                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{ev.label}</span>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ---- Vue Semaine ---- */}
          {view === 'week' && (
            <div style={{ overflowX: 'auto' }}>
              <div className="card" style={{ padding: 0, overflow: 'hidden', minWidth: 620 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '56px repeat(7, 1fr)', background: 'var(--bg-sunken)', borderBottom: '1px solid var(--line)' }}>
                  <div />
                  {weekDays.map((d, i) => {
                    const isToday = d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear()
                    const wKey    = dateKey(d.getFullYear(), d.getMonth(), d.getDate())
                    const wEvs    = applyFilter(events[wKey] ?? [])
                    return (
                      <div
                        key={i}
                        style={{ padding: '10px 8px', textAlign: 'center', borderLeft: '1px solid var(--line)', cursor: 'pointer' }}
                        onClick={() => { setCalMonth(d.getMonth()); setCalYear(d.getFullYear()); setSelectedDay(d.getDate()) }}
                      >
                        <div style={{ fontSize: 11, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>{DAYS_SHORT[i]}</div>
                        <div style={{
                          fontSize: 17, fontWeight: isToday ? 700 : 400,
                          color: isToday ? '#fff' : 'var(--ink)',
                          background: isToday ? 'var(--accent)' : 'transparent',
                          width: 28, height: 28, borderRadius: '50%',
                          display: 'grid', placeItems: 'center', margin: '3px auto 0',
                        }}>
                          {d.getDate()}
                        </div>
                        {wEvs.length > 0 && (
                          <div style={{ fontSize: 10, color: 'var(--accent)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>
                            {wEvs.length}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '56px repeat(7, 1fr)', position: 'relative' }}>
                  <div>
                    {HOURS.map((h) => (
                      <div key={h} style={{ height: 48, padding: '4px 6px', fontSize: 11, color: 'var(--ink-4)', textAlign: 'right', fontFamily: 'var(--font-mono)', borderBottom: '1px solid var(--line)' }}>
                        {String(h).padStart(2, '0')}h
                      </div>
                    ))}
                  </div>
                  {weekDays.map((d, di) => {
                    const wKey = dateKey(d.getFullYear(), d.getMonth(), d.getDate())
                    const evs  = applyFilter(events[wKey] ?? []).filter((e) => e.time)
                    return (
                      <div
                        key={di}
                        style={{ position: 'relative', borderLeft: '1px solid var(--line)', cursor: 'pointer' }}
                        onClick={() => openForm(wKey)}
                        title="Cliquer pour ajouter un événement"
                      >
                        {HOURS.map((h) => <div key={h} style={{ height: 48, borderBottom: '1px solid var(--line)' }} />)}
                        {evs.map((ev, j) => {
                          const [hh, mm] = ev.time!.split(':').map(Number)
                          const top    = (hh - 8) * 48 + (mm / 60) * 48
                          const height = Math.max(((ev.duration ?? 45) / 60) * 48, 28)
                          const col    = COLOR_MAP[ev.color]
                          return (
                            <div key={j} style={{ position: 'absolute', top, left: 3, right: 3, height, background: col.bg, color: col.fg, borderRadius: 6, padding: '4px 6px', borderLeft: `3px solid ${col.dot}`, overflow: 'hidden', zIndex: 1 }}>
                              <div style={{ fontWeight: 600, fontSize: 11, lineHeight: 1.3 }}>{ev.label}</div>
                              {ev.sub && height > 36 && <div style={{ fontSize: 10, opacity: 0.8, marginTop: 1 }}>{ev.sub}</div>}
                            </div>
                          )
                        })}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ---- Vue Agenda ---- */}
          {view === 'agenda' && (
            <div>
              {agendaEntries.length === 0 ? (
                <div className="ph" style={{ height: 200 }}>
                  Aucun événement — clique sur "Ajouter" pour commencer
                </div>
              ) : (
                <div className="card" style={{ padding: 0 }}>
                  {agendaEntries.map(([key, evs], i) => {
                    const [y, m, d] = key.split('-').map(Number)
                    const isLast = i === agendaEntries.length - 1
                    return (
                      <div key={key} className="flex gap-4" style={{ padding: '16px 20px', borderBottom: isLast ? 'none' : '1px solid var(--line)', alignItems: 'flex-start' }}>
                        <div style={{ flexShrink: 0, width: 56, textAlign: 'center' }}>
                          <div style={{ fontSize: 26, fontWeight: 700, lineHeight: 1, color: 'var(--ink)' }}>{d}</div>
                          <div style={{ fontSize: 12, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.07em', marginTop: 2 }}>
                            {MONTH_NAMES[m - 1].slice(0, 4).toLowerCase()}. {y !== today.getFullYear() ? y : ''}
                          </div>
                        </div>
                        <div className="flex flex-col gap-2 flex-1">
                          {evs.map((ev) => {
                            const col = COLOR_MAP[ev.color]
                            return (
                              <div key={ev.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 10, background: col.bg, color: col.fg, borderLeft: `3px solid ${col.dot}` }}>
                                {ev.time && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, minWidth: 44, flexShrink: 0 }}>{ev.time}</span>}
                                <div style={{ flex: 1, minWidth: 0 }}>
                                  <div style={{ fontSize: 15, fontWeight: 600 }}>{ev.label}</div>
                                  {(ev.company || ev.sub) && (
                                    <div style={{ fontSize: 13, opacity: 0.8, marginTop: 1 }}>
                                      {[ev.company, ev.sub].filter(Boolean).join(' · ')}
                                    </div>
                                  )}
                                </div>
                                {ev.duration && <span style={{ fontSize: 12, opacity: 0.7, flexShrink: 0 }}>{ev.duration} min</span>}
                                <button
                                  className="btn btn-ghost btn-sm btn-icon"
                                  style={{ flexShrink: 0, color: col.fg, opacity: 0.6 }}
                                  onClick={() => deleteEvent(key, ev.id)}
                                  title="Supprimer"
                                >
                                  <Icon name="trash" size={13} />
                                </button>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* ---- Side panel ---- */}
        <div
          className="flex flex-col gap-4"
          style={{ position: 'sticky', top: 'var(--content-padding)', maxHeight: 'calc(100vh - var(--content-padding) - var(--content-padding))', overflowY: 'auto', paddingBottom: 4 }}
        >
          {/* Détails du jour sélectionné */}
          <div className="side-block">
            <h4>Jour sélectionné</h4>
            <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 2 }}>
              {selectedDay} {MONTH_NAMES[calMonth]} {calYear}
            </div>
            <div style={{ fontSize: 14, color: 'var(--ink-3)', marginBottom: 14 }}>
              {selectedEvents.length === 0
                ? 'Aucun évènement prévu'
                : `${selectedEvents.length} évènement${selectedEvents.length > 1 ? 's' : ''}`}
            </div>

            {selectedEvents.length === 0 ? (
              <button
                className="btn btn-sm"
                style={{ width: '100%', justifyContent: 'center', color: 'var(--ink-3)' }}
                onClick={() => openForm(selKey)}
              >
                <Icon name="plus" size={12} /> Ajouter un événement
              </button>
            ) : (
              <div className="flex flex-col gap-2">
                {selectedEvents.map((ev) => {
                  const col = COLOR_MAP[ev.color]
                  return (
                    <div key={ev.id} style={{ padding: '10px 12px', borderRadius: 8, background: col.bg, color: col.fg, borderLeft: `3px solid ${col.dot}` }}>
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <div className="flex items-center gap-2" style={{ minWidth: 0 }}>
                          {ev.time && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{ev.time}</span>}
                          <span style={{ fontSize: 14, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ev.label}</span>
                        </div>
                        <button
                          className="btn btn-ghost btn-icon"
                          style={{ width: 20, height: 20, flexShrink: 0, color: col.fg, opacity: 0.6, padding: 0 }}
                          onClick={() => deleteEvent(selKey, ev.id)}
                          title="Supprimer"
                        >
                          <Icon name="trash" size={12} />
                        </button>
                      </div>
                      {(ev.company || ev.sub) && (
                        <div style={{ fontSize: 13, opacity: 0.8 }}>
                          {[ev.company, ev.sub].filter(Boolean).join(' · ')}
                        </div>
                      )}
                      {ev.duration && <div style={{ fontSize: 12, opacity: 0.65, marginTop: 2 }}>{ev.duration} min</div>}
                    </div>
                  )
                })}
                <button
                  className="btn btn-ghost btn-sm"
                  style={{ justifyContent: 'center', color: 'var(--ink-3)', marginTop: 2 }}
                  onClick={() => openForm(selKey)}
                >
                  <Icon name="plus" size={12} /> Ajouter
                </button>
              </div>
            )}
          </div>

          {/* Synchroniser */}
          <div className="side-block">
            <h4>Synchroniser</h4>
            <div className="flex flex-col gap-1.5">
              {[
                { t: 'Google Calendar', s: 'Non connecté', active: false },
                { t: 'Apple Calendar',  s: 'Via fichier .ics', active: false },
                { t: 'Outlook',         s: 'Non connecté', active: false },
              ].map((p, i) => (
                <div key={i} className="flex items-center gap-3 rounded-lg p-2" style={{ background: p.active ? 'var(--success-soft)' : 'transparent' }}>
                  <div style={{ width: 30, height: 30, borderRadius: 7, background: 'var(--bg-sunken)', display: 'grid', placeItems: 'center', color: 'var(--ink-2)', flexShrink: 0 }}>
                    <Icon name="calendar" size={14} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink)' }}>{p.t}</div>
                    <div style={{ fontSize: 12, color: p.active ? '#3D5837' : 'var(--ink-3)' }}>{p.s}</div>
                  </div>
                  {p.active
                    ? <Icon name="check" size={14} style={{ color: 'var(--success)', flexShrink: 0 }} />
                    : <button className="btn btn-sm" style={{ flexShrink: 0 }} onClick={() => showToast(`Connexion ${p.t} bientôt disponible`)}>Connecter</button>
                  }
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
