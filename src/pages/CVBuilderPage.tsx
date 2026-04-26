import { useState, useRef } from 'react'
import { Icon } from '@/components/ui/Icon'
import { EXPERIENCES, CV_SELECTED, CV_RECOMMENDED, CV_TEMPLATES, PROFILE, type Experience } from '@/data/mock'
import { useUIStore } from '@/store/uiStore'

type CvTab = 'content' | 'profile' | 'sections' | 'atscheck'
type CvStyle = string

interface Profile {
  first: string; last: string; role: string; email: string; phone: string
  location: string; linkedin: string; github: string; summary: string
  skills: string[]; softSkills: string[]
  languages: { name: string; level: string }[]
  hobbies: string[]
}

interface Sections {
  summary: boolean; experience: boolean; education: boolean; projects: boolean
  skills: boolean; languages: boolean; hobbies: boolean; references: boolean
}

// ---- CV Preview ----
function Entry({ e, short = false, classic = false }: { e: Experience; short?: boolean; classic?: boolean }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          {classic
            ? <span style={{ fontSize: 9.5 }}><strong>{e.title}</strong> — {e.org}</span>
            : <><div style={{ fontSize: 10, fontWeight: 700 }}>{e.title}</div><div style={{ fontSize: 9, color: '#666' }}>{e.org}</div></>
          }
        </div>
        <div style={{ fontSize: 9, color: '#888', whiteSpace: 'nowrap', marginLeft: 8 }}>{e.date}</div>
      </div>
      <ul style={{ margin: '3px 0 0 12px', padding: 0, fontSize: 8.5, color: '#444', lineHeight: 1.5 }}>
        {e.bullets.slice(0, short ? 2 : 99).map((b, i) => <li key={i}>{b}</li>)}
      </ul>
    </div>
  )
}

function PhotoCircle({ photo, size = 72 }: { photo: string | null; size?: number }) {
  if (!photo) return null
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: `url(${photo}) center/cover`, flexShrink: 0,
      border: '1px solid #ccc',
    }} />
  )
}

