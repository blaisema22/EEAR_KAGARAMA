import { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Leadership from "./pages/Leadership";
import Gallery from "./pages/Gallery";
import Events from "./pages/Events";
import Contact from "./pages/Contact";
import Facilities from "./pages/Facilities";
import LoginPage from "./pages/LoginPage";
import MembersPage from "./pages/MembersPage";
import ProfilePage from "./pages/ProfilePage";
import LeaderDashboard from "./pages/leader/LeaderDashboard";
import MemberDashboard from "./pages/member/MemberDashboard";
import "./styles.css";

function AppContent() {
  const { currentUser, members, setMembers, logout } = useApp();
  const [currentPage, setCurrentPage] = useState("home");

  const navigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home": 
        return <Home navigate={navigate} />;
      case "leadership": 
        return <Leadership />;
      case "gallery": 
        return <Gallery />;
      case "events": 
        return <Events />;
      case "contact": 
        return <Contact />;
      case "facilities": 
        return <Facilities />;
      case "login": 
        return <LoginPage navigate={navigate} />;
      case "members": 
        return <MembersPage members={members} />;
      case "profile": 
        return <ProfilePage currentUser={currentUser} members={members} setMembers={setMembers} />;
      case "leader-dashboard":
        return <LeaderDashboard setPage={navigate} />;
      case "member-dashboard":
        return <MemberDashboard setPage={navigate} />;
      default: 
        return <Home navigate={navigate} />;
    }
  };

  const isLeaderPage = currentUser?.role === 'leader' && (currentPage === 'leader-dashboard' || [
    'members','groups','prayers','announcements','sermons','add-member'].includes(currentPage));

  return (
    <div className="app">
      {!isLeaderPage && (
        <Navbar 
          currentPage={currentPage} 
          navigate={navigate} 
          currentUser={currentUser}
          onLogout={logout}
        />
      )}
      <main>{renderPage()}</main>
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-cross">✝</span>
            <div>
              <p className="footer-name">EEAR Church</p>
              <p className="footer-tagline">Faith · Hope · Love</p>
            </div>
          </div>
          <div className="footer-links">
            {["home","leadership","gallery","events","contact","facilities"].map(p => (
              <button key={p} className="footer-link" onClick={() => navigate(p)}>
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>
          <p className="footer-copy">© {new Date().getFullYear()} EEAR Church. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
