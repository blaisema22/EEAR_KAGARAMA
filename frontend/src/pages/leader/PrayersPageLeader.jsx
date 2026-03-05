import { useState } from 'react';
import '../leader/leader.css'

export default function PrayersPageLeader({ prayers, setPrayers }) {
  const [filter,   setFilter]   = useState('All');
  const [response, setResponse] = useState({});
  const [expanded, setExpanded] = useState(null);

  const filtered = filter === 'All' ? prayers : prayers.filter(p => p.status === filter);

  const handleRespond = (id) => {
    const text = response[id]?.trim();
    if (!text) return;
    setPrayers(prayers.map(p =>
      p.id === id ? { ...p, status: 'Prayed', responded: true, response: text } : p
    ));
    setResponse({ ...response, [id]: '' });
    setExpanded(null);
  };

  return (
    <div className="page-content">
      <div className="toolbar">
        <div className="filter-tabs">
          {['All', 'Pending', 'Prayed'].map(f => (
            <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f}
              <span className="filter-count">
                {f === 'All' ? prayers.length : prayers.filter(p => p.status === f).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="prayers-list">
        {filtered.length === 0 && <p className="empty-state">No prayer requests in this category. 🙌</p>}
        {filtered.map(p => (
          <div key={p.id} className={`prayer-card ${p.status === 'Pending' ? 'prayer-pending' : 'prayer-done'}`}>
            <div className="prayer-header">
              <div className="prayer-who">
                <div className="prayer-avatar">{p.memberName.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
                <div>
                  <span className="prayer-name">{p.memberName}</span>
                  <span className="prayer-date">{p.date}</span>
                </div>
              </div>
              <span className={`badge ${p.status === 'Pending' ? 'badge-pending' : 'badge-done'}`}>{p.status}</span>
            </div>

            <p className="prayer-text">{p.request}</p>

            {p.responded && (
              <div className="prayer-response">
                <span className="pr-label">✝ Pastoral Response:</span>
                <p>{p.response}</p>
              </div>
            )}

            {p.status === 'Pending' && (
              <div className="prayer-respond">
                {expanded === p.id ? (
                  <>
                    <textarea
                      rows={3}
                      placeholder="Write a pastoral response or prayer…"
                      value={response[p.id] || ''}
                      onChange={e => setResponse({ ...response, [p.id]: e.target.value })}
                    />
                    <div className="form-actions">
                      <button className="btn-primary-sm" onClick={() => handleRespond(p.id)}>Send Response ✝</button>
                      <button className="btn-ghost" onClick={() => setExpanded(null)}>Cancel</button>
                    </div>
                  </>
                ) : (
                  <button className="btn-sm" onClick={() => setExpanded(p.id)}>Respond →</button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
