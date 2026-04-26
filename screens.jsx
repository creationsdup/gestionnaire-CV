// ===== Library + Detail + Onboarding ===== //

const Library = ({ t }) => {
  const [filter, setFilter] = React.useState('all');
  const filters = [
    { id: 'all', label: t.allExp, count: EXPERIENCES.length },
    { id: 'education', label: t.education, count: EXPERIENCES.filter(e => e.kind === 'education').length },
    { id: 'experience', label: t.experience, count: EXPERIENCES.filter(e => e.kind === 'experience').length },
    { id: 'project', label: t.projects, count: EXPERIENCES.filter(e => e.kind === 'project').length },
    { id: 'volunteer', label: 'Bénévolat', count: EXPERIENCES.filter(e => e.kind === 'volunteer').length },
  ];

  const tags = ['Python', 'SQL', 'Data', 'Produit', 'Finance', 'Marketing', 'Rédaction', 'Leadership'];
  const filtered = filter === 'all' ? EXPERIENCES : EXPERIENCES.filter(e => e.kind === filter);

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>{t.libraryTitle}</h1>
          <div className="sub">{t.librarySub}</div>
        </div>
        <div className="topbar-actions">
          <div className="search">
            <Icon name="search" />
            <input placeholder="Rechercher une expérience…" />
          </div>
          <button className="btn btn-primary"><Icon name="plus" /> {t.newBlock}</button>
        </div>
      </div>

      <div className="library-grid">
        <aside className="lib-filters">
          <div className="lib-filter-group">
            <h4>Type</h4>
            <div className="lib-filter-list">
              {filters.map(f => (
                <button key={f.id} className={filter === f.id ? 'active' : ''} onClick={() => setFilter(f.id)}>
                  <span>{f.label}</span>
                  <span className="count">{f.count}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="lib-filter-group">
            <h4>Tags fréquents</h4>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: 4}}>
              {tags.map(tag => (
                <span key={tag} className="chip tag" style={{cursor: 'pointer'}}>{tag}</span>
              ))}
            </div>
          </div>
          <div className="lib-filter-group">
            <h4>Période</h4>
            <div className="lib-filter-list">
              <button>2024 — présent <span className="count">5</span></button>
              <button>2022 — 2024 <span className="count">3</span></button>
              <button>Avant 2022 <span className="count">1</span></button>
            </div>
          </div>
          <div className="card" style={{padding: 14, background: 'var(--accent-soft)', border: 'none'}}>
            <div style={{display: 'flex', gap: 8, alignItems: 'flex-start'}}>
              <Icon name="sparkles" style={{color: 'var(--accent-ink)', marginTop: 2}} />
              <div>
                <div style={{fontSize: 13, fontWeight: 600, color: 'var(--accent-ink)'}}>Importer ton LinkedIn</div>
                <div style={{fontSize: 12, color: 'var(--accent-ink)', opacity: 0.8, marginTop: 2, marginBottom: 10}}>
                  On récupère tes expériences et tu les enrichis ensuite.
                </div>
                <button className="btn btn-sm" style={{background: 'var(--bg-raised)'}}>
                  <Icon name="link" className="i-sm" /> Connecter
                </button>
              </div>
            </div>
          </div>
        </aside>

        <div className="exp-list">
          {filtered.map(e => (
            <div className="exp-card" key={e.id}>
              <div className="exp-head">
                <div className="exp-logo">{e.logo}</div>
                <div style={{flex: 1}}>
                  <div className="exp-title">{e.title}</div>
                  <div className="exp-org">{e.org}</div>
                  <div className="exp-date">{e.date}</div>
                </div>
                <div className="exp-actions">
                  <button className="btn btn-sm btn-ghost btn-icon"><Icon name="edit" className="i-sm" /></button>
                  <button className="btn btn-sm btn-ghost btn-icon"><Icon name="copy" className="i-sm" /></button>
                  <button className="btn btn-sm btn-ghost btn-icon"><Icon name="more" className="i-sm" /></button>
                </div>
              </div>
              <ul className="exp-bullets">
                {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
              <div className="exp-tags">
                {e.tags.map(tag => <span key={tag} className="chip tag">{tag}</span>)}
              </div>
              <div className="exp-stats">
                <span><Icon name="file" className="i-sm" /> Utilisé dans {e.usedIn} CV</span>
                <span>·</span>
                <span>Dernière modif. il y a 3 jours</span>
                <span style={{marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--accent)'}}>★ {e.score}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Detail = ({ t, setScreen }) => {
  const [tab, setTab] = React.useState('overview');
  const app = APPLICATIONS.find(a => a.id === 'a6'); // Back Market

  return (
    <div>
      <div style={{marginBottom: 16}}>
        <button className="btn btn-ghost btn-sm" onClick={() => setScreen('dashboard')}>
          <Icon name="chevronLeft" className="i-sm" /> Retour
        </button>
      </div>
      <div className="detail-header">
        <div className="detail-logo" style={{background: app.color + '20', color: app.color}}>{app.logo}</div>
        <div style={{flex: 1}}>
          <h1 className="detail-title">{app.role}</h1>
          <div className="detail-sub">
            <span style={{fontWeight: 500, color: 'var(--ink)'}}>{app.company}</span>
            <span className="detail-dot" />
            <span><Icon name="pin" className="i-sm" style={{verticalAlign: -2}} /> {app.location}</span>
            <span className="detail-dot" />
            <span>{app.mode}</span>
            <span className="detail-dot" />
            <span>{app.duration}</span>
          </div>
        </div>
        <div className="flex gap-2 items-center">
          <span className="chip interview"><span className="chip-dot" /> Entretien</span>
          <button className="btn btn-sm"><Icon name="more" className="i-sm" /></button>
        </div>
      </div>

      <div className="tab-bar">
        {[
          { id: 'overview', label: t.detailOverview },
          { id: 'notes', label: t.detailNotes + ' · 2' },
          { id: 'emails', label: t.detailEmails + ' · 4' },
          { id: 'tasks', label: t.detailTasks + ' · 3' },
          { id: 'cv', label: t.detailCv }
        ].map(tb => (
          <button key={tb.id} className={tab === tb.id ? 'active' : ''} onClick={() => setTab(tb.id)}>
            {tb.label}
          </button>
        ))}
      </div>

      <div className="detail-layout">
        <div>
          {tab === 'overview' && (
            <div>
              <div className="card" style={{marginBottom: 20, background: 'var(--accent-soft)', border: 'none'}}>
                <div style={{display: 'flex', gap: 12, alignItems: 'flex-start'}}>
                  <Icon name="sparkles" style={{color: 'var(--accent-ink)', marginTop: 2}} />
                  <div>
                    <div style={{fontSize: 13, fontWeight: 600, color: 'var(--accent-ink)', marginBottom: 4}}>Prêt pour l'entretien ?</div>
                    <div style={{fontSize: 13, color: 'var(--accent-ink)', opacity: 0.85, lineHeight: 1.5}}>
                      3 questions probables d'après l'offre et 2 sujets où tu peux faire la différence — ton projet Atlas et ton stage Arkéa.
                    </div>
                    <button className="btn btn-sm" style={{marginTop: 10, background: 'var(--bg-raised)'}}>Générer la préparation</button>
                  </div>
                </div>
              </div>

              <div className="section-title" style={{margin: '0 0 14px'}}>
                <h2 style={{fontSize: 20}}>Timeline</h2>
              </div>
              <div className="timeline">
                {TIMELINE.map((e, i) => (
                  <div className={`timeline-item ${e.state}`} key={i}>
                    <div className="timeline-date">{e.date}</div>
                    <div className="timeline-title">{e.title}</div>
                    <div className="timeline-body">{e.body}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'notes' && (
            <div>
              <div className="card" style={{padding: 10, marginBottom: 16, display: 'flex', gap: 10, alignItems: 'center'}}>
                <div className="sidebar-footer" style={{border: 'none', background: 'transparent', padding: 0}}>
                  <div className="avatar">LM</div>
                </div>
                <input placeholder="Ajouter une note…" style={{
                  flex: 1, border: 'none', background: 'transparent',
                  outline: 'none', fontSize: 13, color: 'var(--ink)'
                }} />
                <button className="btn btn-sm btn-primary">Ajouter</button>
              </div>
              {NOTES.map((n, i) => (
                <div className="note" key={i}>
                  <div className="note-head">
                    <div style={{
                      width: 22, height: 22, borderRadius: '50%',
                      background: 'var(--accent)', color: '#fff',
                      display: 'grid', placeItems: 'center',
                      fontSize: 10, fontWeight: 600
                    }}>{n.initials}</div>
                    <div style={{fontSize: 12.5, fontWeight: 500}}>{n.who}</div>
                    <div className="note-date">{n.date}</div>
                  </div>
                  <div className="note-body">{n.body}</div>
                </div>
              ))}
            </div>
          )}

          {tab === 'emails' && (
            <div>
              {[
                { from: 'Amélie Desprès', subj: 'Confirmation entretien — mercredi 24', date: '21 avr.', preview: 'Hello Léa, je te confirme notre échange mercredi à 14h. Je t\'envoie le lien Zoom 15 min avant…', unread: true },
                { from: 'BackMarket Recruiting', subj: 'Ta candidature est bien reçue', date: '15 avr.', preview: 'Bonjour Léa, nous avons bien reçu ta candidature pour le poste de Data Analyst…' },
                { from: 'Moi', subj: 'Re: Un café ?', date: '12 avr.', preview: 'Merci Emma pour l\'intro, je viens de postuler — je te tiens au courant !' },
                { from: 'Emma Rivière', subj: 'Un café ?', date: '11 avr.', preview: 'Hey ! Tu cherches toujours un stage ? On recrute une data chez BackMarket, je te mets en contact…' },
              ].map((m, i) => (
                <div className="note" key={i} style={{cursor: 'pointer'}}>
                  <div className="note-head">
                    <div style={{fontSize: 13, fontWeight: m.unread ? 600 : 500}}>{m.from}</div>
                    {m.unread && <span style={{width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)'}} />}
                    <div className="note-date">{m.date}</div>
                  </div>
                  <div style={{fontSize: 13, fontWeight: 500, marginBottom: 2}}>{m.subj}</div>
                  <div style={{fontSize: 12.5, color: 'var(--ink-3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}}>{m.preview}</div>
                </div>
              ))}
            </div>
          )}

          {tab === 'tasks' && (
            <div>
              {[
                { label: 'Réviser les bases dbt + BigQuery', due: 'Mar. 23', done: false },
                { label: 'Préparer 2 questions sur la culture produit', due: 'Mar. 23', done: false },
                { label: 'Tester le micro Zoom 30 min avant', due: 'Mer. 24', done: false },
                { label: "Relire l'offre d'emploi en entier", due: '22 avr.', done: true },
                { label: 'Remercier Emma pour la mise en relation', due: '14 avr.', done: true },
              ].map((task, i) => (
                <div className="note" key={i} style={{display: 'flex', alignItems: 'center', gap: 12}}>
                  <div style={{
                    width: 18, height: 18, borderRadius: 5,
                    border: '1.5px solid ' + (task.done ? 'var(--success)' : 'var(--ink-4)'),
                    background: task.done ? 'var(--success)' : 'transparent',
                    display: 'grid', placeItems: 'center', color: '#fff', flexShrink: 0
                  }}>{task.done && <Icon name="check" className="i-sm" />}</div>
                  <div style={{flex: 1, textDecoration: task.done ? 'line-through' : 'none', color: task.done ? 'var(--ink-3)' : 'var(--ink)', fontSize: 13.5}}>
                    {task.label}
                  </div>
                  <div style={{fontSize: 11.5, fontFamily: 'var(--font-mono)', color: 'var(--ink-3)'}}>{task.due}</div>
                </div>
              ))}
            </div>
          )}

          {tab === 'cv' && (
            <div className="card" style={{padding: 24, display: 'flex', gap: 24, alignItems: 'flex-start'}}>
              <div style={{flex: 1}}>
                <div style={{fontSize: 11, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: 0.08, marginBottom: 6}}>
                  Version envoyée
                </div>
                <div style={{fontFamily: 'var(--font-display)', fontSize: 24, lineHeight: 1.1, marginBottom: 8}}>
                  CV — BackMarket Data.pdf
                </div>
                <div style={{fontSize: 13, color: 'var(--ink-2)', marginBottom: 14}}>
                  Modèle <strong>Moderne</strong> · 5 blocs sélectionnés · Match 84%
                </div>
                <div className="flex gap-2">
                  <button className="btn btn-sm"><Icon name="download" className="i-sm" /> Télécharger</button>
                  <button className="btn btn-sm"><Icon name="copy" className="i-sm" /> Dupliquer pour une autre offre</button>
                </div>
              </div>
              <div className="ph" style={{width: 180, height: 254}}>CV preview</div>
            </div>
          )}
        </div>

        {/* Side */}
        <div className="side-panel">
          <div className="side-block">
            <h4>Prochaine étape</h4>
            <div style={{fontFamily: 'var(--font-display)', fontSize: 22, lineHeight: 1.1, letterSpacing: '-0.01em'}}>
              Entretien RH
            </div>
            <div style={{fontSize: 13, color: 'var(--ink-2)', marginTop: 4, marginBottom: 12}}>
              Mercredi 24 avril — 14h00 · Visio
            </div>
            <div className="flex gap-2">
              <button className="btn btn-sm btn-primary">Rejoindre</button>
              <button className="btn btn-sm"><Icon name="calendar" className="i-sm" /></button>
            </div>
          </div>

          <div className="side-block">
            <h4>Détails</h4>
            <div className="kv"><span className="k">Statut</span><span className="v"><span className="chip interview" style={{padding: '2px 7px'}}><span className="chip-dot" /> Entretien</span></span></div>
            <div className="kv"><span className="k">Source</span><span className="v">Recommandation</span></div>
            <div className="kv"><span className="k">Salaire</span><span className="v">1 300€/mois</span></div>
            <div className="kv"><span className="k">Début</span><span className="v">Sept. 2026</span></div>
            <div className="kv"><span className="k">Match</span><span className="v" style={{color: 'var(--accent)', fontFamily: 'var(--font-mono)'}}>84%</span></div>
          </div>

          <div className="side-block">
            <h4>Contact</h4>
            <div style={{display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8}}>
              <div style={{width: 34, height: 34, borderRadius: '50%', background: 'var(--accent-soft)', color: 'var(--accent-ink)', display: 'grid', placeItems: 'center', fontWeight: 600, fontSize: 13}}>AD</div>
              <div>
                <div style={{fontSize: 13, fontWeight: 500}}>Amélie Desprès</div>
                <div style={{fontSize: 11.5, color: 'var(--ink-3)'}}>Talent Acquisition</div>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="btn btn-sm" style={{flex: 1, justifyContent: 'center'}}><Icon name="mail" className="i-sm" /> Email</button>
              <button className="btn btn-sm btn-icon"><Icon name="link" className="i-sm" /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Onboarding = ({ setScreen }) => {
  const [step, setStep] = React.useState(0);

  const steps = [
    // 0 — welcome
    {
      label: 'Étape 1 sur 4',
      title: "Respire.\nOn va s'en occuper ensemble.",
      lede: "Candidature est fait pour les étudiants qui cherchent sans se perdre. On garde tout au même endroit : tes expériences, tes CV, tes candidatures.",
      body: (
        <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
          {[
            { icon: 'layers', t: "Écris tes expériences une seule fois", s: "Et réutilise-les dans autant de CV que tu veux." },
            { icon: 'sparkles', t: "Ton CV s'adapte à chaque offre", s: "On te suggère les blocs qui collent le mieux — tu gardes le dernier mot." },
            { icon: 'briefcase', t: "Suis tes candidatures sereinement", s: "Relances, entretiens, notes : rien ne passe à la trappe." },
          ].map((f, i) => (
            <div key={i} style={{display: 'flex', gap: 12, padding: 12, background: 'var(--bg-raised)', borderRadius: 10, border: '1px solid var(--line)'}}>
              <div style={{width: 32, height: 32, borderRadius: 8, background: 'var(--accent-soft)', color: 'var(--accent-ink)', display: 'grid', placeItems: 'center', flexShrink: 0}}>
                <Icon name={f.icon} />
              </div>
              <div>
                <div style={{fontSize: 13.5, fontWeight: 600}}>{f.t}</div>
                <div style={{fontSize: 12.5, color: 'var(--ink-2)', marginTop: 2}}>{f.s}</div>
              </div>
            </div>
          ))}
        </div>
      ),
    },
    // 1 — who
    {
      label: 'Étape 2 sur 4',
      title: "On fait connaissance.",
      lede: "On adapte les suggestions en fonction de ton profil.",
      body: (
        <div>
          <div className="form-row">
            <label>Ton prénom et nom</label>
            <input defaultValue="Léa Moreau" />
          </div>
          <div className="form-grid">
            <div className="form-row">
              <label>École / université</label>
              <input defaultValue="ESSEC Business School" />
            </div>
            <div className="form-row">
              <label>Niveau</label>
              <select defaultValue="M1">
                <option>Licence 3</option>
                <option>M1</option>
                <option>M2</option>
                <option>Jeune diplômée</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <label>Spécialisation</label>
            <input defaultValue="Data & Management" />
          </div>
        </div>
      ),
    },
    // 2 — what
    {
      label: 'Étape 3 sur 4',
      title: "Qu'est-ce que tu cherches ?",
      lede: "Coche tout ce qui colle — tu pourras changer plus tard.",
      body: (
        <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
          {[
            { t: "Stage", s: "De 2 à 6 mois, en entreprise", active: true },
            { t: "Alternance", s: "12 à 24 mois, rythme école/entreprise", active: true },
            { t: "CDI — premier emploi", s: "Après ton diplôme", active: false },
            { t: "Stage d'observation", s: "Quelques semaines pour découvrir", active: false },
          ].map((c, i) => (
            <div key={i} className={`check-card ${c.active ? 'active' : ''}`}>
              <div className="cc-check">{c.active && <Icon name="check" className="i-sm" />}</div>
              <div className="cc-body">
                <div className="t">{c.t}</div>
                <div className="s">{c.s}</div>
              </div>
            </div>
          ))}
        </div>
      ),
    },
    // 3 — import
    {
      label: 'Étape 4 sur 4',
      title: "Un raccourci ?",
      lede: "On peut récupérer tes expériences depuis LinkedIn ou un ancien CV. Sinon on part de zéro, c'est aussi très bien.",
      body: (
        <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
          <div className="check-card">
            <div style={{width: 32, height: 32, borderRadius: 8, background: '#0A66C2', color: '#fff', display: 'grid', placeItems: 'center', flexShrink: 0, fontSize: 14, fontWeight: 700, fontFamily: 'Georgia'}}>in</div>
            <div className="cc-body">
              <div className="t">Importer depuis LinkedIn</div>
              <div className="s">Connecte ton compte, on récupère les expériences.</div>
            </div>
            <Icon name="arrowRight" style={{marginTop: 8, color: 'var(--ink-3)'}} />
          </div>
          <div className="check-card">
            <div style={{width: 32, height: 32, borderRadius: 8, background: 'var(--bg-sunken)', color: 'var(--ink-2)', display: 'grid', placeItems: 'center', flexShrink: 0}}>
              <Icon name="file" />
            </div>
            <div className="cc-body">
              <div className="t">Téléverser un CV (PDF)</div>
              <div className="s">On détecte tes blocs et tu les valides.</div>
            </div>
            <Icon name="arrowRight" style={{marginTop: 8, color: 'var(--ink-3)'}} />
          </div>
          <div className="check-card">
            <div style={{width: 32, height: 32, borderRadius: 8, background: 'var(--accent-soft)', color: 'var(--accent-ink)', display: 'grid', placeItems: 'center', flexShrink: 0}}>
              <Icon name="edit" />
            </div>
            <div className="cc-body">
              <div className="t">Commencer à blanc</div>
              <div className="s">Un bloc à la fois, on t'accompagne.</div>
            </div>
            <Icon name="arrowRight" style={{marginTop: 8, color: 'var(--ink-3)'}} />
          </div>
        </div>
      ),
    },
  ];

  const s = steps[step];
  const next = () => step < steps.length - 1 ? setStep(step + 1) : setScreen('dashboard');
  const prev = () => step > 0 && setStep(step - 1);

  return (
    <div className="onboard" style={{gridColumn: '1 / -1'}}>
      <div className="onboard-pane">
        <div className="onboard-progress">
          {steps.map((_, i) => (
            <span key={i} className={i < step ? 'done' : i === step ? 'active' : ''} />
          ))}
        </div>
        <div className="onboard-step-label">{s.label}</div>
        <h1 style={{whiteSpace: 'pre-line'}}>{s.title}</h1>
        <p className="lede">{s.lede}</p>
        {s.body}
        <div className="onboard-actions">
          {step > 0 && <button className="btn" onClick={prev}><Icon name="chevronLeft" className="i-sm" /> Retour</button>}
          <button className="btn btn-primary" onClick={next} style={{marginLeft: step > 0 ? 0 : 'auto', marginRight: 'auto'}}>
            {step < steps.length - 1 ? 'Continuer' : 'Entrer dans Candidature'} <Icon name="arrowRight" className="i-sm" />
          </button>
          <button className="btn btn-ghost" onClick={() => setScreen('dashboard')}>Passer</button>
        </div>
      </div>

      <div className="onboard-side">
        <div className="onboard-art">
          <div style={{position: 'absolute', top: '15%', left: '-20%', width: 380, height: 380, borderRadius: '50%', background: 'var(--accent)', opacity: 0.12}} />
          <div style={{position: 'absolute', top: '40%', right: '-10%', width: 220, height: 220, borderRadius: '50%', background: 'var(--accent-ink)', opacity: 0.08}} />
        </div>
        <div style={{position: 'relative', display: 'flex', flexDirection: 'column', gap: 18}}>
          <div className="onboard-quote">
            <p>« J'ai postulé à 23 stages avec 4 CV différents. Candidature m'a évité d'y laisser ma santé mentale. »</p>
            <div className="who">
              <div className="avatar">M</div>
              <span>Marion, M2 ESCP — alternance décrochée chez Doctolib</span>
            </div>
          </div>
          <div style={{display: 'flex', gap: 10, fontSize: 12, color: 'var(--accent-ink)', fontFamily: 'var(--font-mono)', alignItems: 'center'}}>
            <span style={{width: 28, height: 1, background: 'var(--accent-ink)'}} />
            <span>Utilisé dans 140+ écoles en France</span>
          </div>
        </div>
      </div>
    </div>
  );
};

window.Library = Library;
window.Detail = Detail;
window.Onboarding = Onboarding;
