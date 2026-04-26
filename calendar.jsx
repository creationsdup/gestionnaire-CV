// ===== Calendar screen ===== //

const CalendarScreen = ({ t, setScreen }) => {
  // Focus: avril 2026 — semaine en cours celle qui contient 20 avril
  const [view, setView] = React.useState('month');
  const [selectedDay, setSelectedDay] = React.useState(24);

  // Events indexed by day-of-month (avril 2026)
  const events = {
    20: [{ kind: 'deadline', label: 'Relancer Doctolib', color: 'info' }],
    22: [{ kind: 'task', label: 'Réviser dbt', color: 'accent' }],
    23: [{ kind: 'task', label: 'Préparer questions produit', color: 'accent' }],
    24: [
      { kind: 'interview', time: '14:00', label: 'Entretien RH', sub: 'Back Market · Amélie D.', color: 'warning', duration: 45, company: 'Back Market' },
      { kind: 'deadline', label: 'Deadline — Doctolib', color: 'danger' },
    ],
    26: [{ kind: 'interview', time: '10:00', label: 'Cas pratique', sub: 'PayFit · sur site', color: 'warning', duration: 120, company: 'PayFit' }],
    28: [{ kind: 'deadline', label: 'Deadline — BNP Paribas', color: 'danger' }],
    29: [{ kind: 'offer', label: 'Répondre à Swile', sub: 'Décision stage UX', color: 'success' }],
    15: [{ kind: 'task', label: 'Candidature envoyée — Alan', color: 'muted' }],
    11: [{ kind: 'task', label: 'Candidature envoyée — BlaBlaCar', color: 'muted' }],
    9: [{ kind: 'task', label: 'Appel avec Emma', color: 'muted' }],
  };

  // Build month grid — April 2026: 1st is a Wednesday (day 3 in 0=Sun scheme). Using Mon=0.
  // Apr 1 2026 = Wednesday. Mon-first: pad 2 days before.
  const daysInMonth = 30;
  const firstDayOffset = 2; // Mon=0 … Wed=2
  const cells = [];
  for (let i = 0; i < firstDayOffset; i++) cells.push({ day: 31 - (firstDayOffset - 1 - i), muted: true, month: 'Mar.' });
  for (let d = 1; d <= daysInMonth; d++) cells.push({ day: d, muted: false });
  while (cells.length % 7 !== 0) {
    const extra = cells.length - (firstDayOffset + daysInMonth) + 1;
    cells.push({ day: extra, muted: true, month: 'Mai' });
  }

  const daysLabels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

  const eventColor = (c) => ({
    warning: { bg: 'var(--warning-soft)', fg: '#8B6816', dot: 'var(--warning)' },
    danger:  { bg: 'var(--danger-soft)', fg: 'var(--danger)', dot: 'var(--danger)' },
    success: { bg: 'var(--success-soft)', fg: '#3D5837', dot: 'var(--success)' },
    info:    { bg: 'var(--info-soft)', fg: 'var(--info)', dot: 'var(--info)' },
    accent:  { bg: 'var(--accent-soft)', fg: 'var(--accent-ink)', dot: 'var(--accent)' },
    muted:   { bg: 'var(--bg-sunken)', fg: 'var(--ink-3)', dot: 'var(--ink-4)' },
  }[c] || { bg: 'var(--bg-sunken)', fg: 'var(--ink-3)', dot: 'var(--ink-4)' });

  const hours = Array.from({ length: 11 }, (_, i) => i + 8); // 8h -> 18h

  const selectedEvents = events[selectedDay] || [];

  return (
    <div>
      <div className="topbar">
        <div>
          <h1>Calendrier</h1>
          <div className="sub">Tes entretiens, deadlines et relances au même endroit.</div>
        </div>
        <div className="topbar-actions">
          <div className="seg">
            <button className={view === 'month' ? 'active' : ''} onClick={() => setView('month')}>Mois</button>
            <button className={view === 'week' ? 'active' : ''} onClick={() => setView('week')}>Semaine</button>
            <button className={view === 'agenda' ? 'active' : ''} onClick={() => setView('agenda')}>Agenda</button>
          </div>
          <button className="btn btn-primary"><Icon name="plus" /> Ajouter un évènement</button>
        </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20, alignItems: 'start'}}>
        <div>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
              <button className="btn btn-sm btn-icon"><Icon name="chevronLeft" className="i-sm" /></button>
              <div style={{fontSize: 18, fontWeight: 700, padding: '0 4px'}}>Avril 2026</div>
              <button className="btn btn-sm btn-icon"><Icon name="chevronRight" className="i-sm" /></button>
              <button className="btn btn-sm" style={{marginLeft: 4}}>Aujourd'hui</button>
            </div>
            <div style={{display: 'flex', gap: 12, fontSize: 11.5, color: 'var(--ink-3)'}}>
              <span style={{display: 'flex', alignItems: 'center', gap: 5}}>
                <span style={{width: 8, height: 8, borderRadius: '50%', background: 'var(--warning)'}} /> Entretien
              </span>
              <span style={{display: 'flex', alignItems: 'center', gap: 5}}>
                <span style={{width: 8, height: 8, borderRadius: '50%', background: 'var(--danger)'}} /> Deadline
              </span>
              <span style={{display: 'flex', alignItems: 'center', gap: 5}}>
                <span style={{width: 8, height: 8, borderRadius: '50%', background: 'var(--success)'}} /> Offre
              </span>
              <span style={{display: 'flex', alignItems: 'center', gap: 5}}>
                <span style={{width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)'}} /> À faire
              </span>
            </div>
          </div>

          {view === 'month' && (
            <div className="card" style={{padding: 0, overflow: 'hidden'}}>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', borderBottom: '1px solid var(--line)', background: 'var(--bg-sunken)'}}>
                {daysLabels.map(d => (
                  <div key={d} style={{padding: '10px 12px', fontSize: 11, fontWeight: 600, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: 0.08}}>{d}</div>
                ))}
              </div>
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)'}}>
                {cells.map((c, i) => {
                  const evs = !c.muted ? (events[c.day] || []) : [];
                  const isSelected = !c.muted && c.day === selectedDay;
                  const isToday = !c.muted && c.day === 20;
                  return (
                    <div key={i}
                      onClick={() => !c.muted && setSelectedDay(c.day)}
                      style={{
                        minHeight: 108,
                        padding: 8,
                        borderRight: (i % 7 !== 6) ? '1px solid var(--line)' : 'none',
                        borderBottom: (i < 28) ? '1px solid var(--line)' : 'none',
                        background: isSelected ? 'var(--accent-soft)' : c.muted ? 'var(--bg-sunken)' : 'var(--bg-raised)',
                        cursor: c.muted ? 'default' : 'pointer',
                        transition: 'background 120ms',
                      }}>
                      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6}}>
                        <span style={{
                          fontSize: 12.5,
                          fontWeight: isToday ? 700 : 500,
                          color: c.muted ? 'var(--ink-4)' : isToday ? '#fff' : 'var(--ink-2)',
                          background: isToday ? 'var(--accent)' : 'transparent',
                          width: 22, height: 22, borderRadius: '50%',
                          display: 'grid', placeItems: 'center',
                          fontVariantNumeric: 'tabular-nums',
                        }}>{c.day}</span>
                        {evs.length > 2 && (
                          <span style={{fontSize: 10, color: 'var(--ink-3)'}}>+{evs.length - 2}</span>
                        )}
                      </div>
                      <div style={{display: 'flex', flexDirection: 'column', gap: 3}}>
                        {evs.slice(0, 2).map((e, j) => {
                          const col = eventColor(e.color);
                          return (
                            <div key={j} style={{
                              background: col.bg, color: col.fg,
                              fontSize: 10.5, fontWeight: 500,
                              padding: '2px 6px', borderRadius: 4,
                              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                              display: 'flex', alignItems: 'center', gap: 4,
                            }}>
                              {e.time && <span style={{fontFamily: 'var(--font-mono)', fontSize: 9.5, fontWeight: 600}}>{e.time}</span>}
                              <span style={{overflow: 'hidden', textOverflow: 'ellipsis'}}>{e.label}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {view === 'week' && (
            <div className="card" style={{padding: 0, overflow: 'hidden'}}>
              <div style={{display: 'grid', gridTemplateColumns: '60px repeat(7, 1fr)', borderBottom: '1px solid var(--line)', background: 'var(--bg-sunken)'}}>
                <div />
                {[20,21,22,23,24,25,26].map((d, i) => (
                  <div key={d} style={{padding: '10px 12px', textAlign: 'center', borderLeft: '1px solid var(--line)'}}>
                    <div style={{fontSize: 11, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: 0.08}}>{daysLabels[i]}</div>
                    <div style={{fontSize: 16, fontWeight: d === 20 ? 700 : 500, color: d === 20 ? 'var(--accent)' : 'var(--ink)', marginTop: 2}}>{d}</div>
                  </div>
                ))}
              </div>
              <div style={{display: 'grid', gridTemplateColumns: '60px repeat(7, 1fr)', position: 'relative'}}>
                <div>
                  {hours.map(h => (
                    <div key={h} style={{height: 44, padding: '4px 8px', fontSize: 10, color: 'var(--ink-3)', textAlign: 'right', fontFamily: 'var(--font-mono)', borderBottom: '1px solid var(--line)'}}>
                      {String(h).padStart(2, '0')}:00
                    </div>
                  ))}
                </div>
                {[20,21,22,23,24,25,26].map((d, i) => {
                  const evs = (events[d] || []).filter(e => e.time);
                  return (
                    <div key={d} style={{position: 'relative', borderLeft: '1px solid var(--line)'}}>
                      {hours.map(h => (
                        <div key={h} style={{height: 44, borderBottom: '1px solid var(--line)'}} />
                      ))}
                      {evs.map((e, j) => {
                        const [hh, mm] = e.time.split(':').map(Number);
                        const top = (hh - 8) * 44 + (mm / 60) * 44;
                        const height = ((e.duration || 45) / 60) * 44;
                        const col = eventColor(e.color);
                        return (
                          <div key={j} style={{
                            position: 'absolute',
                            top, left: 4, right: 4, height,
                            background: col.bg, color: col.fg,
                            borderRadius: 6, padding: 6,
                            fontSize: 11,
                            borderLeft: `3px solid ${col.dot}`,
                            overflow: 'hidden',
                          }}>
                            <div style={{fontWeight: 600, fontSize: 11.5}}>{e.label}</div>
                            <div style={{fontSize: 10.5, opacity: 0.85}}>{e.sub}</div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {view === 'agenda' && (
            <div className="card" style={{padding: 0}}>
              {Object.keys(events).sort((a,b) => a-b).map((d, i) => {
                const dNum = parseInt(d);
                const evs = events[d];
                return (
                  <div key={d} style={{display: 'grid', gridTemplateColumns: '80px 1fr', gap: 16, padding: '16px 18px', borderBottom: i < Object.keys(events).length - 1 ? '1px solid var(--line)' : 'none'}}>
                    <div>
                      <div style={{fontSize: 22, fontWeight: 700, lineHeight: 1}}>{dNum}</div>
                      <div style={{fontSize: 11, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: 0.08, marginTop: 2}}>avril</div>
                    </div>
                    <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
                      {evs.map((e, j) => {
                        const col = eventColor(e.color);
                        return (
                          <div key={j} style={{display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 8, background: col.bg, color: col.fg}}>
                            {e.time && <span style={{fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600, minWidth: 40}}>{e.time}</span>}
                            <span style={{fontSize: 13, fontWeight: 500, flex: 1}}>{e.label}</span>
                            {e.sub && <span style={{fontSize: 11.5, opacity: 0.85}}>{e.sub}</span>}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Sidebar — day details */}
        <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
          <div className="side-block">
            <h4>Détails du jour</h4>
            <div style={{fontSize: 20, fontWeight: 700, marginBottom: 4}}>
              {selectedDay} avril 2026
            </div>
            <div style={{fontSize: 12.5, color: 'var(--ink-3)', marginBottom: 14}}>
              {selectedEvents.length > 0 ? `${selectedEvents.length} évènement${selectedEvents.length > 1 ? 's' : ''}` : 'Rien de prévu'}
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
              {selectedEvents.length === 0 && (
                <div style={{fontSize: 12.5, color: 'var(--ink-3)', padding: 12, background: 'var(--bg-sunken)', borderRadius: 8, textAlign: 'center'}}>
                  Journée libre · profites-en pour avancer sur ta lettre BNP
                </div>
              )}
              {selectedEvents.map((e, i) => {
                const col = eventColor(e.color);
                return (
                  <div key={i} style={{
                    padding: '10px 12px',
                    borderRadius: 8,
                    background: col.bg, color: col.fg,
                    borderLeft: `3px solid ${col.dot}`,
                  }}>
                    <div style={{display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2}}>
                      {e.time && <span style={{fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600}}>{e.time}</span>}
                      <span style={{fontSize: 13, fontWeight: 600}}>{e.label}</span>
                    </div>
                    {e.sub && <div style={{fontSize: 11.5, opacity: 0.85}}>{e.sub}</div>}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="side-block">
            <h4>À préparer</h4>
            <div style={{fontSize: 13, color: 'var(--ink-2)', marginBottom: 10}}>
              Entretien RH — Back Market · dans 4 jours
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
              {[
                { t: 'Relire le pitch sur Atlas', done: true },
                { t: 'Préparer 2 questions produit', done: false },
                { t: 'Réviser dbt + BigQuery', done: false },
              ].map((task, i) => (
                <div key={i} style={{display: 'flex', gap: 8, alignItems: 'center', fontSize: 12.5}}>
                  <div style={{
                    width: 14, height: 14, borderRadius: 4,
                    border: '1.5px solid ' + (task.done ? 'var(--success)' : 'var(--ink-4)'),
                    background: task.done ? 'var(--success)' : 'transparent',
                    display: 'grid', placeItems: 'center', color: '#fff', flexShrink: 0,
                  }}>{task.done && <Icon name="check" style={{width: 10, height: 10, strokeWidth: 2.5}} />}</div>
                  <span style={{textDecoration: task.done ? 'line-through' : 'none', color: task.done ? 'var(--ink-3)' : 'var(--ink-2)'}}>{task.t}</span>
                </div>
              ))}
            </div>
            <button className="btn btn-sm" style={{marginTop: 12, width: '100%', justifyContent: 'center'}}>
              <Icon name="sparkles" className="i-sm" style={{color: 'var(--accent)'}} /> Générer un plan de prépa
            </button>
          </div>

          <div className="side-block">
            <h4>Synchroniser</h4>
            <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
              {[
                { t: 'Google Calendar', s: 'Connecté · synchro auto', active: true },
                { t: 'Apple Calendar', s: 'Via fichier .ics', active: false },
                { t: 'Outlook', s: 'Non connecté', active: false },
              ].map((p, i) => (
                <div key={i} style={{display: 'flex', alignItems: 'center', gap: 10, padding: 8, borderRadius: 6, background: p.active ? 'var(--success-soft)' : 'transparent'}}>
                  <div style={{width: 28, height: 28, borderRadius: 6, background: 'var(--bg-sunken)', display: 'grid', placeItems: 'center', color: 'var(--ink-2)'}}>
                    <Icon name="calendar" />
                  </div>
                  <div style={{flex: 1, fontSize: 12.5}}>
                    <div style={{fontWeight: 500, color: 'var(--ink)'}}>{p.t}</div>
                    <div style={{fontSize: 11, color: p.active ? '#3D5837' : 'var(--ink-3)'}}>{p.s}</div>
                  </div>
                  {p.active && <Icon name="check" className="i-sm" style={{color: 'var(--success)'}} />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

window.CalendarScreen = CalendarScreen;
