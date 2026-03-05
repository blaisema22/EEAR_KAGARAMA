import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FaCross, FaUserShield, FaUser, FaSignOutAlt, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export default function Sidebar({ navItems, activePage, setPage, role }) {
  const { currentUser, logout } = useApp();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''} sidebar--${role}`}>
      <div className="sb-brand">
        <span className="sb-cross">
          <img src="/src/assets/church_log.png" alt="EEAR Kagarama Logo" style={{height:'2.2rem', width:'auto', display:'block'}} />
        </span>
        {!collapsed && (
          <div className="sb-brand-text">
            <span className="sb-church" style={{fontWeight:600, fontFamily:'Playfair Display,serif', fontSize:'1.1rem', color:'#1e3a5c'}}>EEAR <em style={{color:'#3B82F6', fontStyle:'italic'}}>Kagarama</em></span>
            <span className={`sb-role-badge role-${role}`}>
              {role === 'leader' ? <FaUserShield style={{marginRight:4}} /> : <FaUser style={{marginRight:4}} />}
              {role === 'leader' ? 'Leader Portal' : 'Member Portal'}
            </span>
          </div>
        )}
        <button className="sb-collapse-btn" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <FaChevronRight /> : <FaChevronLeft />}
        </button>
      </div>

      <div className="sb-user">
        <div className={`sb-avatar avatar-${role}`}>{role === 'leader' ? <FaUserShield /> : <FaUser />}</div>
        {!collapsed && (
          <div className="sb-user-info">
            <span className="sb-user-name">{currentUser.name}</span>
            <span className="sb-user-role">{role === 'leader' ? 'Church Leader' : 'Member'}</span>
          </div>
        )}
      </div>

      <nav className="sb-nav">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`sb-link ${activePage === item.id ? 'active' : ''}`}
            onClick={() => setPage(item.id)}
            title={collapsed ? item.label : ''}
          >
            <span className="sb-icon">{item.icon}</span>
            {!collapsed && <span className="sb-label">{item.label}</span>}
            {!collapsed && item.badge ? <span className="sb-badge">{item.badge}</span> : null}
          </button>
        ))}
      </nav>

      <button className="sb-logout" onClick={logout} title="Logout">
        <span className="sb-icon"><FaSignOutAlt /></span>
        {!collapsed && <span>Logout</span>}
      </button>
    </aside>
  );
}
