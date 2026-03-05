import { useState } from 'react';
import '../leader/leader.css'
const EMPTY = { title: '', category: 'Service', content: '', pinned: false };
const CATS  = ['Service','Youth','Events','Study','Finance','General','Prayer'];

export default function AnnouncementsLeader({ announcements, setAnnouncements, currentUser }) {
  const [showForm, setShowForm] = useState(false);
  const [form,     setForm]     = useState(EMPTY);
  const [editing,  setEditing]  = useState(null);

  const handleChange = e => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: val });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const today = new Date().toISOString().split('T')[0];
    if (editing) {
      setAnnouncements(announcements.map(a => a.id === editing ? { ...a, ...form } : a));
      setEditing(null);
    } else {
      setAnnouncements([{ id: 'A' + Date.now(), ...form, date: today, author: currentUser.name }, ...announcements]);
    }
    setForm(EMPTY);
    setShowForm(false);
  };

  const handleEdit = a => {
    setForm({ title: a.title, category: a.category, content: a.content, pinned: a.pinned });
    setEditing(a.id);
    setShowForm(true);
  };

  const handleDelete = id => {
    if (window.confirm('Delete this announcement?')) setAnnouncements(announcements.filter(a => a.id !== id));
  };

  const togglePin = id => setAnnouncements(announcements.map(a => a.id === id ? { ...a, pinned: !a.pinned } : a));

  return (
    <div className="page-content">
      <div className="toolbar">
        <h4 className="toolbar-heading">{announcements.length} Announcement{announcements.length !== 1 ? 's' : ''}</h4>
        <button className="btn-primary-sm" onClick={() => { setShowForm(!showForm); setEditing(null); setForm(EMPTY); }}>
          {showForm ? 'Cancel' : '+ New Announcement'}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h4>{editing ? 'Edit Announcement' : 'Post New Announcement'}</h4>
          <form className="cms-form" onSubmit={handleSubmit}>
            <div className="form-row-2">
              <div className="cf-group">
                <label>Title</label>
                <input name="title" value={form.title} onChange={handleChange} placeholder="Announcement title" required />
              </div>
              <div className="cf-group">
                <label>Category</label>
                <select name="category" value={form.category} onChange={handleChange}>
                  {CATS.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="cf-group">
              <label>Content</label>
              <textarea name="content" value={form.content} onChange={handleChange} rows={4} placeholder="Write the announcement content…" required />
            </div>
            <label className="cf-checkbox">
              <input type="checkbox" name="pinned" checked={form.pinned} onChange={handleChange} />
              <span>📌 Pin this announcement to the top</span>
            </label>
            <div className="form-actions">
              <button type="submit" className="btn-primary-sm">{editing ? 'Save Changes' : 'Post Announcement'}</button>
              <button type="button" className="btn-ghost" onClick={() => { setShowForm(false); setEditing(null); }}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Pinned first */}
      <div className="announce-list">
        {[...announcements].sort((a, b) => b.pinned - a.pinned).map(a => (
          <div key={a.id} className={`announce-item ${a.pinned ? 'pinned' : ''}`}>
            <div className="ai-header">
              <div className="ai-left">
                <span className="ai-cat">{a.category}</span>
                {a.pinned && <span className="pin-badge">📌 Pinned</span>}
              </div>
              <div className="ai-actions">
                <button className="btn-icon" title="Toggle pin" onClick={() => togglePin(a.id)}>📌</button>
                <button className="btn-icon" title="Edit"       onClick={() => handleEdit(a)}>✏️</button>
                <button className="btn-icon danger" title="Delete" onClick={() => handleDelete(a.id)}>🗑</button>
              </div>
            </div>
            <h4 className="ai-title">{a.title}</h4>
            <p className="ai-content">{a.content}</p>
            <div className="ai-footer">
              <span>👤 {a.author}</span>
              <span>📅 {a.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
