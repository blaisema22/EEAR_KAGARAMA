import { useState } from 'react';

export default function AnnouncementsMember({ announcements }) {
  const [filter, setFilter] = useState('All');
  const cats = ['All', ...new Set(announcements.map(a => a.category))];
  const filtered = filter === 'All' ? announcements : announcements.filter(a => a.category === filter);
  const sorted   = [...filtered].sort((a, b) => b.pinned - a.pinned || b.date.localeCompare(a.date));

  return (
    <div className="page-content">
      <div className="filter-tabs" style={{ marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {cats.map(c => (
          <button key={c} className={`filter-tab ${filter === c ? 'active' : ''}`} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="announce-list">
        {sorted.map(a => (
          <div key={a.id} className={`announce-item ${a.pinned ? 'pinned' : ''}`}>
            <div className="ai-header">
              <div className="ai-left">
                <span className="ai-cat">{a.category}</span>
                {a.pinned && <span className="pin-badge">📌 Pinned</span>}
              </div>
              <span className="ai-date">{a.date}</span>
            </div>
            <h4 className="ai-title">{a.title}</h4>
            <p className="ai-content">{a.content}</p>
            <div className="ai-footer">
              <span>👤 {a.author}</span>
            </div>
          </div>
        ))}
        {sorted.length === 0 && <p className="empty-state">No announcements in this category.</p>}
      </div>
    </div>
  );
}
