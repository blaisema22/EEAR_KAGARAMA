export default function Home({ navigate }) {
  return (
    <div className="page home-page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-overlay"></div>
          <div className="hero-pattern"></div>
        </div>
        <div className="hero-content">
          <p className="hero-eyebrow">Welcome to</p>
          <h1 className="hero-title">EEAR Kagarama</h1>
          <p className="hero-verse">"For where two or three gather in my name, there am I with them." — Matthew 18:20</p>
          <div className="hero-cta">
            <button className="btn-primary" onClick={() => navigate("events")}>Upcoming Events</button>
            <button className="btn-outline" onClick={() => navigate("contact")}>Find Us</button>
          </div>
        </div>
        <div className="hero-scroll-hint">
          <span>Scroll</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* Mission Strip */}
      <section className="mission-strip">
        <div className="mission-inner">
          <div className="mission-item">
            <span className="mission-icon">✝</span>
            <h3>Faith</h3>
            <p>Rooted in scripture, growing in trust</p>
          </div>
          <div className="mission-divider"></div>
          <div className="mission-item">
            <span className="mission-icon">🕊</span>
            <h3>Community</h3>
            <p>Welcoming all with open arms</p>
          </div>
          <div className="mission-divider"></div>
          <div className="mission-item">
            <span className="mission-icon">🌿</span>
            <h3>Outreach</h3>
            <p>Serving our neighbours and beyond</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section about-section">
        <div className="container two-col">
          <div className="about-text">
            <span className="section-tag">Our Story</span>
            <h2 className="section-title">A Community Built on Love</h2>
            <p>EEAR Kagarama Church is a vibrant, welcoming congregation dedicated to proclaiming the Gospel, nurturing spiritual growth, and serving our community with compassion and purpose.</p>
            <p>Whether you are a lifelong believer or just beginning your spiritual journey, you will find a home with us. Join us every Sunday as we worship together, learn from God's Word, and build lasting friendships.</p>
            <button className="btn-primary" onClick={() => navigate("leadership")}>Meet Our Leadership</button>
          </div>
          <div className="about-visual">
            <div className="about-card">
              <div className="about-card-inner">
                <span className="card-year">Kagarama</span>
                <span className="card-number">EEAR</span>
                <span className="card-subtitle">Church Community</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="section video-section">
        <div className="container">
          <span className="section-tag center">Watch & Listen</span>
          <h2 className="section-title center">Promotional Videos</h2>
          <p className="section-sub center">Experience the warmth of our church community through our featured videos.</p>
          <div className="video-grid">
            {[
              { title: "Welcome Message", desc: "A word from our Pastor", icon: "🎙" },
              { title: "Sunday Service Highlights", desc: "Experience our worship", icon: "🎵" },
              { title: "Member Testimonials", desc: "Stories of transformation", icon: "💬" },
            ].map((v, i) => (
              <div key={i} className="video-card">
                <div className="video-thumb">
                  <span className="video-icon">{v.icon}</span>
                  <div className="play-btn">▶</div>
                </div>
                <div className="video-info">
                  <h4>{v.title}</h4>
                  <p>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section className="section announce-section">
        <div className="container">
          <span className="section-tag">Stay Updated</span>
          <h2 className="section-title">Latest Announcements</h2>
          <div className="announce-grid">
            {[
              { date: "Sun, Mar 2", title: "Sunday Morning Service", desc: "Join us at 9:00 AM for our weekly worship service. All are welcome!" },
              { date: "Wed, Mar 5", title: "Midweek Bible Study", desc: "Deep dive into the Book of Psalms every Wednesday at 6:30 PM." },
              { date: "Sat, Mar 8", title: "Youth Outreach Day", desc: "Our youth ministry will be serving the local community. Volunteers needed." },
              { date: "Sun, Mar 16", title: "Children's Day Celebration", desc: "A special service celebrating our Sunday school children and families." },
            ].map((a, i) => (
              <div key={i} className="announce-card">
                <div className="announce-date">{a.date}</div>
                <div className="announce-body">
                  <h4>{a.title}</h4>
                  <p>{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="center-btn">
            <button className="btn-outline" onClick={() => navigate("events")}>View Full Calendar →</button>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="section quick-section">
        <div className="container">
          <h2 className="section-title center">Explore Our Church</h2>
          <div className="quick-grid">
            {[
              { page: "gallery", icon: "📸", label: "Photo Gallery", desc: "Life captured in moments" },
              { page: "facilities", icon: "🏛", label: "Our Facilities", desc: "Tour our beautiful space" },
              { page: "events", icon: "📅", label: "Events Calendar", desc: "Plan your next visit" },
              { page: "contact", icon: "📍", label: "Find Us", desc: "Location & directions" },
            ].map((q, i) => (
              <button key={i} className="quick-card" onClick={() => navigate(q.page)}>
                <span className="quick-icon">{q.icon}</span>
                <h4>{q.label}</h4>
                <p>{q.desc}</p>
                <span className="quick-arrow">→</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
