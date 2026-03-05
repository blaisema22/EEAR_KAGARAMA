import { useState } from 'react';

export default function MembersPage({ members }) {
  const [search,   setSearch]   = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = members.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-content">
      {/* Search Bar */}
      <div className="toolbar">
        <input
          className="search-input"
          type="text"
          placeholder="🔍  Search members by name or email…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <span className="toolbar-count">{filtered.length} member{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Members Table */}
      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Member</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Joined</th>
              <th>Groups</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(m => (
              <tr key={m.id}>
                <td>
                  <div className="cell-user">
                    <div className="cell-avatar" style={{ background: colorFor(m.id) }}>{m.avatar}</div>
                    <span>{m.name}</span>
                  </div>
                </td>
                <td className="cell-muted">{m.email}</td>
                <td className="cell-muted">{m.phone}</td>
                <td className="cell-muted">{m.joined}</td>
                <td><span className="badge badge-info">{(m.groups || []).length} group{(m.groups||[]).length !== 1 ? 's' : ''}</span></td>
                <td>
                  <button className="btn-sm" onClick={() => setSelected(m)}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="empty-state">No members match your search.</p>}
      </div>

      {/* Member Detail Modal */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>✕</button>
            <div className="modal-avatar" style={{ background: colorFor(selected.id) }}>{selected.avatar}</div>
            <h3 className="modal-name">{selected.name}</h3>
            <span className="modal-title">{selected.title}</span>
            <div className="modal-details">
              <div className="md-row"><span>📧 Email</span><span>{selected.email}</span></div>
              <div className="md-row"><span>📞 Phone</span><span>{selected.phone}</span></div>
              <div className="md-row"><span>📅 Joined</span><span>{selected.joined}</span></div>
              <div className="md-row"><span>🧩 Groups</span><span>{(selected.groups||[]).length} active group{(selected.groups||[]).length !== 1 ? 's' : ''}</span></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const COLORS = ['#4F8EF7','#34C48B','#F7A34F','#C45EF7','#F75E5E','#5EC4F7'];
const colorFor = (id) => COLORS[id.charCodeAt(id.length - 1) % COLORS.length];
