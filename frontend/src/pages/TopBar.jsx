export default function TopBar({ title, subtitle, currentUser }) {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-KE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <header className="topbar">
      <div className="topbar-left">
        <h2 className="topbar-title">{title}</h2>
        {subtitle && <p className="topbar-sub">{subtitle}</p>}
      </div>
      <div className="topbar-right">
        <span className="topbar-date">{dateStr}</span>
        <div className="topbar-avatar">{currentUser.avatar}</div>
      </div>
    </header>
  );
}
