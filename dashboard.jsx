// ===== Dashboard ===== //

const CompanyLogo = ({ logo, color, size = 26 }) => (
  <div className="co-logo" style={{
    background: color + '18',
    color: color,
    width: size, height: size,
    fontSize: size * 0.44,
  }}>{logo}</div>
);

const statusKey = {
  draft: 'draft', applied: 'applied', interview: 'interview',
  offer: 'offer', rejected: 'rejected'
};

const AppCard = ({ app, onClick }) => {
  const isUrgent = app.deadlineUrgent;
  return (
    <div className="app-card" onClick={onClick}>
      <div className="co">
        <CompanyLogo logo={app.logo} color={app.color} />
        <div className="co-name">{app.company}</div>
        <div className="match">{app.match}%</div>
      </div>
      <div className="role">{app.role}</div>
      <div className="meta">
        {app.deadline && (
          <span className={`deadline ${isUrgent ? 'urgent' : ''}`}>
            <Icon name="clock" className="i-sm" /> {app.deadline}
          </span>
        )}
        {app.appliedDate && (
          <span className="deadline">
            <Icon name="check" className="i-sm" /> {app.appliedDate}
          </span>
        )}
        {app.nextDate && (
          <span className="deadline urgent">
            <Icon name="calendar" className="i-sm" /> {app.nextDate}
          </span>
        )}
        {app.offerDate && (
          <span className="deadline" style={{color: '#6B8E63', fontWeight: 500}}>
            <Icon name="star" className="i-sm" /> {app.offerDate}
          </span>
        )}
      </div>
    </div>
  );
};

const Dashboard = ({ t, setScreen }) => {
  const columns = [
    { id: 'draft', label: t.toApply, items: APPLICATIONS.filter(a => a.status === 'draft') },
    { id: 'applied', label: t.applied, items: APPLICATIONS.filter(a => a.status === 'applied') },
    { id: 'interview', label: t.interview, items: APPLICATIONS.filter(a => a.status === 'interview') },
    { id: 'offer', label: t.offer, items: APPLICATIONS.filter(a => a.status === 'offer') },
  ];

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>{t.greeting}</h1>
          <div className="sub">{t.greetingSub}</div>
        </div>
        <div className="topbar-actions">
          <div className="search">
            <Icon name="search" />
            <input placeholder={t.search} />
            <span className="kbd">⌘K</span>
          </div>
          <button className="btn btn-icon"><Icon name="bell" /></button>
          <button className="btn btn-primary" onClick={() => setScreen('cv')}>
            <Icon name="plus" /> {t.newApp}
          </button>
        </div>
      </div>

      <div className="stat-row">
        <div className="stat accent">
          <div className="label">{t.activeApps}</div>
          <div className="value">8</div>
          <div className="delta"><Icon name="arrowUp" className="i-sm" /> +2 {t.thisWeek.toLowerCase()}</div>
        </div>
        <div className="stat">
          <div className="label">{t.interviews}</div>
          <div className="value">2</div>
          <div className="delta">Prochain dans 4 jours</div>
        </div>
        <div className="stat">
          <div className="label">{t.responseRate}</div>
          <div className="value">38<span style={{fontSize: 22, color: 'var(--ink-3)'}}>%</span></div>
          <div className="delta">3 réponses / 8 envoyés</div>
        </div>
        <div className="stat">
          <div className="label">{t.matchScore}</div>
          <div className="value">82</div>
          <div className="delta">Sur tes CV 2026</div>
        </div>
      </div>

      <div className="section-title">
        <h2>Pipeline</h2>
        <div className="flex gap-2 items-center">
          <div className="seg">
            <button className="active">Kanban</button>
            <button>Liste</button>
            <button>Calendrier</button>
          </div>
          <button className="btn btn-sm"><Icon name="filter" className="i-sm" /> Filtrer</button>
        </div>
      </div>

      <div className="kanban">
        {columns.map(col => (
          <div className="column" key={col.id}>
            <div className="column-header">
              <span className={`chip-dot`} style={{
                background: col.id === 'draft' ? 'var(--ink-3)' :
                           col.id === 'applied' ? 'var(--info)' :
                           col.id === 'interview' ? 'var(--warning)' :
                           'var(--success)'
              }} />
              {col.label}
              <span className="count">{col.items.length}</span>
            </div>
            {col.items.map(app => (
              <AppCard key={app.id} app={app} onClick={() => setScreen('detail')} />
            ))}
            <button className="btn btn-ghost btn-sm" style={{width: '100%', justifyContent: 'center', color: 'var(--ink-3)', marginTop: 4}}>
              <Icon name="plus" className="i-sm" /> Ajouter
            </button>
          </div>
        ))}
      </div>

      <div className="section-title">
        <h2>Cette semaine</h2>
        <div className="hint">3 échéances, 2 entretiens</div>
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
        gap: 12
      }}>
        <div className="card" style={{display: 'flex', gap: 14, alignItems: 'flex-start'}}>
          <div style={{
            width: 48, textAlign: 'center',
            padding: '8px 0', borderRadius: 8,
            background: 'var(--danger-soft)', color: 'var(--danger)'
          }}>
            <div style={{fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.08}}>Mer.</div>
            <div style={{fontFamily: 'var(--font-display)', fontSize: 22, lineHeight: 1}}>24</div>
          </div>
          <div>
            <div style={{fontSize: 11, color: 'var(--ink-3)', marginBottom: 2}}>14h00 · Visio</div>
            <div style={{fontWeight: 600, fontSize: 14}}>Entretien RH — Back Market</div>
            <div style={{fontSize: 12, color: 'var(--ink-2)', marginTop: 4}}>Avec Amélie D., Talent Acquisition</div>
          </div>
        </div>
        <div className="card" style={{display: 'flex', gap: 14, alignItems: 'flex-start'}}>
          <div style={{
            width: 48, textAlign: 'center',
            padding: '8px 0', borderRadius: 8,
            background: 'var(--warning-soft)', color: '#8B6816'
          }}>
            <div style={{fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.08}}>Ven.</div>
            <div style={{fontFamily: 'var(--font-display)', fontSize: 22, lineHeight: 1}}>26</div>
          </div>
          <div>
            <div style={{fontSize: 11, color: 'var(--ink-3)', marginBottom: 2}}>10h00 · Sur site</div>
            <div style={{fontWeight: 600, fontSize: 14}}>Cas pratique — PayFit</div>
            <div style={{fontSize: 12, color: 'var(--ink-2)', marginTop: 4}}>Audit UX + restitution 20 min</div>
          </div>
        </div>
        <div className="card" style={{display: 'flex', gap: 14, alignItems: 'flex-start'}}>
          <div style={{
            width: 48, textAlign: 'center',
            padding: '8px 0', borderRadius: 8,
            background: 'var(--success-soft)', color: '#3D5837'
          }}>
            <div style={{fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.08}}>Lun.</div>
            <div style={{fontFamily: 'var(--font-display)', fontSize: 22, lineHeight: 1}}>29</div>
          </div>
          <div>
            <div style={{fontSize: 11, color: 'var(--ink-3)', marginBottom: 2}}>Échéance offre</div>
            <div style={{fontWeight: 600, fontSize: 14}}>Répondre à Swile</div>
            <div style={{fontSize: 12, color: 'var(--ink-2)', marginTop: 4}}>Stage UX Designer, Montpellier</div>
          </div>
        </div>
      </div>
    </div>
  );
};

window.Dashboard = Dashboard;
window.CompanyLogo = CompanyLogo;
