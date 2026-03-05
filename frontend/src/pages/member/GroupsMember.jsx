export default function GroupsMember({ currentUser, groups, setGroups, members, setMembers }) {
  const myGroupIds = (members.find(m => m.id === currentUser.id)?.groups) || [];

  const joinGroup = (groupId) => {
    setGroups(groups.map(g => g.id === groupId ? { ...g, members: [...(g.members||[]), currentUser.id] } : g));
    setMembers(members.map(m => m.id === currentUser.id ? { ...m, groups: [...(m.groups||[]), groupId] } : m));
  };

  const leaveGroup = (groupId) => {
    setGroups(groups.map(g => g.id === groupId ? { ...g, members: (g.members||[]).filter(id => id !== currentUser.id) } : g));
    setMembers(members.map(m => m.id === currentUser.id ? { ...m, groups: (m.groups||[]).filter(id => id !== groupId) } : m));
  };

  const isJoined = (groupId) => myGroupIds.includes(groupId);
  const isFull   = (g) => (g.members||[]).length >= g.maxSize;

  return (
    <div className="page-content">
      <div className="section-intro">
        <p>Explore our ministry groups and small communities. Join a group to grow in fellowship and service.</p>
      </div>

      <div className="cards-grid">
        {groups.map(g => {
          const joined = isJoined(g.id);
          const full   = isFull(g) && !joined;
          return (
            <div key={g.id} className={`group-card ${joined ? 'group-joined' : ''}`}>
              <div className="gc-header">
                <div className="gc-ministry">{g.ministry}</div>
                {joined && <span className="badge badge-done">✓ Joined</span>}
              </div>
              <h4 className="gc-name">{g.name}</h4>
              <p className="gc-desc">{g.description}</p>
              <div className="gc-meta">
                <span>👤 Led by {g.leader}</span>
                <span>🕐 {g.schedule}</span>
              </div>
              <div className="gc-footer">
                <span className="gc-members">👥 {(g.members||[]).length} / {g.maxSize}</span>
                <div className="gc-progress">
                  <div className="gc-progress-bar" style={{ width: `${Math.min(100, ((g.members||[]).length / g.maxSize) * 100)}%` }} />
                </div>
              </div>
              <div style={{ marginTop: '1rem' }}>
                {joined ? (
                  <button className="btn-ghost-sm" onClick={() => leaveGroup(g.id)}>Leave Group</button>
                ) : full ? (
                  <button className="btn-ghost-sm" disabled>Group Full</button>
                ) : (
                  <button className="btn-primary-sm" onClick={() => joinGroup(g.id)}>Request to Join →</button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
