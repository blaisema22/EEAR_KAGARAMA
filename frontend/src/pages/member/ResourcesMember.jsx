import { useState } from 'react';

const FILE_TYPE_ICON = { Audio: '🎙', Video: '🎬', PDF: '📄' };
const FILE_TYPE_COLOR = { Audio: '#4F8EF7', Video: '#F75E5E', PDF: '#F7A34F' };

export default function ResourcesMember({ sermons }) {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? sermons : sermons.filter(s => s.type === filter);

  return (
    <div className="page-content">
      <div className="section-intro">
        <p>🔒 Welcome to the Members Area — exclusive access to sermons, teaching notes, and church resources.</p>
      </div>

      <div className="toolbar">
        <div className="filter-tabs">
          {['All','Sermon','Document'].map(f => (
            <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f} <span className="filter-count">{f === 'All' ? sermons.length : sermons.filter(s => s.type === f).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="sermons-list">
        {filtered.map(s => (
          <div key={s.id} className="sermon-card">
            <div className="sc-icon" style={{ color: FILE_TYPE_COLOR[s.fileType] || '#888', background: (FILE_TYPE_COLOR[s.fileType] || '#888') + '18' }}>
              {FILE_TYPE_ICON[s.fileType] || '📄'}
            </div>
            <div className="sc-body">
              <div className="sc-header">
                <span className="sc-type-badge">{s.type}</span>
                <span className="sc-file-badge">{s.fileType}</span>
              </div>
              <h4 className="sc-title">{s.title}</h4>
              <p className="sc-desc">{s.description}</p>
              <div className="sc-meta">
                <span>👤 {s.speaker}</span>
                <span>📚 {s.series}</span>
                <span>⏱ {s.duration}</span>
                <span>📅 {s.date}</span>
              </div>
            </div>
            <div className="sc-actions">
              <button className="btn-sm" title="Access resource (connect storage in production)">▶ Access</button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <p className="empty-state">No resources available in this category yet.</p>}
      </div>
    </div>
  );
}
