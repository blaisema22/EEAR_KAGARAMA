import { useState } from "react";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "leadership", label: "Leadership" },
  { id: "gallery", label: "Gallery" },
  { id: "events", label: "Events" },
  { id: "facilities", label: "Facilities" },
  { id: "contact", label: "Contact" },
  { id: "login", label: "Login" },
];

export default function Navbar({ currentPage, navigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <button className="navbar-logo" onClick={() => { navigate("home"); setMenuOpen(false); }}>
          <span className="logo-cross"><img src="src/assets/church_log.png" alt="EEAR Kagarama Logo" /></span>
          <span className="logo-text">EEAR <em>Kagarama</em></span>
        </button>

        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          {NAV_ITEMS.map(item => (
            <li key={item.id}>
              <button
                className={`nav-link ${currentPage === item.id ? "active" : ""}`}
                onClick={() => { navigate(item.id); setMenuOpen(false); }}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span className={`ham-line ${menuOpen ? "open" : ""}`}></span>
          <span className={`ham-line ${menuOpen ? "open" : ""}`}></span>
          <span className={`ham-line ${menuOpen ? "open" : ""}`}></span>
        </button>
      </div>
    </nav>
  );
}
