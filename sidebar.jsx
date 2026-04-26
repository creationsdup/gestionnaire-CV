// ===== Sidebar ===== //
const Sidebar = ({ screen, setScreen, t, lang, setLang }) => {
  const items = [
    { id: 'dashboard', icon: 'home', label: t.dashboard, count: null },
    { id: 'applications', icon: 'briefcase', label: t.applications, count: 8 },
    { id: 'cv', icon: 'file', label: t.cvBuilder, count: null },
    { id: 'library', icon: 'layers', label: t.library, count: 9 },
    { id: 'calendar', icon: 'calendar', label: t.calendar, count: 3 },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-mark">T</div>
        <div className="sidebar-brand-name">Tracker Candidature</div>
      </div>

      <div>
        <div className="sidebar-section-label">Navigation</div>
        <nav className="sidebar-nav">
          {items.map(it => (
            <button key={it.id}
              className={screen === it.id ? 'active' : ''}
              onClick={() => setScreen(it.id)}>
              <Icon name={it.icon} />
              <span>{it.label}</span>
              {it.count !== null && <span className="count">{it.count}</span>}
            </button>
          ))}
        </nav>
      </div>

      <div>
        <div className="sidebar-section-label">Recent</div>
        <nav className="sidebar-nav">
          <button onClick={() => setScreen('detail')}>
            <span style={{width: 20, height: 20, borderRadius: 5, background: '#0FD63A20', color: '#0aa52c', display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 600}}>BM</span>
            <span>Back Market</span>
          </button>
          <button onClick={() => setScreen('detail')}>
            <span style={{width: 20, height: 20, borderRadius: 5, background: '#00994220', color: '#006b2e', display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 600}}>B</span>
            <span>BNP Paribas</span>
          </button>
          <button onClick={() => setScreen('detail')}>
            <span style={{width: 20, height: 20, borderRadius: 5, background: '#F77F6F20', color: '#c64c3c', display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 600}}>S</span>
            <span>Swile</span>
          </button>
        </nav>
      </div>

      <div className="sidebar-footer">
        <div className="avatar">LM</div>
        <div className="who" style={{flex: 1}}>
          <div className="name">Léa Moreau</div>
          <div className="sub">ESSEC · M1</div>
        </div>
        <div className="lang-toggle">
          <button className={lang === 'fr' ? 'active' : ''} onClick={() => setLang('fr')}>FR</button>
          <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
        </div>
      </div>
    </aside>
  );
};

window.Sidebar = Sidebar;