function CVPreview({ style, selected, profile, photo, sections }: {
  style: CvStyle; selected: Set<string>; profile: Profile; photo: string | null; sections: Sections
}) {
  const picked = EXPERIENCES.filter((e) => selected.has(e.id))
  const edu = picked.filter((e) => e.kind === 'education')
  const exp = picked.filter((e) => e.kind === 'experience')
  const proj = picked.filter((e) => e.kind === 'project' || e.kind === 'volunteer')
  const name = `${profile.first} ${profile.last}`

  const sheetStyle: React.CSSProperties = {
    width: 595, minHeight: 842, background: '#fff', boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
    borderRadius: 4, padding: 0, overflow: 'hidden', flexShrink: 0,
    fontFamily: 'Calibri, Carlito, sans-serif', fontSize: 10,
  }

  if (style === 'ats') {
    return (
      <div style={sheetStyle}>
        <div style={{ padding: '32px 40px', fontSize: 10 }}>
          <h1 style={{ fontSize: 18, margin: '0 0 2px', letterSpacing: '-0.02em' }}>{name}</h1>
          <div style={{ fontSize: 11, color: '#555', marginBottom: 3 }}>{profile.role}</div>
          <div style={{ fontSize: 9, color: '#777', marginBottom: 16 }}>{profile.email} | {profile.phone} | {profile.location} | {profile.linkedin}</div>
          {sections.summary && <><div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid #000', paddingBottom: 2, marginBottom: 6 }}>RÉSUMÉ</div><p style={{ fontSize: 9.5, color: '#444', lineHeight: 1.5, margin: '0 0 14px' }}>{profile.summary}</p></>}
          {sections.experience && exp.length > 0 && <><div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid #000', paddingBottom: 2, marginBottom: 6 }}>EXPÉRIENCE PROFESSIONNELLE</div>{exp.map((e) => <Entry key={e.id} e={e} />)}</>}
          {sections.education && edu.length > 0 && <><div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid #000', paddingBottom: 2, marginBottom: 6, marginTop: 12 }}>FORMATION</div>{edu.map((e) => <Entry key={e.id} e={e} />)}</>}
          {sections.projects && proj.length > 0 && <><div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid #000', paddingBottom: 2, marginBottom: 6, marginTop: 12 }}>PROJETS</div>{proj.map((e) => <Entry key={e.id} e={e} short />)}</>}
          {sections.skills && <><div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid #000', paddingBottom: 2, marginBottom: 6, marginTop: 12 }}>COMPÉTENCES</div><p style={{ fontSize: 9.5, margin: 0 }}>{profile.skills.join(', ')}</p></>}
          {sections.languages && <><div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid #000', paddingBottom: 2, marginBottom: 6, marginTop: 12 }}>LANGUES</div><p style={{ fontSize: 9.5, margin: 0 }}>{profile.languages.map((l) => `${l.name} (${l.level})`).join(', ')}</p></>}
        </div>
      </div>
    )
  }

  if (style === 'modern') {
    return (
      <div style={{ ...sheetStyle, display: 'flex' }}>
        <div style={{ width: 175, background: '#2B241D', color: '#FAF6F0', padding: '28px 18px', flexShrink: 0 }}>
          {photo && <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}><PhotoCircle photo={photo} size={80} /></div>}
          <h1 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 3px', color: '#FAF6F0' }}>{profile.first}<br />{profile.last}</h1>
          <div style={{ fontSize: 9, color: '#B8AE9F', marginBottom: 14 }}>{profile.role}</div>
          <h3 style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#B8AE9F', margin: '12px 0 5px' }}>Contact</h3>
          {[profile.email, profile.phone, profile.location, profile.linkedin].map((v) => <div key={v} style={{ fontSize: 8.5, color: '#E6DDCD', marginBottom: 2 }}>{v}</div>)}
          {sections.skills && <><h3 style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#B8AE9F', margin: '12px 0 5px' }}>Compétences</h3>{profile.skills.map((s) => <div key={s} style={{ fontSize: 8.5, background: '#C4673B', color: '#fff', padding: '2px 6px', borderRadius: 10, display: 'inline-block', marginRight: 3, marginBottom: 3 }}>{s}</div>)}</>}
          {sections.languages && <><h3 style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#B8AE9F', margin: '12px 0 5px' }}>Langues</h3>{profile.languages.map((l) => <div key={l.name} style={{ fontSize: 8.5, color: '#E6DDCD', marginBottom: 2 }}>{l.name} — {l.level}</div>)}</>}
        </div>
        <div style={{ flex: 1, padding: '28px 22px', fontSize: 10 }}>
          {sections.summary && <><h2 style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#C4673B', borderBottom: '1px solid #E6DDCD', paddingBottom: 3, marginBottom: 8 }}>Profil</h2><p style={{ fontSize: 9.5, color: '#444', lineHeight: 1.4, marginBottom: 12 }}>{profile.summary}</p></>}
          {sections.education && edu.length > 0 && <><h2 style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#C4673B', borderBottom: '1px solid #E6DDCD', paddingBottom: 3, marginBottom: 8 }}>Formation</h2>{edu.map((e) => <Entry key={e.id} e={e} />)}</>}
          {sections.experience && exp.length > 0 && <><h2 style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#C4673B', borderBottom: '1px solid #E6DDCD', paddingBottom: 3, marginBottom: 8, marginTop: 12 }}>Expériences</h2>{exp.map((e) => <Entry key={e.id} e={e} />)}</>}
          {sections.projects && proj.length > 0 && <><h2 style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#C4673B', borderBottom: '1px solid #E6DDCD', paddingBottom: 3, marginBottom: 8, marginTop: 12 }}>Projets</h2>{proj.map((e) => <Entry key={e.id} e={e} short />)}</>}
        </div>
      </div>
    )
  }

  if (style === 'creative') {
    return (
      <div style={{ ...sheetStyle, padding: '36px 40px', fontSize: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14, marginBottom: 20 }}>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: 26, fontWeight: 700, margin: 0, letterSpacing: '-0.03em' }}>{profile.first} {profile.last}.</h1>
            {sections.summary && <div style={{ fontSize: 10, color: '#666', marginTop: 6, lineHeight: 1.5, maxWidth: 340 }}>{profile.summary}</div>}
          </div>
          <PhotoCircle photo={photo} size={90} />
        </div>
        {[...edu, ...exp, ...proj].map((e) => {
          const year = e.date.match(/\d{4}/)?.[0] ?? '—'
          return (
            <div key={e.id} style={{ display: 'grid', gridTemplateColumns: '48px 1fr', gap: 12, marginBottom: 12, paddingBottom: 12, borderBottom: '1px solid #E6DDCD' }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#C4673B', lineHeight: 1 }}>{year}</div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700 }}>{e.title}</div>
                <div style={{ fontSize: 9, color: '#888', marginBottom: 3 }}>{e.org} · {e.date}</div>
                <ul style={{ margin: '2px 0 0 12px', padding: 0, fontSize: 8.5, color: '#555', lineHeight: 1.4 }}>
                  {e.bullets.slice(0, 2).map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
            </div>
          )
        })}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 16, paddingTop: 16, borderTop: '2px solid #2B241D' }}>
          <div>
            <h3 style={{ fontSize: 10, fontWeight: 700, margin: '0 0 5px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Contact</h3>
            {[profile.email, profile.phone, profile.linkedin].map((v) => <div key={v} style={{ fontSize: 9, color: '#666', marginBottom: 1.5 }}>{v}</div>)}
          </div>
          <div>
            <h3 style={{ fontSize: 10, fontWeight: 700, margin: '0 0 5px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Stack</h3>
            <div style={{ fontSize: 9, color: '#666' }}>{profile.skills.join(' · ')}</div>
            <div style={{ fontSize: 9, color: '#888', marginTop: 3 }}>{profile.languages.map((l) => `${l.name.slice(0, 2).toUpperCase()} ${l.level}`).join(' · ')}</div>
          </div>
        </div>
      </div>
    )
  }

  if (style === 'compact') {
    return (
      <div style={{ ...sheetStyle, padding: '24px 32px', fontSize: 9 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 10, paddingBottom: 10, borderBottom: '1px solid #E6DDCD' }}>
          <PhotoCircle photo={photo} size={58} />
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: 17, fontWeight: 700, margin: '0 0 1px', letterSpacing: '-0.02em' }}>{name}</h1>
            <div style={{ fontSize: 10, color: '#666', marginBottom: 4 }}>{profile.role}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 12px', fontSize: 8.5, color: '#888' }}>
              {[profile.email, profile.phone, profile.location, profile.linkedin].map((v) => <span key={v}>{v}</span>)}
            </div>
          </div>
        </div>
        {sections.summary && <p style={{ fontSize: 9, color: '#555', lineHeight: 1.4, margin: '0 0 10px' }}>{profile.summary}</p>}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div>
            {sections.experience && exp.length > 0 && <><h2 style={{ fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid #E6DDCD', paddingBottom: 2, marginBottom: 6 }}>Expérience</h2>{exp.map((e) => <Entry key={e.id} e={e} />)}</>}
            {sections.projects && proj.length > 0 && <><h2 style={{ fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid #E6DDCD', paddingBottom: 2, marginBottom: 6, marginTop: 8 }}>Projets</h2>{proj.map((e) => <Entry key={e.id} e={e} short />)}</>}
          </div>
          <div>
            {sections.education && edu.length > 0 && <><h2 style={{ fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid #E6DDCD', paddingBottom: 2, marginBottom: 6 }}>Formation</h2>{edu.map((e) => <Entry key={e.id} e={e} short />)}</>}
            {sections.skills && <><h2 style={{ fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid #E6DDCD', paddingBottom: 2, marginBottom: 6, marginTop: 8 }}>Compétences</h2><div style={{ fontSize: 8.5, lineHeight: 1.6 }}>{profile.skills.join(' · ')}</div></>}
            {sections.languages && <><h2 style={{ fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid #E6DDCD', paddingBottom: 2, marginBottom: 6, marginTop: 8 }}>Langues</h2>{profile.languages.map((l) => <div key={l.name} style={{ fontSize: 8.5 }}>{l.name} — {l.level}</div>)}</>}
          </div>
        </div>
      </div>
    )
  }

  if (style === 'timeline') {
    const all = [...exp, ...edu, ...proj].sort((a, b) => {
      const yA = parseInt(a.date.match(/\d{4}/)?.[0] ?? '0')
      const yB = parseInt(b.date.match(/\d{4}/)?.[0] ?? '0')
      return yB - yA
    })
    return (
      <div style={{ ...sheetStyle, padding: '28px 36px', fontSize: 10 }}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 16, paddingBottom: 16, borderBottom: '2px solid #2B241D' }}>
          <PhotoCircle photo={photo} size={62} />
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 2px', letterSpacing: '-0.02em' }}>{name}</h1>
            <div style={{ fontSize: 10, color: '#666', marginBottom: 4 }}>{profile.role}</div>
            <div style={{ fontSize: 8.5, color: '#888' }}>{profile.email} · {profile.phone} · {profile.location} · {profile.linkedin}</div>
          </div>
        </div>
        {sections.summary && <p style={{ fontSize: 9.5, color: '#555', lineHeight: 1.5, margin: '0 0 14px' }}>{profile.summary}</p>}
        <h2 style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>Parcours</h2>
        {all.map((e) => {
          const year = e.date.match(/\d{4}/)?.[0] ?? '—'
          return (
            <div key={e.id} style={{ display: 'grid', gridTemplateColumns: '48px 12px 1fr', gap: '0 10px', marginBottom: 10, alignItems: 'start' }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#C4673B', textAlign: 'right', lineHeight: 1.2 }}>{year}</div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 3 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#C4673B', flexShrink: 0 }} />
                <div style={{ flex: 1, width: 1, background: '#E6DDCD', marginTop: 3 }} />
              </div>
              <div>
                <div style={{ fontSize: 10.5, fontWeight: 700 }}>{e.title}</div>
                <div style={{ fontSize: 8.5, color: '#888', marginBottom: 3 }}>{e.org} · {e.date}</div>
                <ul style={{ margin: '2px 0 0 12px', padding: 0, fontSize: 8.5, color: '#555', lineHeight: 1.4 }}>
                  {e.bullets.slice(0, 2).map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  // Classique (défaut)
  return (
    <div style={{ ...sheetStyle, padding: '32px 40px', fontSize: 10 }}>
      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 12, paddingBottom: 12, borderBottom: '2px solid #2B241D' }}>
        <PhotoCircle photo={photo} size={64} />
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 2px', letterSpacing: '-0.02em' }}>{name}</h1>
          <div style={{ fontSize: 10.5, color: '#666', marginBottom: 4 }}>{profile.role}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 14px', fontSize: 8.5, color: '#888' }}>
            {[profile.email, profile.phone, profile.location, profile.linkedin].map((v) => <span key={v}>{v}</span>)}
          </div>
        </div>
      </div>
      {sections.summary && <p style={{ fontSize: 9.5, margin: '0 0 12px', color: '#333', lineHeight: 1.5 }}>{profile.summary}</p>}
      {sections.education && edu.length > 0 && <><h2 style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid #E6DDCD', paddingBottom: 3, marginBottom: 8 }}>Formation</h2>{edu.map((e) => <Entry key={e.id} e={e} classic />)}</>}
      {sections.experience && exp.length > 0 && <><h2 style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid #E6DDCD', paddingBottom: 3, marginBottom: 8, marginTop: 12 }}>Expériences professionnelles</h2>{exp.map((e) => <Entry key={e.id} e={e} classic />)}</>}
      {sections.projects && proj.length > 0 && <><h2 style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid #E6DDCD', paddingBottom: 3, marginBottom: 8, marginTop: 12 }}>Projets & engagements</h2>{proj.map((e) => <Entry key={e.id} e={e} classic short />)}</>}
      {(sections.skills || sections.languages) && <h2 style={{ fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid #E6DDCD', paddingBottom: 3, marginBottom: 8, marginTop: 12 }}>Compétences & langues</h2>}
      <div style={{ fontSize: 9.5, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
        {sections.skills && <div><strong>Outils :</strong> {profile.skills.join(', ')}</div>}
        {sections.languages && <div><strong>Langues :</strong> {profile.languages.map((l) => `${l.name} ${l.level}`).join(' · ')}</div>}
      </div>
    </div>
  )
}

// ---- CV Builder main ----
export function CVBuilderPage() {
  const [selected, setSelected] = useState(new Set(CV_SELECTED))
  const [photo, setPhoto] = useState<string | null>(null)
  const [showPhoto, setShowPhoto] = useState(false)
  const [tab, setTab] = useState<CvTab>('content')
  const [cvStyle, setCvStyle] = useState('classic')
  const [profile, setProfile] = useState<Profile>(PROFILE)
  const [sections, setSections] = useState<Sections>({
    summary: true, experience: true, education: true, projects: true,
    skills: true, languages: true, hobbies: false, references: false,
  })
  const { showToast } = useUIStore()
  const fileRef = useRef<HTMLInputElement>(null)

  const template = CV_TEMPLATES.find((t) => t.id === cvStyle) ?? CV_TEMPLATES[1]
  const photoAllowed = template.allowsPhoto

  const toggle = (id: string) => {
    const next = new Set(selected)
    next.has(id) ? next.delete(id) : next.add(id)
    setSelected(next)
  }

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (!f) return
    const reader = new FileReader()
    reader.onload = (ev) => { setPhoto(ev.target?.result as string); setShowPhoto(true) }
    reader.readAsDataURL(f)
  }

  const pf = (key: keyof Profile) => (v: string) => setProfile({ ...profile, [key]: v })

  const atsIssues = [
    { ok: template.ats, msg: template.ats ? 'Mise en page simple, sans colonnes' : "Mise en page en 2 colonnes — risque d'extraction" },
    { ok: cvStyle !== 'modern' && cvStyle !== 'creative', msg: (cvStyle === 'modern' || cvStyle === 'creative') ? 'Couleurs de fond — certains ATS ignorent le texte blanc sur couleur' : 'Texte sur fond blanc' },
    { ok: !showPhoto, msg: showPhoto ? 'Photo détectée — à éviter pour l\'international et certains ATS' : 'Pas de photo (recommandé pour ATS)' },
    { ok: true, msg: "Mots-clés 'Python, SQL, dbt' trouvés dans l'offre" },
    { ok: true, msg: 'Polices standards (Calibri)' },
    { ok: true, msg: 'Format PDF texte, pas image' },
  ]
  const atsScore = Math.round(atsIssues.filter((i) => i.ok).length / atsIssues.length * 100)

  const groups = [
    { label: 'Recommandé pour ce poste', items: EXPERIENCES.filter((e) => CV_RECOMMENDED.includes(e.id)) },
    { label: 'Formation', items: EXPERIENCES.filter((e) => e.kind === 'education') },
    { label: 'Expériences', items: EXPERIENCES.filter((e) => e.kind === 'experience') },
    { label: 'Projets', items: EXPERIENCES.filter((e) => e.kind === 'project') },
    { label: 'Bénévolat', items: EXPERIENCES.filter((e) => e.kind === 'volunteer') },
  ]

  const SECTION_LABELS: Record<keyof Sections, string> = {
    summary: 'Résumé / accroche', experience: 'Expériences pro', education: 'Formation',
    projects: 'Projets', skills: 'Compétences techniques', languages: 'Langues',
    hobbies: "Centres d'intérêt", references: 'Références',
  }

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>CV Builder</h1>
          <div className="sub">Assemble ton CV, sélectionne tes expériences, exporte en PDF.</div>
        </div>
        <div className="topbar-actions">
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold" style={{ background: atsScore >= 80 ? 'var(--success-soft)' : 'var(--warning-soft)', color: atsScore >= 80 ? '#3D5837' : '#8B6816' }}>
            <Icon name="check" size={12} /> ATS {atsScore}%
          </div>
          <button className="btn btn-sm" onClick={() => showToast('CV dupliqué — ouvrez un nouvel onglet pour l\'éditer')}>
            <Icon name="copy" size={13} /> Dupliquer
          </button>
          <button className="btn btn-primary" onClick={() => { showToast('Ouverture de l\'impression…'); setTimeout(() => window.print(), 300) }}>
            <Icon name="download" size={13} /> Exporter PDF
          </button>
        </div>
      </div>

      <div className="grid gap-5 items-start xl:grid-cols-[340px_1fr]">
        {/* Builder panel */}
        <div className="card" style={{ padding: 0, overflow: 'hidden', position: 'sticky', top: 20 }}>
          {/* Tabs */}
          <div className="tab-bar" style={{ padding: '0 4px', margin: 0, borderRadius: 0 }}>
            {([['content', 'Contenu'], ['profile', 'Profil'], ['sections', 'Sections'], ['atscheck', 'ATS']] as [CvTab, string][]).map(([id, label]) => (
              <button key={id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)} style={{ fontSize: 14 }}>{label}</button>
            ))}
          </div>

          {/* Contenu */}
          {tab === 'content' && (
            <div style={{ maxHeight: '70vh', overflowY: 'auto' }}>
              <div style={{ padding: '0 12px 12px' }}>
                {groups.map((g) => (
                  <div key={g.label} style={{ marginBottom: 12 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-3)', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                      {g.label}
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, background: 'var(--bg-sunken)', padding: '0 5px', borderRadius: 10 }}>{g.items.length}</span>
                    </div>
                    {g.items.map((e) => {
                      const isSel = selected.has(e.id)
                      const isHigh = e.score >= 85
                      return (
                        <div
                          key={e.id}
                          onClick={() => toggle(e.id)}
                          style={{
                            padding: '10px 12px',
                            borderRadius: 8,
                            border: '1px solid ' + (isSel ? 'var(--accent)' : 'var(--line)'),
                            background: isSel ? 'var(--accent-soft)' : 'var(--bg-raised)',
                            cursor: 'pointer',
                            marginBottom: 6,
                            transition: 'all 120ms',
                          }}
                        >
                          <div className="flex items-start gap-2">
                            <div style={{
                              width: 16, height: 16, borderRadius: 4, flexShrink: 0,
                              border: '1.5px solid ' + (isSel ? 'var(--accent)' : 'var(--ink-4)'),
                              background: isSel ? 'var(--accent)' : 'transparent',
                              display: 'grid', placeItems: 'center', color: '#fff', marginTop: 1,
                            }}>
                              {isSel && <Icon name="check" size={10} />}
                            </div>
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>{e.title}</div>
                              <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 1 }}>{e.org} · {e.date}</div>
                            </div>
                            <div style={{
                              fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-mono)',
                              color: isHigh ? '#fff' : 'var(--ink-2)',
                              background: isHigh ? 'var(--accent)' : 'var(--bg-sunken)',
                              padding: '1px 6px', borderRadius: 10, flexShrink: 0,
                            }}>
                              {e.score}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Profil */}
          {tab === 'profile' && (
            <div style={{ padding: 16, overflowY: 'auto', maxHeight: '70vh', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {/* Photo */}
              <div>
                <label style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-3)', fontWeight: 600, display: 'block', marginBottom: 8 }}>Photo</label>
                <div className="flex items-center gap-3">
                  <div style={{ width: 56, height: 56, borderRadius: '50%', background: photo ? `url(${photo}) center/cover` : 'var(--accent-soft)', color: 'var(--accent-ink)', display: 'grid', placeItems: 'center', fontSize: 16, fontWeight: 700, border: '1px solid var(--line)', flexShrink: 0 }}>
                    {!photo && 'LM'}
                  </div>
                  <div>
                    <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handlePhoto} />
                    <button className="btn btn-sm mb-1.5" onClick={() => fileRef.current?.click()}>
                      <Icon name="plus" size={12} /> {photo ? 'Changer' : 'Importer'}
                    </button>
                    {photo && (
                      <div className="flex items-center gap-2" style={{ fontSize: 14 }}>
                        <input type="checkbox" checked={showPhoto} onChange={(e) => setShowPhoto(e.target.checked)} id="showphoto" />
                        <label htmlFor="showphoto">Afficher sur le CV</label>
                      </div>
                    )}
                    {!photoAllowed && showPhoto && <div style={{ fontSize: 13, color: 'var(--warning)', marginTop: 4 }}>Ce modèle ne supporte pas la photo</div>}
                  </div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <FormRow label="Prénom" value={profile.first} onChange={pf('first')} />
                <FormRow label="Nom" value={profile.last} onChange={pf('last')} />
              </div>
              <FormRow label="Titre / Poste visé" value={profile.role} onChange={pf('role')} />
              <FormRow label="Accroche" value={profile.summary} onChange={pf('summary')} textarea />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <FormRow label="Email" value={profile.email} onChange={pf('email')} />
                <FormRow label="Téléphone" value={profile.phone} onChange={pf('phone')} />
              </div>
              <FormRow label="Ville" value={profile.location} onChange={pf('location')} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <FormRow label="LinkedIn" value={profile.linkedin} onChange={pf('linkedin')} />
                <FormRow label="GitHub / Portfolio" value={profile.github} onChange={pf('github')} />
              </div>
            </div>
          )}

          {/* Sections */}
          {tab === 'sections' && (
            <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ fontSize: 14, color: 'var(--ink-3)', marginBottom: 4, padding: '0 4px' }}>Active / désactive des sections.</div>
              {(Object.keys(SECTION_LABELS) as (keyof Sections)[]).map((key) => (
                <div
                  key={key}
                  onClick={() => setSections({ ...sections, [key]: !sections[key] })}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '10px 12px', borderRadius: 8, cursor: 'pointer',
                    background: sections[key] ? 'var(--bg-raised)' : 'transparent',
                    border: '1px solid ' + (sections[key] ? 'var(--line)' : 'transparent'),
                  }}
                >
                  <Icon name="drag" size={15} style={{ color: 'var(--ink-4)' }} />
                  <span style={{ flex: 1, fontSize: 15, fontWeight: 500, color: sections[key] ? 'var(--ink)' : 'var(--ink-3)' }}>{SECTION_LABELS[key]}</span>
                  <div style={{ width: 32, height: 18, borderRadius: 10, background: sections[key] ? 'var(--accent)' : 'var(--line-2)', position: 'relative', transition: 'background 120ms' }}>
                    <div style={{ position: 'absolute', top: 2, left: sections[key] ? 16 : 2, width: 14, height: 14, borderRadius: '50%', background: '#fff', transition: 'left 120ms', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ATS */}
          {tab === 'atscheck' && (
            <div style={{ padding: 14 }}>
              <div style={{ textAlign: 'center', padding: '10px 0 18px', borderBottom: '1px solid var(--line)', marginBottom: 14 }}>
                <div style={{ fontSize: 42, fontWeight: 700, color: atsScore >= 80 ? 'var(--success)' : 'var(--warning)', lineHeight: 1 }}>
                  {atsScore}<span style={{ fontSize: 22, color: 'var(--ink-3)' }}>%</span>
                </div>
                <div style={{ fontSize: 14, color: 'var(--ink-3)', marginTop: 4 }}>Compatibilité robot de tri</div>
              </div>
              <div className="flex flex-col gap-2">
                {atsIssues.map((issue, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '8px 10px', background: issue.ok ? 'transparent' : 'var(--warning-soft)', borderRadius: 6 }}>
                    <div style={{ width: 16, height: 16, borderRadius: '50%', background: issue.ok ? 'var(--success)' : 'var(--warning)', display: 'grid', placeItems: 'center', color: '#fff', flexShrink: 0, marginTop: 1 }}>
                      <Icon name={issue.ok ? 'check' : 'plus'} size={10} style={{ transform: issue.ok ? 'none' : 'rotate(45deg)' }} />
                    </div>
                    <span style={{ fontSize: 14, color: issue.ok ? 'var(--ink-2)' : '#8B6816' }}>{issue.msg}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 14, padding: 12, background: 'var(--accent-soft)', borderRadius: 8 }}>
                <div style={{ fontSize: 14, color: 'var(--accent-ink)', fontWeight: 600, marginBottom: 4 }}>
                  <Icon name="sparkles" size={13} /> Optimiser pour cette offre
                </div>
                <div style={{ fontSize: 14, color: 'var(--accent-ink)', opacity: 0.85 }}>
                  Ajoute les mots-clés "BigQuery" et "reporting" présents dans l'offre.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Preview */}
        <div>
          {/* Template chips */}
          <div className="flex gap-2 flex-wrap items-center justify-between mb-3 p-3 rounded-xl" style={{ background: 'var(--bg-raised)', border: '1px solid var(--line)' }}>
            <div className="flex gap-1.5 flex-wrap">
              {CV_TEMPLATES.map((tmpl) => (
                <button
                  key={tmpl.id}
                  onClick={() => setCvStyle(tmpl.id)}
                  title={tmpl.ats ? `${tmpl.desc} · compatible ATS` : tmpl.desc}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 4,
                    padding: '4px 10px', borderRadius: 20, fontSize: 14, fontWeight: 500,
                    border: '1px solid ' + (cvStyle === tmpl.id ? 'var(--accent)' : 'var(--line)'),
                    background: cvStyle === tmpl.id ? 'var(--accent-soft)' : 'var(--bg-sunken)',
                    color: cvStyle === tmpl.id ? 'var(--accent-ink)' : 'var(--ink-2)',
                    cursor: 'pointer', transition: 'all 120ms',
                  }}
                >
                  {tmpl.ats && <Icon name="check" size={11} style={{ color: 'var(--success)' }} />}
                  {tmpl.label}
                </button>
              ))}
            </div>
            <span style={{ fontSize: 13, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)' }}>A4 · 1/1</span>
          </div>

          {/* A4 preview — scrollable */}
          <div style={{ overflowX: 'auto', paddingBottom: 8 }}>
            <CVPreview
              style={cvStyle}
              selected={selected}
              profile={profile}
              photo={showPhoto && photoAllowed ? photo : null}
              sections={sections}
            />
          </div>

          <div className="flex justify-between mt-2" style={{ fontSize: 13, color: 'var(--ink-3)', padding: '0 4px' }}>
            <span><Icon name="check" size={12} style={{ color: 'var(--success)' }} /> Polices intégrées · exportable en PDF texte</span>
            <span>{selected.size} blocs · {Object.values(sections).filter(Boolean).length} sections</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function FormRow({ label, value, onChange, textarea }: { label: string; value: string; onChange: (v: string) => void; textarea?: boolean }) {
  return (
    <div className="form-row">
      <label>{label}</label>
      {textarea
        ? <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={3} style={{ resize: 'vertical' }} />
        : <input value={value} onChange={(e) => onChange(e.target.value)} />
      }
    </div>
  )
}
