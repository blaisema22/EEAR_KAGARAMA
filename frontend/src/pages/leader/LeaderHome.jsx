import '../leader/leader.css'
import { FaUsers, FaUsersCog, FaPrayingHands, FaBullhorn, FaFolderOpen } from 'react-icons/fa';
export default function LeaderHome({ members, groups, prayers, announcements, sermons, setPage }) {
  const pendingPrayers  = prayers.filter(p => p.status === 'Pending').length;
  const pinnedAnnounce  = announcements.filter(a => a.pinned).length;

  const stats = [
    { label: 'Total Members',       value: members.length,       icon: <FaUsers />, color: '#4F8EF7', page: 'members' },
    { label: 'Active Groups',        value: groups.length,        icon: <FaUsersCog />, color: '#34C48B', page: 'groups' },
    { label: 'Pending Prayers',      value: pendingPrayers,       icon: <FaPrayingHands />, color: '#F7A34F', page: 'prayers' },
    { label: 'Pinned Announcements', value: pinnedAnnounce,       icon: <FaBullhorn />, color: '#C45EF7', page: 'announcements' },
    { label: 'Sermons & Docs',       value: sermons.length,       icon: <FaFolderOpen />, color: '#F75E5E', page: 'sermons' },
  ];

  const recentPrayers = prayers.filter(p => p.status === 'Pending').slice(0, 3);
  const recentAnnouncements = announcements.slice(0, 3);

  return (
    <div className="page-content">
      {/* Greeting */}
      <div className="dash-greeting">
        <h3>Good day, Pastor! 👋</h3>
        <p>Here's what's happening in your church today.</p>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        {stats.map((s, i) => (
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
        {/* Pending Prayer Requests */}
        <div className="dash-panel">
          <div className="panel-header">
            <h4>🙏 Pending Prayer Requests</h4>
            <button className="panel-link" onClick={() => setPage('prayers')}>View All →</button>
          </div>
          {recentPrayers.length === 0
            ? <p className="empty-state">No pending prayer requests. Praise God! 🙌</p>
            : recentPrayers.map(p => (
              <div key={p.id} className="dash-prayer-item">
                <div className="dpi-avatar">{p.memberName.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
                <div className="dpi-body">
                  <span className="dpi-name">{p.memberName}</span>
                  <p className="dpi-text">{p.request.slice(0, 90)}…</p>
                </div>
                <span className="badge badge-pending">Pending</span>
              </div>
            ))
          }
        </div>

        {/* Recent Announcements */}
        <div className="dash-panel">
          <div className="panel-header">
            <h4>📢 Recent Announcements</h4>
            <button className="panel-link" onClick={() => setPage('announcements')}>View All →</button>
          </div>
          {recentAnnouncements.map(a => (
            <div key={a.id} className="dash-announce-item">
              <div className="dai-cat">{a.category}</div>
              <div className="dai-body">
                <span className="dai-title">{a.title} {a.pinned && <span className="pin-badge">📌 Pinned</span>}</span>
                <span className="dai-date">{a.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="dash-panel">
        <div className="panel-header"><h4>⚡ Quick Actions</h4></div>
        <div className="quick-actions">
          {[
            { label: 'Post Announcement', icon: <FaBullhorn />, page: 'announcements' },
            { label: 'Upload Sermon',      icon: <FaFolderOpen />, page: 'sermons' },
            { label: 'View Members',       icon: <FaUsers />, page: 'members' },
            { label: 'Respond to Prayers', icon: <FaPrayingHands />, page: 'prayers' },
            { label: 'Manage Groups',      icon: <FaUsersCog />, page: 'groups' },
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
