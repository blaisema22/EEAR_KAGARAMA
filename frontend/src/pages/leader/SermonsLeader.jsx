import { useState } from 'react';
import '../leader/leader.css'

const EMPTY = { title: '', type: 'Sermon', speaker: '', series: '', description: '', fileType: 'Audio', duration: '' };
const FILE_TYPE_ICON = { Audio: '🎙', Video: '🎬', PDF: '📄' };

export default function SermonsLeader({ sermons, setSermons, currentUser }) {
  const [showForm, setShowForm] = useState(false);
  const [form,     setForm]     = useState(EMPTY);
  const [editing,  setEditing]  = useState(null);
  const [filter,   setFilter]   = useState('All');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    const today = new Date().toISOString().split('T')[0];
    if (editing) {
      setSermons(sermons.map(s => s.id === editing ? { ...s, ...form } : s));
      setEditing(null);
    } else {
      setSermons([{ id: 'S' + Date.now(), ...form, date: today }, ...sermons]);
    }
    setForm(EMPTY);
    setShowForm(false);
  };

  const handleEdit = s => {
    setForm({ title: s.title, type: s.type, speaker: s.speaker, series: s.series, description: s.description, fileType: s.fileType, duration: s.duration });
    setEditing(s.id);
    setShowForm(true);
  };

  const handleDelete = id => {
    if (window.confirm('Delete this resource?')) setSermons(sermons.filter(s => s.id !== id));
  };

  const filtered = filter === 'All' ? sermons : sermons.filter(s => s.type === filter);

  return (
    <div className="page-content">
      <div className="toolbar">
        <div className="filter-tabs">
          {['All', 'Sermon', 'Document'].map(f => (
            <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f} <span className="filter-count">{f === 'All' ? sermons.length : sermons.filter(s => s.type === f).length}</span>
            </button>
          ))}
        </div>
        <button className="btn-primary-sm" onClick={() => { setShowForm(!showForm); setEditing(null); setForm(EMPTY); }}>
          {showForm ? 'Cancel' : '+ Upload Resource'}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h4>{editing ? 'Edit Resource' : 'Upload New Resource'}</h4>
          <form className="cms-form" onSubmit={handleSubmit}>
            <div className="form-row-2">
              <div className="cf-group">
                <label>Title</label>
                <input name="title" value={form.title} onChange={handleChange} placeholder="Resource title" required />
              </div>
              <div className="cf-group">
                <label>Type</label>
                <select name="type" value={form.type} onChange={handleChange}>
                  <option>Sermon</option>
                  <option>Document</option>
                </select>
              </div>
            </div>
            <div className="form-row-2">
              <div className="cf-group">
                <label>Speaker / Author</label>
                <input name="speaker" value={form.speaker} onChange={handleChange} placeholder="Speaker name" required />
              </div>
              <div className="cf-group">
                <label>Series / Category</label>
                <input name="series" value={form.series} onChange={handleChange} placeholder="e.g. Faith Foundations" required />
              </div>
            </div>
            <div className="form-row-2">
              <div className="cf-group">
                <label>File Type</label>
                <select name="fileType" value={form.fileType} onChange={handleChange}>
                  <option>Audio</option>
                  <option>Video</option>
                  <option>PDF</option>
                </select>
              </div>
              <div className="cf-group">
                <label>Duration / Length</label>
                <input name="duration" value={form.duration} onChange={handleChange} placeholder="e.g. 45 min or 12 pages" required />
              </div>
            </div>
            <div className="cf-group">
              <label>Description</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={3} placeholder="Brief description of this resource…" required />
            </div>
            <div className="cf-group">
              <label>File Upload</label>
              <div className="file-upload-placeholder">
                📎 File upload — connect to storage (Firebase, S3, etc.) in production
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary-sm">{editing ? 'Save Changes' : 'Upload Resource'}</button>
              <button type="button" className="btn-ghost" onClick={() => { setShowForm(false); setEditing(null); }}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="sermons-list">
        {filtered.map(s => (
          <div key={s.id} className="sermon-card">
            <div className="sc-icon">{FILE_TYPE_ICON[s.fileType] || '📄'}</div>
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
              <button className="btn-icon" onClick={() => handleEdit(s)}>✏️</button>
              <button className="btn-icon danger" onClick={() => handleDelete(s.id)}>🗑</button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <p className="empty-state">No resources in this category yet.</p>}
      </div>
    </div>
  );
}
