const FACILITIES = [
  {
    name: "Main Sanctuary",
    desc: "Our beautiful main sanctuary seats over 500 worshippers and is equipped with a professional sound system, projection screens, and comfortable seating. The heart of our Sunday services.",
    capacity: "500+",
    icon: "🏛",
    color: "#FFF3E0",
    accent: "#C05621",
  },
  {
    name: "Fellowship Hall",
    desc: "A large multipurpose hall used for community events, receptions, conferences, and midweek programs. Fully equipped with kitchen facilities and flexible seating arrangements.",
    capacity: "200",
    icon: "🤝",
    color: "#E8F5E9",
    accent: "#4A7C59",
  },
  {
    name: "Sunday School Classrooms",
    desc: "Bright and welcoming classrooms designed specifically for our children's ministry. Each room is age-appropriate with educational materials, toys, and a safe learning environment.",
    capacity: "30 per room",
    icon: "🎨",
    color: "#E3F2FD",
    accent: "#2C5282",
  },
  {
    name: "Conference Room",
    desc: "A professional meeting space used for leadership meetings, counselling sessions, and small group studies. Equipped with a projector and whiteboard for presentations.",
    capacity: "20",
    icon: "💼",
    color: "#F3E5F5",
    accent: "#744C91",
  },
  {
    name: "Prayer Chapel",
    desc: "A quiet, intimate space dedicated to prayer, personal reflection, and small group intercession. Open throughout the week for personal devotion and encounter with God.",
    capacity: "30",
    icon: "🙏",
    color: "#E0F7FA",
    accent: "#2B7A6F",
  },
  {
    name: "Church Grounds",
    desc: "Our expansive outdoor grounds include a landscaped garden, parking area, and open space perfect for outdoor events, youth activities, and community gatherings.",
    capacity: "Unlimited",
    icon: "🌳",
    color: "#FFF8E1",
    accent: "#8B5E3C",
  },
];

export default function Facilities() {
  return (
    <div className="page facilities-page">
      <div className="page-hero page-hero--stone">
        <div className="page-hero-content">
          <span className="section-tag white">Our Space</span>
          <h1 className="page-hero-title">Church Facilities</h1>
          <p className="page-hero-sub">Explore the beautiful spaces that make up our church home — every room built for community and purpose.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <span className="section-tag">A Virtual Tour</span>
          <h2 className="section-title">Our Spaces</h2>
          <p className="section-sub">From our grand sanctuary to our intimate prayer chapel, every space at EEAR Kagarama Church is designed to foster community, worship, and growth.</p>
          <div className="facilities-grid">
            {FACILITIES.map((f, i) => (
              <div key={i} className="facility-card" style={{ "--card-bg": f.color, "--card-accent": f.accent }}>
                <div className="facility-img">
                  <span className="facility-icon">{f.icon}</span>
                  <div className="facility-overlay">
                    <span>📸 Photo coming soon</span>
                  </div>
                </div>
                <div className="facility-body">
                  <div className="facility-header">
                    <h3>{f.name}</h3>
                    <span className="facility-cap">Cap: {f.capacity}</span>
                  </div>
                  <p>{f.desc}</p>
                </div>
                <div className="facility-accent-bar" style={{ backgroundColor: f.accent }}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section booking-section">
        <div className="container booking-inner">
          <div className="booking-text">
            <h2>Book a Space</h2>
            <p>Need to book one of our facilities for a church group, event, or special occasion? We'd love to host you.</p>
            <p>Contact our church office or send us an inquiry through the contact form and our team will get back to you with availability and details.</p>
          </div>
          <div className="booking-cta">
            <div className="booking-detail">
              <span>📞</span> +254 700 000 000
            </div>
            <div className="booking-detail">
              <span>✉️</span> bookings@eearchurch.org
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
