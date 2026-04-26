// ===== CV Editor — ATS-ready, photo, more options ===== //

const CV_TEMPLATES = [
  { id: 'ats',      label: 'ATS',        desc: 'Une seule colonne, lisible par tous les robots',    ats: true,  allowsPhoto: false },
  { id: 'classic',  label: 'Classique',  desc: 'Format académique, sobre',                           ats: true,  allowsPhoto: true  },
  { id: 'modern',   label: 'Moderne',    desc: 'Barre latérale colorée',                             ats: false, allowsPhoto: true  },
  { id: 'creative', label: 'Créatif',    desc: 'Mise en page éditoriale',                            ats: false, allowsPhoto: true  },
  { id: 'compact',  label: 'Compact',    desc: 'Dense, idéal 2 pages → 1',                           ats: true,  allowsPhoto: true  },
  { id: 'timeline', label: 'Chronologie',desc: 'Années en gros à gauche',                            ats: false, allowsPhoto: true  },
];

const PROFILE = {
  first: 'Léa',
  last: 'Moreau',
  role: 'Analyste Data Junior',
  email: 'lea.moreau@essec.edu',
  phone: '+33 6 47 22 18 09',
  location: 'Paris, France',
  linkedin: 'linkedin.com/in/leam',
  github: 'github.com/leam',
  birth: '04 / 08 / 2003',
  license: 'Permis B',
  summary: "Étudiante M1 Data & Management à l'ESSEC, passionnée par la donnée financière. Cherche un stage de 6 mois pour mettre Python et SQL au service d'équipes produit.",
  skills: ['Python', 'SQL', 'Pandas', 'dbt', 'Power BI', 'Looker', 'Figma'],
  softSkills: ['Rigueur', 'Pédagogie', 'Esprit de synthèse'],
  languages: [
    { name: 'Français', level: 'Natif' },
    { name: 'Anglais',  level: 'C1' },
    { name: 'Espagnol', level: 'B1' },
  ],
  hobbies: ['Lecture', 'Course à pied', 'Cinéma documentaire'],
};

