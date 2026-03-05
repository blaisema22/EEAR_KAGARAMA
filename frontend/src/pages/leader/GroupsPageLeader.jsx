import { useState } from 'react';
import '../leader/leader.css'

const EMPTY_GROUP = { name: '', ministry: '', leader: '', description: '', schedule: '', maxSize: '' };

export default function GroupsPageLeader({ groups, setGroups, members }) {
  const [showForm, setShowForm] = useState(false);
  const [form,     setForm]     = useState(EMPTY_GROUP);
  const [editing,  setEditing]  = useState(null);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    if (editing) {
      setGroups(groups.map(g => g.id === editing ? { ...g, ...form } : g));
      setEditing(null);
    } else {
      setGroups([...groups, { ...form, id: 'G' + Date.now(), members: [] }]);
    }
    setForm(EMPTY_GROUP);
    setShowForm(false);
  };

  const handleEdit = g => {
    setForm({ name: g.name, ministry: g.ministry, leader: g.leader, description: g.description, schedule: g.schedule, maxSize: g.maxSize });
    setEditing(g.id);
    setShowForm(true);
  };

  const handleDelete = id => {
    if (window.confirm('Delete this group?')) setGroups(groups.filter(g => g.id !== id));
  };

  const getMemberNames = (ids) =>
    (ids || []).map(id => members.find(m => m.id === id)?.name || id).join(', ') || 'No members yet';

  return (
    <div className="page-content">
      <div className="toolbar">
        <h4 className="toolbar-heading">{groups.length} Group{groups.length !== 1 ? 's' : ''}</h4>
        <button className="btn-primary-sm" onClick={() => { setShowForm(!showForm); setEditing(null); setForm(EMPTY_GROUP); }}>
          {showForm ? 'Cancel' : '+ New Group'}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="form-card">
          <h4>{editing ? 'Edit Group' : 'Create New Group'}</h4>
          <form className="cms-form" onSubmit={handleSubmit}>
            <div className="form-row-2">
              <div className="cf-group">
                <label>Group Name</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Youth & Young Adults" required />
              </div>
              <div className="cf-group">
                <label>Ministry Area</label>
                <select name="ministry" value={form.ministry} onChange={handleChange} required>
                  <option value="">Select ministry…</option>
                  {['Youth','Women','Men','Worship','Outreach','Admin','Service','Prayer'].map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
            </div>
            <div className="form-row-2">
              <div className="cf-group">
                <label>Group Leader</label>
                <input name="leader" value={form.leader} onChange={handleChange} placeholder="Leader name" required />
              </div>
              <div className="cf-group">
                <label>Max Size</label>
                <input type="number" name="maxSize" value={form.maxSize} onChange={handleChange} placeholder="e.g. 30" min="1" required />
              </div>
            </div>
            <div className="cf-group">
              <label>Meeting Schedule</label>
              <input name="schedule" value={form.schedule} onChange={handleChange} placeholder="e.g. Every Saturday 10:00 AM" required />
            </div>
            <div className="cf-group">
              <label>Description</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={3} placeholder="Brief description of this group…" required />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary-sm">{editing ? 'Save Changes' : 'Create Group'}</button>
              <button type="button" className="btn-ghost" onClick={() => { setShowForm(false); setEditing(null); }}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Groups Grid */}
      <div className="cards-grid">
        {groups.map(g => (
          <div key={g.id} className="group-card">
            <div className="gc-header">
              <div className="gc-ministry">{g.ministry}</div>
              <div className="gc-actions">
                <button className="btn-icon" onClick={() => handleEdit(g)} title="Edit">✏️</button>
                <button className="btn-icon danger" onClick={() => handleDelete(g.id)} title="Delete">🗑</button>
              </div>
            </div>
            <h4 className="gc-name">{g.name}</h4>
            <p className="gc-desc">{g.description}</p>
            <div className="gc-meta">
              <span>👤 {g.leader}</span>
              <span>🕐 {g.schedule}</span>
            </div>
            <div className="gc-footer">
              <span className="gc-members">👥 {(g.members||[]).length} / {g.maxSize} members</span>
              <div className="gc-progress">
                <div className="gc-progress-bar" style={{ width: `${Math.min(100, ((g.members||[]).length / g.maxSize) * 100)}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
