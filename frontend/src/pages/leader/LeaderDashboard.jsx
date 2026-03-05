import { useApp } from '../../context/AppContext';
import Sidebar from '../Sidebar';
import '../leader/leader.css'
import { FaUsers, FaUsersCog, FaPrayingHands, FaBullhorn, FaFolderOpen, FaCheckCircle, FaTachometerAlt } from 'react-icons/fa';

export default function LeaderDashboard({ setPage }) {
  const { members, groups, prayers, announcements, sermons } = useApp();

  const stats = [
    { label: 'Total Members',    value: members.length,                                   icon: <FaUsers />, page: 'members',       color: '#3B82F6' },
    { label: 'Active Groups',    value: groups.length,                                    icon: <FaUsersCog />, page: 'groups',        color: '#10B981' },
    { label: 'Prayer Requests',  value: prayers.filter(p=>p.status==='Pending').length,   icon: <FaPrayingHands />, page: 'prayers',       color: '#F59E0B' },
    { label: 'Announcements',    value: announcements.length,                             icon: <FaBullhorn />, page: 'announcements', color: '#8B5CF6' },
    { label: 'Sermons Uploaded', value: sermons.length,                                   icon: <FaFolderOpen />, page: 'sermons',       color: '#EF4444' },
    { label: 'Active Members',   value: members.filter(m=>m.status==='Active').length,    icon: <FaCheckCircle />, page: 'members',       color: '#14B8A6' },
  ];

  const recentPrayers = prayers.filter(p => p.status === 'Pending').slice(0, 4);
  const recentAnnouncements = announcements.slice(0, 3);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <FaTachometerAlt /> },
    { id: 'groups', label: 'Groups', icon: <FaUsersCog /> },
    { id: 'announcements', label: 'Announcements', icon: <FaBullhorn /> },
    { id: 'sermons', label: 'Sermons', icon: <FaFolderOpen /> },
    { id: 'prayers', label: 'Prayers', icon: <FaPrayingHands /> },
  ];

  return (
    <div className="leader-layout">
      <Sidebar navItems={navItems} activePage={'dashboard'} setPage={setPage} role="leader" />
      <div className="page-content">
        <div className="page-header">
          <div>
            <h1>Leader Dashboard</h1>
            <p className="page-sub">Overview of your church community</p>
          </div>
          <div className="header-date">{new Date().toLocaleDateString('en-GB',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</div>
        </div>
        <div className="dashboard-actions" style={{marginBottom:'1rem'}}>
          <button className="btn-primary" onClick={() => setPage('add-member')}>
            ➕ Add Church Member
          </button>
        </div>
        <div className="stats-grid">
          {stats.map((s,i) => (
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
              <h3>🙏 Pending Prayers</h3>
              <button className="panel-link" onClick={() => setPage('prayers')}>View all →</button>
            </div>
            {recentPrayers.length === 0
                  ? <p className="empty-state">No pending prayer requests.</p>
                  : recentPrayers.map(p => (
                    <div key={p.id} className="dash-item">
                      <div className="dash-item-avatar">{p.member.split(' ').map(w=>w[0]).join('')}</div>
                      <div className="dash-item-body">
                        <strong>{p.member}</strong>
                        <p>{p.request.length>80 ? p.request.slice(0,80)+'…' : p.request}</p>
                        <span className="dash-item-date">{p.date}</span>
                      </div>
                      {p.private && <span className="private-badge">🔒</span>}
                    </div>
                  ))}
              </div>
              <div className="dash-panel">
                <div className="panel-header">
                  <h3>📢 Recent Announcements</h3>
                  <button className="panel-link" onClick={() => setPage('announcements')}>Manage →</button>
                </div>
                {recentAnnouncements.map(a => (
                  <div key={a.id} className="dash-item">
                    <div className="dash-item-avatar" style={{background:'#8B5CF622',color:'#8B5CF6'}}>📢</div>
                    <div className="dash-item-body">
                      <strong>{a.title}{a.pinned ? ' 📌' : ''}</strong>
                      <p>{a.body.slice(0,80)}…</p>
                      <span className="dash-item-date">{a.date} · {a.author}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="dash-panel">
              <div className="panel-header">
                <h3>🧩 Groups Overview</h3>
                <button className="panel-link" onClick={() => setPage('groups')}>Manage →</button>
              </div>
              <div className="groups-overview">
                {groups.map(g => (
                  <div key={g.id} className="group-chip">
                    <strong>{g.name}</strong>
                    <span>{g.members.length} members</span>
                    <span className="group-chip-day">{g.day} {g.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
  );
}