const CVEditor = ({ t, cvStyle, setCvStyle }) => {
  const [selected, setSelected] = React.useState(new Set(CV_SELECTED));
  const [photo, setPhoto] = React.useState(null); // data URL
  const [showPhoto, setShowPhoto] = React.useState(false);
  const [tab, setTab] = React.useState('content'); // content / profile / sections / atscheck
  const [sections, setSections] = React.useState({
    summary: true, experience: true, education: true, projects: true,
    skills: true, languages: true, hobbies: false, references: false,
  });
  const [profile, setProfile] = React.useState(PROFILE);
  const fileRef = React.useRef(null);

  const template = CV_TEMPLATES.find(t => t.id === cvStyle) || CV_TEMPLATES[1];
  const photoAllowed = template.allowsPhoto;

  const toggle = (id) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id); else next.add(id);
    setSelected(next);
  };

  const handlePhoto = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => { setPhoto(ev.target.result); setShowPhoto(true); };
    reader.readAsDataURL(f);
  };

  const atsIssues = [
    { ok: template.ats, msg: template.ats ? "Mise en page simple, sans colonnes" : "Mise en page en 2 colonnes — risque d'extraction" },
    { ok: cvStyle !== 'modern' && cvStyle !== 'creative', msg: (cvStyle === 'modern' || cvStyle === 'creative') ? "Couleurs de fond — certains ATS ignorent le texte blanc sur couleur" : "Texte sur fond blanc" },
    { ok: !showPhoto, msg: showPhoto ? "Photo détectée — à éviter pour l'international et certains ATS" : "Pas de photo (recommandé pour ATS)" },
    { ok: true, msg: "Mots-clés 'Python, SQL, dbt' trouvés dans l'offre" },
    { ok: true, msg: "Polices standards (Calibri)" },
    { ok: true, msg: "Format PDF texte, pas image" },
  ];
  const atsScore = Math.round(atsIssues.filter(i => i.ok).length / atsIssues.length * 100);

  const groups = [
    { label: t.recommended, items: EXPERIENCES.filter(e => CV_RECOMMENDED.includes(e.id)) },
    { label: t.education, items: EXPERIENCES.filter(e => e.kind === 'education') },
    { label: t.experience, items: EXPERIENCES.filter(e => e.kind === 'experience') },
    { label: t.projects, items: EXPERIENCES.filter(e => e.kind === 'project') },
    { label: 'Bénévolat', items: EXPERIENCES.filter(e => e.kind === 'volunteer') },
  ];

  return (
    <div>
      <div className="topbar">
        <div>
          <div style={{fontSize: 11, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)', letterSpacing: 0.08, textTransform: 'uppercase', marginBottom: 8}}>
            <span style={{color: 'var(--accent)', marginRight: 6}}>●</span> Brouillon · enregistré il y a 2 min
          </div>
          <h1>CV pour BNP Paribas</h1>
          <div className="sub">Stage Analyste Data — assemblage live, compatible ATS</div>
        </div>
        <div className="topbar-actions">
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '6px 10px', borderRadius: 8,
            background: atsScore >= 80 ? 'var(--success-soft)' : 'var(--warning-soft)',
            color: atsScore >= 80 ? '#3D5837' : '#8B6816',
            fontSize: 12, fontWeight: 600,
          }}>
            <Icon name="check" className="i-sm" /> ATS {atsScore}%
          </div>
          <button className="btn btn-sm"><Icon name="copy" className="i-sm" /> Dupliquer</button>
          <button className="btn btn-primary"><Icon name="download" className="i-sm" /> Exporter PDF</button>
        </div>
      </div>

      <div className="cv-layout">
        {/* Builder panel with tabs */}
        <div className="cv-builder">
          <div className="cv-builder-tabs">
            {[
              { id: 'content', label: 'Contenu' },
              { id: 'profile', label: 'Profil' },
              { id: 'sections', label: 'Sections' },
              { id: 'atscheck', label: 'ATS' },
            ].map(tb => (
              <button key={tb.id} className={tab === tb.id ? 'active' : ''} onClick={() => setTab(tb.id)}>
                {tb.label}
              </button>
            ))}
          </div>

          {tab === 'content' && <>
            <div className="cv-job-context">
              <Icon name="target" />
              <div className="t"><strong>D'après l'offre :</strong> BNP cherche un profil Python, SQL et finance. Les blocs marqués sont les plus pertinents.</div>
            </div>
            <div className="cv-sections">
              {groups.map(g => (
                <div key={g.label}>
                  <div className="cv-group-header">{g.label}<span className="count">{g.items.length}</span></div>
                  {g.items.map(e => {
                    const isSelected = selected.has(e.id);
                    const isHigh = e.score >= 85;
                    return (
                      <div key={e.id} className={`cv-block ${isSelected ? 'selected' : ''}`} onClick={() => toggle(e.id)}>
                        <div className="cv-block-header">
                          <div className="cv-block-check">{isSelected && <Icon name="check" className="i-sm" />}</div>
                          <div style={{flex: 1, minWidth: 0}}>
                            <div className="cv-block-title">{e.title}</div>
                            <div className="cv-block-sub">{e.org} · {e.date}</div>
                          </div>
                          <div className={`cv-block-score ${isHigh ? 'high' : ''}`}>{e.score}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </>}

          {tab === 'profile' && (
            <div style={{padding: 16, display: 'flex', flexDirection: 'column', gap: 14}}>
              <div>
                <label style={{fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.08, color: 'var(--ink-3)', fontWeight: 600, display: 'block', marginBottom: 8}}>Photo</label>
                <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                  <div style={{
                    width: 64, height: 64, borderRadius: '50%',
                    background: photo ? `url(${photo}) center/cover` : 'var(--accent-soft)',
                    color: 'var(--accent-ink)',
                    display: 'grid', placeItems: 'center',
                    fontSize: 20, fontWeight: 700,
                    border: '1px solid var(--line)',
                  }}>
                    {!photo && 'LM'}
                  </div>
                  <div style={{flex: 1}}>
                    <input ref={fileRef} type="file" accept="image/*" style={{display: 'none'}} onChange={handlePhoto} />
                    <button className="btn btn-sm" onClick={() => fileRef.current?.click()} style={{marginBottom: 6}}>
                      <Icon name="plus" className="i-sm" /> {photo ? 'Changer' : 'Importer'}
                    </button>
                    {photo && (
                      <div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 12}}>
                        <input type="checkbox" checked={showPhoto} onChange={e => setShowPhoto(e.target.checked)} id="showphoto" />
                        <label htmlFor="showphoto">Afficher sur le CV</label>
                      </div>
                    )}
                    {!photoAllowed && showPhoto && (
                      <div style={{fontSize: 11, color: 'var(--warning)', marginTop: 4}}>
                        Ce modèle ne supporte pas la photo
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="cv-form-grid">
                <FormInput label="Prénom" value={profile.first} onChange={v => setProfile({...profile, first: v})} />
                <FormInput label="Nom" value={profile.last} onChange={v => setProfile({...profile, last: v})} />
              </div>
              <FormInput label="Titre / Poste visé" value={profile.role} onChange={v => setProfile({...profile, role: v})} />
              <FormInput label="Accroche (résumé)" value={profile.summary} onChange={v => setProfile({...profile, summary: v})} textarea />
              <div className="cv-form-grid">
                <FormInput label="Email" value={profile.email} onChange={v => setProfile({...profile, email: v})} />
                <FormInput label="Téléphone" value={profile.phone} onChange={v => setProfile({...profile, phone: v})} />
              </div>
              <FormInput label="Ville" value={profile.location} onChange={v => setProfile({...profile, location: v})} />
              <div className="cv-form-grid">
                <FormInput label="LinkedIn" value={profile.linkedin} onChange={v => setProfile({...profile, linkedin: v})} />
                <FormInput label="GitHub / portfolio" value={profile.github} onChange={v => setProfile({...profile, github: v})} />
              </div>
            </div>
          )}

          {tab === 'sections' && (
            <div style={{padding: 14, display: 'flex', flexDirection: 'column', gap: 6}}>
              <div style={{fontSize: 12.5, color: 'var(--ink-3)', marginBottom: 8, padding: '0 4px'}}>
                Active / désactive des sections, glisse pour réordonner.
              </div>
              {Object.entries({
                summary: "Résumé / accroche",
                experience: "Expériences pro",
                education: "Formation",
                projects: "Projets",
                skills: "Compétences techniques",
                languages: "Langues",
                hobbies: "Centres d'intérêt",
                references: "Références",
              }).map(([key, label]) => (
                <div key={key} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '10px 12px', borderRadius: 8,
                  background: sections[key] ? 'var(--bg-raised)' : 'transparent',
                  border: '1px solid ' + (sections[key] ? 'var(--line)' : 'transparent'),
                  cursor: 'pointer',
                }} onClick={() => setSections({...sections, [key]: !sections[key]})}>
                  <Icon name="drag" style={{color: 'var(--ink-4)'}} />
                  <span style={{flex: 1, fontSize: 13, fontWeight: 500, color: sections[key] ? 'var(--ink)' : 'var(--ink-3)'}}>{label}</span>
                  <div style={{
                    width: 32, height: 18, borderRadius: 10,
                    background: sections[key] ? 'var(--accent)' : 'var(--line-2)',
                    position: 'relative', transition: 'background 120ms',
                  }}>
                    <div style={{
                      position: 'absolute', top: 2, left: sections[key] ? 16 : 2,
                      width: 14, height: 14, borderRadius: '50%', background: '#fff',
                      transition: 'left 120ms', boxShadow: 'var(--shadow-sm)',
                    }} />
                  </div>
                </div>
              ))}
              <button className="btn btn-sm" style={{marginTop: 8, justifyContent: 'center'}}>
                <Icon name="plus" className="i-sm" /> Section personnalisée
              </button>
            </div>
          )}

          {tab === 'atscheck' && (
            <div style={{padding: 14}}>
              <div style={{textAlign: 'center', padding: '10px 0 18px', borderBottom: '1px solid var(--line)', marginBottom: 14}}>
                <div style={{fontSize: 42, fontWeight: 700, color: atsScore >= 80 ? 'var(--success)' : 'var(--warning)', lineHeight: 1}}>
                  {atsScore}<span style={{fontSize: 20, color: 'var(--ink-3)'}}>%</span>
                </div>
                <div style={{fontSize: 12, color: 'var(--ink-3)', marginTop: 4}}>Compatibilité robot de tri</div>
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
                {atsIssues.map((issue, i) => (
                  <div key={i} style={{display: 'flex', gap: 10, alignItems: 'flex-start', padding: '8px 10px', background: issue.ok ? 'transparent' : 'var(--warning-soft)', borderRadius: 6}}>
                    <div style={{
                      width: 16, height: 16, borderRadius: '50%',
                      background: issue.ok ? 'var(--success)' : 'var(--warning)',
                      display: 'grid', placeItems: 'center', color: '#fff', flexShrink: 0, marginTop: 1,
                    }}>
                      <Icon name={issue.ok ? "check" : "plus"} style={{width: 10, height: 10, strokeWidth: 3, transform: issue.ok ? 'none' : 'rotate(45deg)'}} />
                    </div>
                    <span style={{fontSize: 12.5, color: issue.ok ? 'var(--ink-2)' : '#8B6816'}}>{issue.msg}</span>
                  </div>
                ))}
              </div>
              <div style={{marginTop: 14, padding: 12, background: 'var(--accent-soft)', borderRadius: 8}}>
                <div style={{fontSize: 12, color: 'var(--accent-ink)', fontWeight: 600, marginBottom: 4}}>
                  <Icon name="sparkles" className="i-sm" /> Optimiser pour cette offre
                </div>
                <div style={{fontSize: 12, color: 'var(--accent-ink)', opacity: 0.85}}>
                  Ajoute les mots-clés "BigQuery" et "reporting" présents dans l'offre.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Preview */}
        <div className="cv-preview-wrap">
          <div className="cv-preview-toolbar">
            <div style={{display: 'flex', gap: 4, flexWrap: 'wrap'}}>
              {CV_TEMPLATES.map(tmpl => (
                <button key={tmpl.id}
                  onClick={() => setCvStyle(tmpl.id)}
                  className={`tmpl-chip ${cvStyle === tmpl.id ? 'active' : ''}`}
                  title={tmpl.ats ? `${tmpl.desc} · compatible ATS` : tmpl.desc}>
                  {tmpl.ats && <Icon name="check" className="i-sm" style={{color: 'var(--success)'}} />}
                  <span>{tmpl.label}</span>
                </button>
              ))}
            </div>
            <div className="flex gap-2 items-center">
              <span style={{fontSize: 11.5, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)'}}>A4 · 1/1</span>
            </div>
          </div>
          <CVPreview style={cvStyle} selected={selected} profile={profile}
                     photo={showPhoto && photoAllowed ? photo : null}
                     sections={sections} />
          <div style={{display: 'flex', gap: 8, fontSize: 11.5, color: 'var(--ink-3)', padding: '8px 4px', justifyContent: 'space-between'}}>
            <span><Icon name="check" className="i-sm" style={{color: 'var(--success)'}} /> Polices intégrées · exportable en PDF texte</span>
            <span>{selected.size} blocs · {Object.values(sections).filter(Boolean).length} sections</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const FormInput = ({ label, value, onChange, textarea }) => (
  <div className="form-row" style={{marginBottom: 0}}>
    <label>{label}</label>
    {textarea ? (
      <textarea value={value} onChange={e => onChange(e.target.value)} rows={3} style={{resize: 'vertical'}} />
    ) : (
      <input value={value} onChange={e => onChange(e.target.value)} />
    )}
  </div>
);

// The A4 preview — supports more templates, photo, sections toggle
const CVPreview = ({ style, selected, profile, photo, sections }) => {
  const picked = EXPERIENCES.filter(e => selected.has(e.id));
  const edu = picked.filter(e => e.kind === 'education');
  const exp = picked.filter(e => e.kind === 'experience');
  const proj = picked.filter(e => e.kind === 'project' || e.kind === 'volunteer');
  const name = `${profile.first} ${profile.last}`;

  const PhotoCircle = ({ size = 72 }) => photo && (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: `url(${photo}) center/cover`, flexShrink: 0,
      border: '1px solid #ccc',
    }} />
  );

  if (style === 'ats') {
    return (
      <div className="cv-preview-sheet">
        <div className="cv-ats">
          <div className="cv-ats-header">
            <h1>{name}</h1>
            <div className="subtitle">{profile.role}</div>
            <div className="contact">
              {profile.email} | {profile.phone} | {profile.location} | {profile.linkedin}
            </div>
          </div>
          {sections.summary && <>
            <h2>RÉSUMÉ</h2>
            <p className="summary">{profile.summary}</p>
          </>}
          {sections.experience && exp.length > 0 && <>
            <h2>EXPÉRIENCE PROFESSIONNELLE</h2>
            {exp.map(e => <div className="ats-entry" key={e.id}>
              <div className="ats-line"><strong>{e.title}</strong> — {e.org}</div>
              <div className="ats-date">{e.date}</div>
              <ul>{e.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
            </div>)}
          </>}
          {sections.education && edu.length > 0 && <>
            <h2>FORMATION</h2>
            {edu.map(e => <div className="ats-entry" key={e.id}>
              <div className="ats-line"><strong>{e.title}</strong> — {e.org}</div>
              <div className="ats-date">{e.date}</div>
              <ul>{e.bullets.slice(0, 2).map((b, i) => <li key={i}>{b}</li>)}</ul>
            </div>)}
          </>}
          {sections.projects && proj.length > 0 && <>
            <h2>PROJETS</h2>
            {proj.map(e => <div className="ats-entry" key={e.id}>
              <div className="ats-line"><strong>{e.title}</strong> — {e.org}</div>
              <div className="ats-date">{e.date}</div>
              <ul>{e.bullets.slice(0, 2).map((b, i) => <li key={i}>{b}</li>)}</ul>
            </div>)}
          </>}
          {sections.skills && <>
            <h2>COMPÉTENCES</h2>
            <p className="ats-line">{profile.skills.join(', ')}</p>
          </>}
          {sections.languages && <>
            <h2>LANGUES</h2>
            <p className="ats-line">{profile.languages.map(l => `${l.name} (${l.level})`).join(', ')}</p>
          </>}
          {sections.hobbies && <>
            <h2>CENTRES D'INTÉRÊT</h2>
            <p className="ats-line">{profile.hobbies.join(', ')}</p>
          </>}
        </div>
      </div>
    );
  }

  if (style === 'modern') {
    return (
      <div className="cv-preview-sheet modern">
        <div className="cv-modern">
          <div className="side">
            {photo && <div style={{display: 'flex', justifyContent: 'center', marginBottom: 12}}><PhotoCircle size={80} /></div>}
            <h1>{profile.first}<br/>{profile.last}</h1>
            <div className="role">{profile.role}</div>
            <h3>Contact</h3>
            <div className="contact-line">{profile.email}</div>
            <div className="contact-line">{profile.phone}</div>
            <div className="contact-line">{profile.location}</div>
            <div className="contact-line">{profile.linkedin}</div>
            {sections.skills && <>
              <h3>Compétences</h3>
              <div>{profile.skills.map(s => <span key={s} className="skill-pill">{s}</span>)}</div>
            </>}
            {sections.languages && <>
              <h3>Langues</h3>
              {profile.languages.map(l => <div key={l.name} className="contact-line">{l.name} — {l.level}</div>)}
            </>}
            {sections.hobbies && <>
              <h3>Centres d'intérêt</h3>
              {profile.hobbies.map(h => <div key={h} className="contact-line">· {h}</div>)}
            </>}
          </div>
          <div className="body">
            {sections.summary && <>
              <h2>Profil</h2>
              <p style={{fontSize: 9.5, marginBottom: 10, color: '#444', lineHeight: 1.4}}>{profile.summary}</p>
            </>}
            {sections.education && edu.length > 0 && <><h2>Formation</h2>
            {edu.map(e => <Entry key={e.id} e={e} />)}</>}
            {sections.experience && exp.length > 0 && <><h2>Expériences</h2>
            {exp.map(e => <Entry key={e.id} e={e} />)}</>}
            {sections.projects && proj.length > 0 && <><h2>Projets</h2>
            {proj.map(e => <Entry key={e.id} e={e} short />)}</>}
          </div>
        </div>
      </div>
    );
  }

  if (style === 'creative') {
    return (
      <div className="cv-preview-sheet">
        <div className="cv-creative">
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14}}>
            <div style={{flex: 1}}>
              <h1>{profile.first} {profile.last}.</h1>
              {sections.summary && <div className="tagline">{profile.summary}</div>}
            </div>
            {photo && <PhotoCircle size={90} />}
          </div>
          {[...edu, ...exp, ...proj].map(e => {
            const year = e.date.match(/\d{4}/)?.[0] || '—';
            return (
              <div className="cv-creative-row" key={e.id}>
                <div className="year">{year}</div>
                <div>
                  <div className="title">{e.title}</div>
                  <div className="org">{e.org} · {e.date}</div>
                  <ul>{e.bullets.slice(0, 2).map((b, i) => <li key={i}>{b}</li>)}</ul>
                </div>
              </div>
            );
          })}
          <div className="footer-grid">
            <div>
              <h3>Contact</h3>
              <div className="contact-line">{profile.email}</div>
              <div className="contact-line">{profile.phone}</div>
              <div className="contact-line">{profile.linkedin}</div>
            </div>
            <div>
              <h3>Stack</h3>
              <div className="contact-line">{profile.skills.slice(0, 4).join(' · ')}</div>
              <div className="contact-line">{profile.skills.slice(4).join(' · ')}</div>
              <div className="contact-line">{profile.languages.map(l => `${l.name.slice(0,2).toUpperCase()} ${l.level}`).join(' · ')}</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (style === 'compact') {
    return (
      <div className="cv-preview-sheet">
        <div className="cv-compact">
          <div className="cv-compact-header">
            {photo && <PhotoCircle size={58} />}
            <div style={{flex: 1}}>
              <h1>{name}</h1>
              <div className="role-line">{profile.role}</div>
              <div className="contact">
                <span>✉ {profile.email}</span>
                <span>☎ {profile.phone}</span>
                <span>{profile.location}</span>
                <span>{profile.linkedin}</span>
              </div>
            </div>
          </div>
          {sections.summary && <p className="summary">{profile.summary}</p>}
          <div className="cv-compact-grid">
            <div>
              {sections.experience && exp.length > 0 && <><h2>Expérience</h2>
              {exp.map(e => <Entry key={e.id} e={e} />)}</>}
              {sections.projects && proj.length > 0 && <><h2>Projets</h2>
              {proj.map(e => <Entry key={e.id} e={e} short />)}</>}
            </div>
            <div>
              {sections.education && edu.length > 0 && <><h2>Formation</h2>
              {edu.map(e => <Entry key={e.id} e={e} short />)}</>}
              {sections.skills && <><h2>Compétences</h2>
              <div style={{fontSize: 9, lineHeight: 1.5}}>{profile.skills.join(' · ')}</div></>}
              {sections.languages && <><h2>Langues</h2>
              {profile.languages.map(l => <div key={l.name} style={{fontSize: 9}}>{l.name} — {l.level}</div>)}</>}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (style === 'timeline') {
    const allEntries = [...exp, ...edu, ...proj].sort((a, b) => {
      const yA = parseInt(a.date.match(/\d{4}/)?.[0] || '0');
      const yB = parseInt(b.date.match(/\d{4}/)?.[0] || '0');
      return yB - yA;
    });
    return (
      <div className="cv-preview-sheet">
        <div className="cv-timeline">
          <div className="cv-timeline-header">
            {photo && <PhotoCircle size={62} />}
            <div>
              <h1>{name}</h1>
              <div className="role-line">{profile.role}</div>
              <div className="contact">{profile.email} · {profile.phone} · {profile.location} · {profile.linkedin}</div>
            </div>
          </div>
          {sections.summary && <p className="summary">{profile.summary}</p>}
          <h2>Parcours</h2>
          <div className="cv-timeline-list">
            {allEntries.map(e => {
              const year = e.date.match(/\d{4}/)?.[0] || '—';
              return (
                <div className="cv-timeline-row" key={e.id}>
                  <div className="year">{year}</div>
                  <div className="dot" />
                  <div className="body">
                    <div className="t-title">{e.title}</div>
                    <div className="t-org">{e.org} · {e.date}</div>
                    <ul>{e.bullets.slice(0, 2).map((b, i) => <li key={i}>{b}</li>)}</ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Classic
  return (
    <div className="cv-preview-sheet">
      <div className="cv-classic">
        <div className="cv-classic-head" style={{display: 'flex', gap: 14, alignItems: 'flex-start'}}>
          {photo && <PhotoCircle size={64} />}
          <div style={{flex: 1}}>
            <h1>{name}</h1>
            <div className="role-line">{profile.role}</div>
            <div className="contact">
              <span>{profile.email}</span>
              <span>{profile.phone}</span>
              <span>{profile.location}</span>
              <span>{profile.linkedin}</span>
            </div>
          </div>
        </div>
        {sections.summary && <p style={{fontSize: 9.5, margin: '10px 0 0', color: '#333', lineHeight: 1.5}}>{profile.summary}</p>}
        {sections.education && edu.length > 0 && <><h2>Formation</h2>
        {edu.map(e => <Entry key={e.id} e={e} classic />)}</>}
        {sections.experience && exp.length > 0 && <><h2>Expériences professionnelles</h2>
        {exp.map(e => <Entry key={e.id} e={e} classic />)}</>}
        {sections.projects && proj.length > 0 && <><h2>Projets &amp; engagements</h2>
        {proj.map(e => <Entry key={e.id} e={e} classic short />)}</>}
        {(sections.skills || sections.languages) && <h2>Compétences &amp; langues</h2>}
        <div style={{fontSize: 9.5, display: 'flex', gap: 14, flexWrap: 'wrap'}}>
          {sections.skills && <div><strong>Outils :</strong> {profile.skills.join(', ')}</div>}
          {sections.languages && <div><strong>Langues :</strong> {profile.languages.map(l => `${l.name} ${l.level}`).join(' · ')}</div>}
        </div>
      </div>
    </div>
  );
};

const Entry = ({ e, short, classic }) => (
  <div className="entry">
    <div className="entry-head">
      <div>
        {classic ? (
          <><span className="entry-title">{e.title}</span> — <span className="entry-org">{e.org}</span></>
        ) : (
          <>
            <div className="entry-title">{e.title}</div>
            <div className="entry-org">{e.org}</div>
          </>
        )}
      </div>
      <div className="entry-date">{e.date}</div>
    </div>
    <ul>{e.bullets.slice(0, short ? 2 : 99).map((b, i) => <li key={i}>{b}</li>)}</ul>
  </div>
);

window.CVEditor = CVEditor;
