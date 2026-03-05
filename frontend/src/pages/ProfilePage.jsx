import { useState } from 'react';

export default function ProfilePage({ currentUser, members, setMembers }) {
  const member = members.find(m => m.id === currentUser.id) || currentUser;
  const [form,    setForm]    = useState({ name: member.name, email: member.email, phone: member.phone });
  const [saved,   setSaved]   = useState(false);
  const [editing, setEditing] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = e => {
    e.preventDefault();
    setMembers(members.map(m => m.id === currentUser.id ? { ...m, ...form } : m));
    setSaved(true);
    setEditing(false);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="page-content">
      <div className="profile-card">
        {/* Avatar */}
        <div className="profile-avatar-wrap">
          <div className="profile-avatar">{currentUser.avatar}</div>
          <div>
            <h3>{member.name}</h3>
            <span className="profile-since">Member since {member.joined}</span>
          </div>
        </div>

        {saved && (
          <div className="success-banner">✅ Profile updated successfully!</div>
        )}

        <form className="cms-form" onSubmit={handleSave}>
          <div className="form-row-2">
            <div className="cf-group">
              <label>Full Name</label>
              <input
                name="name" value={form.name} onChange={handleChange}
                disabled={!editing} placeholder="Your full name" required
              />
            </div>
            <div className="cf-group">
              <label>Email Address</label>
              <input
                name="email" type="email" value={form.email} onChange={handleChange}
                disabled={!editing} placeholder="your@email.com" required
              />
            </div>
          </div>
          <div className="form-row-2">
            <div className="cf-group">
              <label>Phone Number</label>
              <input
                name="phone" type="tel" value={form.phone} onChange={handleChange}
                disabled={!editing} placeholder="+254 700 000 000"
              />
            </div>
            <div className="cf-group">
              <label>Role</label>
              <input value={member.title} disabled />
            </div>
          </div>

          <div className="form-actions">
            {editing ? (
              <>
                <button type="submit" className="btn-primary-sm">Save Changes</button>
                <button type="button" className="btn-ghost" onClick={() => setEditing(false)}>Cancel</button>
              </>
            ) : (
              <button type="button" className="btn-primary-sm" onClick={() => setEditing(true)}>✏️ Edit Profile</button>
            )}
          </div>
        </form>

        <div className="profile-divider" />

        {/* Account Info */}
        <div className="profile-info-grid">
          <div className="pi-item"><span className="pi-label">Member ID</span><span className="pi-val">{currentUser.id}</span></div>
          <div className="pi-item"><span className="pi-label">Account Type</span><span className="pi-val">Church Member</span></div>
          <div className="pi-item"><span className="pi-label">Date Joined</span><span className="pi-val">{member.joined}</span></div>
          <div className="pi-item"><span className="pi-label">Groups Joined</span><span className="pi-val">{(member.groups||[]).length}</span></div>
        </div>
      </div>
    </div>
  );
}
