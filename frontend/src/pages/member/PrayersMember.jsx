import { useState } from 'react';

export default function PrayersMember({ currentUser, prayers, setPrayers }) {
  const [request,  setRequest]  = useState('');
  const [submitted, setSubmitted] = useState(false);
  const myPrayers = prayers.filter(p => p.memberId === currentUser.id);

  const handleSubmit = e => {
    e.preventDefault();
    if (!request.trim()) return;
    const newPrayer = {
      id: 'P' + Date.now(),
      memberId:   currentUser.id,
      memberName: currentUser.name,
      date:       new Date().toISOString().split('T')[0],
      request:    request.trim(),
      status:     'Pending',
      responded:  false,
      response:   '',
    };
    setPrayers([newPrayer, ...prayers]);
    setRequest('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="page-content">
      {/* Submit Form */}
      <div className="form-card">
        <h4>🙏 Submit a Prayer Request</h4>
        <p style={{ color: 'var(--text-muted)', fontSize: '.9rem', marginBottom: '1rem' }}>
          Your prayer request will be sent privately to the pastoral team. They will pray for you and may respond with a message of encouragement.
        </p>
        {submitted && <div className="success-banner">✅ Your prayer request has been submitted! We are praying for you. 🙏</div>}
        <form className="cms-form" onSubmit={handleSubmit}>
          <div className="cf-group">
            <label>Your Prayer Request</label>
            <textarea
              rows={4}
              placeholder="Share your prayer need here…"
              value={request}
              onChange={e => setRequest(e.target.value)}
              required
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-primary-sm">Submit Prayer Request 🙏</button>
          </div>
        </form>
      </div>

      {/* My Prayer History */}
      <div className="dash-panel">
        <div className="panel-header">
          <h4>My Prayer History</h4>
          <span className="toolbar-count">{myPrayers.length} request{myPrayers.length !== 1 ? 's' : ''}</span>
        </div>
        {myPrayers.length === 0 && <p className="empty-state">You haven't submitted any prayer requests yet.</p>}
        <div className="prayers-list">
          {myPrayers.map(p => (
            <div key={p.id} className={`prayer-card ${p.status === 'Pending' ? 'prayer-pending' : 'prayer-done'}`}>
              <div className="prayer-header">
                <span className="prayer-date">{p.date}</span>
                <span className={`badge ${p.status === 'Pending' ? 'badge-pending' : 'badge-done'}`}>{p.status}</span>
              </div>
              <p className="prayer-text">{p.request}</p>
              {p.responded && (
                <div className="prayer-response">
                  <span className="pr-label">✝ Pastoral Response:</span>
                  <p>{p.response}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
