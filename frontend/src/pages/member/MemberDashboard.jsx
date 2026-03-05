import { useApp } from '../../context/AppContext';

export default function MemberDashboard({ setPage }) {
  const {
    currentUser = {},
    members = [],
    groups = [],
    announcements = [],
    prayers = [],
    sermons = []
  } = useApp() || {};
  const me = members.find(m => m.id === currentUser.id) || {};
  const myGroups = Array.isArray(groups) && Array.isArray(me.groups) ? groups.filter(g => me.groups.includes(g.id)) : [];
  const myPrayers = Array.isArray(prayers) ? prayers.filter(p => p.memberId === currentUser.id) : [];
  const latestAnnouncements = Array.isArray(announcements) ? [...announcements].sort((a,b) => new Date(b.date)-new Date(a.date)).slice(0,3) : [];

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1>Welcome, {currentUser.name.split(' ')[0]} 👋</h1>
          <p className="page-sub">Stay connected with your church community</p>
        </div>
        <div className="header-date">{new Date().toLocaleDateString('en-GB',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</div>
      </div>

      <div className="stats-grid stats-grid--member">
        {[
          { label: 'My Groups',         value: myGroups.length,   icon: '🤝', page: 'groups',        color: '#10B981' },
          { label: 'My Prayers',        value: myPrayers.length,  icon: '🙏', page: 'prayers',       color: '#F59E0B' },
          { label: 'Announcements',     value: announcements.length, icon: '📣', page: 'announcements', color: '#8B5CF6' },
          { label: 'Sermons Available', value: sermons.length,    icon: '🔒', page: 'sermons',       color: '#EF4444' },
        ].map((s,i) => (
          <button key={i} className="stat-card" onClick={() => setPage(s.page)} style={{'--accent':s.color}}>
            <div className="stat-icon" style={{backgroundColor:s.color+'22',color:s.color}}>{s.icon}</div>
            <div className="stat-body">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
            <div className="stat-arrow">→</div>
          </button>
        ))}
      </div>

      <div className="dash-cols">
        <div className="dash-panel">
          <div className="panel-header">
            <h3>📣 Latest Announcements</h3>
            <button className="panel-link" onClick={() => setPage('announcements')}>View all →</button>
          </div>
          {latestAnnouncements.map(a => (
            <div key={a.id} className="dash-item">
              <div className="dash-item-avatar" style={{background:'#8B5CF622',color:'#8B5CF6'}}>{a.pinned?'📌':'📣'}</div>
              <div className="dash-item-body">
                <strong>{a.title}</strong>
                <p>{a.body.slice(0,80)}…</p>
                <span className="dash-item-date">{a.date}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="dash-panel">
          <div className="panel-header">
            <h3>🤝 My Groups</h3>
            <button className="panel-link" onClick={() => setPage('groups')}>Browse all →</button>
          </div>
          {myGroups.length === 0
            ? <div className="empty-cta">
                <p>You haven't joined any groups yet.</p>
                <button className="btn-primary btn-sm" onClick={() => setPage('groups')}>Browse Groups →</button>
              </div>
            : myGroups.map(g => (
              <div key={g.id} className="dash-item">
                <div className="dash-item-avatar" style={{background:'#10B98122',color:'#10B981'}}>🧩</div>
                <div className="dash-item-body">
                  <strong>{g.name}</strong>
                  <p>{g.day} · {g.time} · Led by {g.leader}</p>
                </div>
              </div>
            ))
          }
        </div>
      </div>

      <div className="verse-card">
        <span className="verse-label">✦ Verse of the Day</span>
        <blockquote>"Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight."</blockquote>
        <cite>— Proverbs 3:5-6</cite>
      </div>
    </div>
  );
}
