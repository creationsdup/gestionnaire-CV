import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '@/components/ui/Icon'
import { type AppStatus } from '@/data/mock'
import { useApplicationStore, buildApplication } from '@/store/applicationStore'
import { useUIStore } from '@/store/uiStore'

const STATUS_OPTIONS: { value: AppStatus; label: string }[] = [
  { value: 'draft', label: 'À postuler' },
  { value: 'applied', label: 'Envoyé' },
  { value: 'interview', label: 'Entretien' },
  { value: 'offer', label: 'Offre' },
  { value: 'rejected', label: 'Refus' },
]

const MODE_OPTIONS = ['Sur site', 'Remote', 'Hybride']
const SOURCE_OPTIONS = ['LinkedIn', 'Indeed', 'Welcome to the Jungle', 'Site carrière', 'Réseau', 'Cabinet', 'Autre']

interface FormState {
  company: string
  role: string
  status: AppStatus
  location: string
  mode: string
  duration: string
  deadline: string
  salary: string
  source: string
  contact: string
  url: string
}

const EMPTY: FormState = {
  company: '',
  role: '',
  status: 'draft',
  location: '',
  mode: '',
  duration: '',
  deadline: '',
  salary: '',
  source: '',
  contact: '',
  url: '',
}

const LOGO_COLORS: Record<string, string> = {
  A: '#C4673B', B: '#6B8E63', C: '#B25A57', D: '#4A6B82',
  E: '#7B6FA0', F: '#C4933B', G: '#4A8282', H: '#82674A',
}

function getColor(company: string): string {
  const colors = Object.values(LOGO_COLORS)
  const code = company.charCodeAt(0) || 0
  return colors[code % colors.length]
}

function PreviewCard({ form }: { form: FormState }) {
  const company = form.company || 'Entreprise'
  const role = form.role || 'Intitulé du poste'
  const color = form.company ? getColor(form.company) : 'var(--ink-4)'
  const logo = form.company ? form.company.trim().slice(0, 2).toUpperCase() : '??'

  return (
    <div className="card" style={{ position: 'sticky', top: 80 }}>
      <div style={{ fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-3)', marginBottom: 14 }}>
        Aperçu
      </div>

      {/* Header carte */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className="flex items-center justify-center font-semibold flex-shrink-0"
          style={{ width: 40, height: 40, background: color + '18', color, fontSize: 15, borderRadius: 8 }}
        >
          {logo}
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--ink)' }}>{company}</div>
          <div style={{ fontSize: 14, color: 'var(--ink-3)' }}>{role}</div>
        </div>
      </div>

      {/* Détails */}
      <div className="flex flex-col gap-2" style={{ fontSize: 14, color: 'var(--ink-2)' }}>
        {form.location && (
          <div className="flex items-center gap-2">
            <Icon name="pin" size={13} style={{ color: 'var(--ink-4)', flexShrink: 0 }} />
            <span>{form.location}{form.mode ? ` · ${form.mode}` : ''}</span>
          </div>
        )}
        {form.duration && (
          <div className="flex items-center gap-2">
            <Icon name="clock" size={13} style={{ color: 'var(--ink-4)', flexShrink: 0 }} />
            <span>{form.duration}</span>
          </div>
        )}
        {form.salary && (
          <div className="flex items-center gap-2">
            <Icon name="layers" size={13} style={{ color: 'var(--ink-4)', flexShrink: 0 }} />
            <span>{form.salary}</span>
          </div>
        )}
        {form.deadline && (
          <div className="flex items-center gap-2">
            <Icon name="calendar" size={13} style={{ color: 'var(--ink-4)', flexShrink: 0 }} />
            <span>Deadline : {form.deadline}</span>
          </div>
        )}
        {form.source && (
          <div className="flex items-center gap-2">
            <Icon name="link" size={13} style={{ color: 'var(--ink-4)', flexShrink: 0 }} />
            <span>{form.source}</span>
          </div>
        )}
      </div>

      {/* Statut badge */}
      <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--line)' }}>
        <span
          className="chip"
          style={{
            background: form.status === 'draft' ? 'var(--bg-sunken)' :
              form.status === 'applied' ? 'var(--info-soft, #EFF6FF)' :
              form.status === 'interview' ? 'var(--warning-soft, #FFFBEB)' :
              form.status === 'offer' ? 'var(--success-soft, #F0FDF4)' :
              'var(--danger-soft, #FEF2F2)',
            color: form.status === 'draft' ? 'var(--ink-3)' :
              form.status === 'applied' ? '#1D4ED8' :
              form.status === 'interview' ? '#92400E' :
              form.status === 'offer' ? '#166534' :
              '#991B1B',
          }}
        >
          {STATUS_OPTIONS.find(s => s.value === form.status)?.label}
        </span>
      </div>
    </div>
  )
}

