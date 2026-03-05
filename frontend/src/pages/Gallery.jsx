import { useState } from "react";

const SUNDAY_SCHOOL = [
  { label: "Nativity Play 2024", color: "#B0E0E6", icon: "🎭" },
  { label: "Arts & Crafts Day", color: "#87CEEB", icon: "🎨" },
  { label: "Bible Story Time", color: "#ADD8E6", icon: "📖" },
  { label: "Children's Choir", color: "#B0E0E6", icon: "🎵" },
  { label: "Sports Day Fun", color: "#87CEEB", icon: "⚽" },
  { label: "End of Year Graduation", color: "#ADD8E6", icon: "🎓" },
];

const GENERAL = [
  { label: "Easter Sunday 2024", color: "#87CEEB", icon: "✝" },
  { label: "Church Anniversary", color: "#ADD8E6", icon: "🎉" },
  { label: "Baptism Service", color: "#B0E0E6", icon: "💧" },
  { label: "Community Outreach", color: "#E0FFFF", icon: "🤝" },
  { label: "Christmas Service", color: "#87CEEB", icon: "⭐" },
  { label: "Worship Night", color: "#B0E0E6", icon: "🙏" },
  { label: "Prayer Retreat", color: "#E0FFFF", icon: "🕊" },
  { label: "Youth Camp", color: "#ADD8E6", icon: "🏕" },
];

export default function Gallery() {
  const [tab, setTab] = useState("general");

  return (
    <div className="page gallery-page">
      <div className="page-hero page-hero--warm">
        <div className="page-hero-content">
          <span className="section-tag white">Visual Stories</span>
          <h1 className="page-hero-title">Photo Gallery</h1>
          <p className="page-hero-sub">Capturing the joy, love, and life of our church community.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="tab-bar">
            <button
              className={`tab-btn ${tab === "general" ? "active" : ""}`}
              onClick={() => setTab("general")}
            >
              General Church Gallery
            </button>
            <button
              className={`tab-btn ${tab === "sunday" ? "active" : ""}`}
              onClick={() => setTab("sunday")}
            >
              Sunday School Children
            </button>
          </div>

          {tab === "sunday" && (
            <div className="gallery-intro">
              <p>A special gallery celebrating our Sunday school children — their energy, joy, and growing faith inspire us all.</p>
            </div>
          )}

          <div className="photo-grid">
            {(tab === "general" ? GENERAL : SUNDAY_SCHOOL).map((photo, i) => (
              <div key={i} className="photo-card" style={{ "--card-bg": photo.color }}>
                <div className="photo-placeholder">
                  <span className="photo-icon">{photo.icon}</span>
                  <div className="photo-overlay">
                    <span>View Photo</span>
                  </div>
                </div>
                <p className="photo-label">{photo.label}</p>
              </div>
            ))}
          </div>

          <div className="gallery-note">
            <p>📸 Photos are placeholders. Replace <code>photo-placeholder</code> backgrounds with your actual images using <code>&lt;img&gt;</code> tags or CSS <code>background-image</code>.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
