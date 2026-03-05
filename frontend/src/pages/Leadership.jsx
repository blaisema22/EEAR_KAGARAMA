const LEADERS = [
  {
    name: "Rev. Daniel Mwangi",
    role: "Senior Pastor",
    bio: "Rev. Mwangi has led our congregation for over 15 years with vision, compassion, and deep biblical wisdom. He holds a Master of Divinity and is passionate about discipleship.",
    initials: "DM",
    color: "#4682B4",
  },
  {
    name: "Pastor Sarah Kamau",
    role: "Associate Pastor",
    bio: "Pastor Sarah oversees our women's ministry and counselling services. Her gentle spirit and strong teaching gift have been a blessing to many in our church family.",
    initials: "SK",
    color: "#5A9BC4",
  },
  {
    name: "Deacon James Ouma",
    role: "Head Deacon",
    bio: "Deacon James coordinates our outreach programs and community service initiatives. He ensures the practical needs of our congregation and community are met.",
    initials: "JO",
    color: "#1E90FF",
  },
  {
    name: "Elder Ruth Njeri",
    role: "Church Elder",
    bio: "Elder Ruth brings wisdom and spiritual maturity to our elder board. She leads our prayer ministry and mentors young women in the faith.",
    initials: "RN",
    color: "#87CEEB",
  },
  {
    name: "Br. Michael Otieno",
    role: "Worship Director",
    bio: "Michael leads our vibrant worship team every Sunday, creating an atmosphere of heartfelt praise. He has a gift for connecting the congregation through music.",
    initials: "MO",
    color: "#4682B4",
  },
  {
    name: "Sis. Grace Wanjiku",
    role: "Children's Ministry Lead",
    bio: "Grace has a deep love for nurturing young hearts in the faith. She leads our Sunday School program with creativity, energy, and purpose.",
    initials: "GW",
    color: "#B0E0E6",
  },
];

const COMMITTEE = [
  { name: "Mr. Peter Kariuki", role: "Finance Committee Chair" },
  { name: "Mrs. Agnes Akinyi", role: "Women's Committee Chair" },
  { name: "Mr. Brian Mwenda", role: "Youth Committee Chair" },
  { name: "Mrs. Lilian Chebet", role: "Ushering Committee" },
  { name: "Mr. Samuel Kiprop", role: "Media & Communications" },
  { name: "Mrs. Naomi Gitahi", role: "Hospitality Committee" },
];

export default function Leadership() {
  return (
    <div className="page leadership-page">
      <div className="page-hero">
        <div className="page-hero-content">
          <span className="section-tag white">Our People</span>
          <h1 className="page-hero-title">Church Leadership</h1>
          <p className="page-hero-sub">Meet the dedicated servants guiding our congregation forward in faith and love.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <span className="section-tag">Pastoral Team</span>
          <h2 className="section-title">Our Pastors & Elders</h2>
          <div className="leadership-grid">
            {LEADERS.map((l, i) => (
              <div key={i} className="leader-card">
                <div className="leader-avatar" style={{ backgroundColor: l.color }}>
                  <span>{l.initials}</span>
                </div>
                <div className="leader-info">
                  <h3>{l.name}</h3>
                  <span className="leader-role">{l.role}</span>
                  <p>{l.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section committee-section">
        <div className="container">
          <span className="section-tag">Serving Together</span>
          <h2 className="section-title">Church Committee</h2>
          <p className="section-sub">Our church committees are the backbone of our ministry, ensuring every area of church life is cared for and well-managed.</p>
          <div className="committee-grid">
            {COMMITTEE.map((c, i) => (
              <div key={i} className="committee-card">
                <div className="committee-icon">✦</div>
                <h4>{c.name}</h4>
                <span>{c.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