export function NewApplicationPage() {
  const navigate = useNavigate()
  const { showToast } = useUIStore()
  const addApplication = useApplicationStore((s) => s.addApplication)
  const [form, setForm] = useState<FormState>({ ...EMPTY })
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})

  const set = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const validate = (): boolean => {
    const errs: Partial<Record<keyof FormState, string>> = {}
    if (!form.company.trim()) errs.company = 'Champ requis'
    if (!form.role.trim()) errs.role = 'Champ requis'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) return
    const app = buildApplication({
      company: form.company.trim(),
      role: form.role.trim(),
      status: form.status,
      location: form.location || undefined,
      mode: form.mode || undefined,
      duration: form.duration || undefined,
      deadline: form.deadline || undefined,
      salary: form.salary || undefined,
      source: form.source || undefined,
      contact: form.contact || undefined,
      url: form.url || undefined,
    })
    addApplication(app)
    showToast('Candidature ajoutée')
    navigate('/candidatures')
  }

  return (
    <div>
      <div className="topbar">
        <div className="flex items-center gap-3">
          <button
            className="btn btn-ghost btn-sm btn-icon"
            onClick={() => navigate('/candidatures')}
            aria-label="Retour"
          >
            <Icon name="chevronLeft" size={16} />
          </button>
          <div>
            <h1>Nouvelle candidature</h1>
            <div className="sub">Remplis les infos clés — tu pourras compléter ensuite.</div>
          </div>
        </div>
        <div className="topbar-actions">
          <button className="btn btn-sm" onClick={() => navigate('/candidatures')}>
            Annuler
          </button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            <Icon name="check" size={14} /> Créer la candidature
          </button>
        </div>
      </div>

      <div className="grid gap-6 items-start lg:grid-cols-[1fr_320px]">
        {/* Formulaire */}
        <div className="flex flex-col gap-5">

          {/* Infos principales */}
          <div className="card">
            <h2 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 16px', letterSpacing: '-0.01em' }}>
              Informations principales
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-row" style={{ gridColumn: '1 / -1' }}>
                <label>Entreprise <span style={{ color: 'var(--danger)' }}>*</span></label>
                <input
                  value={form.company}
                  onChange={(e) => set('company', e.target.value)}
                  placeholder="Ex : Doctolib"
                  style={{ borderColor: errors.company ? 'var(--danger)' : undefined }}
                  autoFocus
                />
                {errors.company && (
                  <span style={{ fontSize: 13, color: 'var(--danger)', marginTop: 4 }}>{errors.company}</span>
                )}
              </div>
              <div className="form-row" style={{ gridColumn: '1 / -1' }}>
                <label>Poste <span style={{ color: 'var(--danger)' }}>*</span></label>
                <input
                  value={form.role}
                  onChange={(e) => set('role', e.target.value)}
                  placeholder="Ex : Stage Data Analyst – 6 mois"
                  style={{ borderColor: errors.role ? 'var(--danger)' : undefined }}
                />
                {errors.role && (
                  <span style={{ fontSize: 13, color: 'var(--danger)', marginTop: 4 }}>{errors.role}</span>
                )}
              </div>
              <div className="form-row">
                <label>Statut</label>
                <select value={form.status} onChange={(e) => set('status', e.target.value as AppStatus)}>
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>
              <div className="form-row">
                <label>Source</label>
                <select value={form.source} onChange={(e) => set('source', e.target.value)}>
                  <option value="">— Sélectionner —</option>
                  {SOURCE_OPTIONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Détails du poste */}
          <div className="card">
            <h2 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 16px', letterSpacing: '-0.01em' }}>
              Détails du poste
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-row">
                <label>Localisation</label>
                <input
                  value={form.location}
                  onChange={(e) => set('location', e.target.value)}
                  placeholder="Ex : Paris 9e"
                />
              </div>
              <div className="form-row">
                <label>Mode de travail</label>
                <select value={form.mode} onChange={(e) => set('mode', e.target.value)}>
                  <option value="">— Sélectionner —</option>
                  {MODE_OPTIONS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div className="form-row">
                <label>Durée / Contrat</label>
                <input
                  value={form.duration}
                  onChange={(e) => set('duration', e.target.value)}
                  placeholder="Ex : Stage 6 mois, CDI…"
                />
              </div>
              <div className="form-row">
                <label>Rémunération</label>
                <input
                  value={form.salary}
                  onChange={(e) => set('salary', e.target.value)}
                  placeholder="Ex : 1 200 €/mois"
                />
              </div>
              <div className="form-row" style={{ gridColumn: '1 / -1' }}>
                <label>Deadline de candidature</label>
                <input
                  type="date"
                  value={form.deadline}
                  onChange={(e) => set('deadline', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Contact RH */}
          <div className="card">
            <h2 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 16px', letterSpacing: '-0.01em' }}>
              Contact RH
            </h2>
            <div className="form-row">
              <label>Nom du recruteur / contact</label>
              <input
                value={form.contact}
                onChange={(e) => set('contact', e.target.value)}
                placeholder="Ex : Marie Dupont – Talent Acquisition"
              />
            </div>
            <div className="form-row" style={{ marginTop: 12 }}>
              <label>Lien de l'offre</label>
              <input
                type="url"
                value={form.url}
                onChange={(e) => set('url', e.target.value)}
                placeholder="https://…"
              />
            </div>
          </div>

          {/* Actions mobile */}
          <div className="flex gap-3 lg:hidden">
            <button className="btn" style={{ flex: 1 }} onClick={() => navigate('/candidatures')}>
              Annuler
            </button>
            <button className="btn btn-primary" style={{ flex: 2 }} onClick={handleSubmit}>
              <Icon name="check" size={14} /> Créer la candidature
            </button>
          </div>
        </div>

        {/* Aperçu live */}
        <PreviewCard form={form} />
      </div>
    </div>
  )
}
