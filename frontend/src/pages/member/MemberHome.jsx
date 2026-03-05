export default function MemberHome({ currentUser, announcements, prayers, groups, sermons, setPage }) {
  const myPrayers = prayers.filter(p => p.memberId === currentUser.id);
  const myGroups  = groups.filter(g => (g.members || []).includes(currentUser.id));
  const pinned    = announcements.filter(a => a.pinned);
  const recent    = announcements.slice(0, 2);

  return (
    <div className="page-content">
      {/* Welcome */}
      <div className="dash-greeting member-greeting">
        <h3>Welcome back, {currentUser.name.split(' ')[0]}! 🙏</h3>
        <p>May God bless you as you connect with your church family today.</p>
      </div>

      {/* Quick Stats */}
      <div className="stats-grid stats-grid--member">
        {[
          { label: 'My Groups',         value: myGroups.length,                   icon: '🧩', color: '#34C48B', page: 'groups' },
          { label: 'My Prayers',        value: myPrayers.length,                  icon: '🙏', color: '#F7A34F', page: 'prayers' },
          { label: 'Answered Prayers',  value: myPrayers.filter(p=>p.responded).length, icon: '✅', color: '#4F8EF7', page: 'prayers' },
          { label: 'Resources',         value: sermons.length,                    icon: '📂', color: '#C45EF7', page: 'resources' },
        ].map((s, i) => (
          <button key={i} className="stat-card" onClick={() => setPage(s.page)} style={{ '--accent': s.color }}>
            <div className="stat-icon" style={{ backgroundColor: s.color + '22', color: s.color }}>{s.icon}</div>
            <div className="stat-body">
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
            <span className="stat-arrow">→</span>
          </button>
        ))}
      </div>

      <div className="dash-columns">
        {/* Pinned Announcements */}
        <div className="dash-panel">
          <div className="panel-header">
            <h4>📌 Important Notices</h4>
            <button className="panel-link" onClick={() => setPage('announcements')}>All →</button>
          </div>
          {pinned.length === 0
            ? <p className="empty-state">No pinned announcements right now.</p>
            : pinned.map(a => (
              <div key={a.id} className="dash-announce-item">
                <div className="dai-cat">{a.category}</div>
                <div className="dai-body">
                  <span className="dai-title">{a.title}</span>
                  <span className="dai-date">{a.date}</span>
                </div>
              </div>
            ))
          }
        </div>

        {/* My Groups */}
        <div className="dash-panel">
          <div className="panel-header">
            <h4>🧩 My Groups</h4>
            <button className="panel-link" onClick={() => setPage('groups')}>Browse →</button>
          </div>
          {myGroups.length === 0
            ? <div className="empty-state">
                <p>You haven't joined any groups yet.</p>
                <button className="btn-sm" onClick={() => setPage('groups')} style={{marginTop:'.5rem'}}>Browse Groups →</button>
              </div>
            : myGroups.map(g => (
              <div key={g.id} className="dash-group-item">
                <span className="dgi-ministry">{g.ministry}</span>
                <span className="dgi-name">{g.name}</span>
                <span className="dgi-schedule">🕐 {g.schedule}</span>
              </div>
            ))
          }
        </div>
      </div>

      {/* Quick Actions */}
      <div className="dash-panel">
        <div className="panel-header"><h4>⚡ Quick Actions</h4></div>
        <div className="quick-actions">
          {[
            { label: 'Submit Prayer',     icon: '🙏', page: 'prayers' },
            { label: 'Browse Groups',     icon: '🧩', page: 'groups' },
            { label: 'View Resources',    icon: '📂', page: 'resources' },
            { label: 'Announcements',     icon: '📣', page: 'announcements' },
            { label: 'Edit Profile',      icon: '👤', page: 'profile' },
          ].map((a, i) => (
            <button key={i} className="qa-btn" onClick={() => setPage(a.page)}>
              <span>{a.icon}</span>
              <span>{a.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
