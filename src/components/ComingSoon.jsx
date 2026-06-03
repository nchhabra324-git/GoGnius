import React from 'react';
import { Link } from 'react-router-dom';
import './ComingSoon.css'; 
import { 
  Home, BookOpen, FileText, Trophy, Target, Activity, 
  Search, Bell, ChevronDown, Zap, Rocket, ArrowLeft
} from 'lucide-react';

const ComingSoon = ({ pageName = "This Feature" }) => {
  return (
    <div className="dash-layout">
      
      {/* --- Standard Sidebar --- */}
      <aside className="dash-sidebar">
        <Link to="/" className="dash-logo" style={{textDecoration: "none"}}>Go<span className="text-green">Gnius</span></Link>
        <nav className="dash-nav">
          <Link to="/dashboard" className="dash-nav-item"><Home size={18} /> Dashboard</Link>
          <Link to="/learning" className="dash-nav-item"><BookOpen size={18} /> My Learning</Link>
          <Link to="/assignments" className={`dash-nav-item ${pageName === 'Assignments' ? 'active' : ''}`}><FileText size={18} /> Assignments</Link>
          <Link to="/leaderboard" className={`dash-nav-item ${pageName === 'Leaderboard' ? 'active' : ''}`}><Trophy size={18} /> Leaderboard</Link>
          <Link to="/challenges" className={`dash-nav-item ${pageName === 'Challenges' ? 'active' : ''}`}><Target size={18} /> Challenges</Link>
          <Link to="/performance" className={`dash-nav-item ${pageName === 'Performance' ? 'active' : ''}`}><Activity size={18} /> Performance</Link>
        </nav>
        <div className="dash-premium">
          <Zap size={20} color="#059669" className="premium-icon" />
          <h4>Go Premium</h4>
          <p>Unlock elite features and accelerate your learning.</p>
          <button className="btn-upgrade">Upgrade Now</button>
        </div>
      </aside>

      {/* --- Main Content Area --- */}
      <main className="dash-main">
        
        {/* Header */}
        <header className="dash-header">
          <div className="dash-search">
            <Search size={16} className="text-gray" />
            <input type="text" placeholder="Search for courses, skills or topics..." />
          </div>
          <div className="dash-profile">
            <Bell size={18} className="text-gray cursor-pointer hover-effect" />
            <div className="profile-btn">
              <div className="avatar-img"></div>
              <span>Swayam</span>
              <ChevronDown size={14} className="text-gray"/>
            </div>
          </div>
        </header>

        {/* Centered Coming Soon Content */}
        <div className="coming-soon-wrapper">
          <div className="coming-soon-card hover-lift">
            
            <div className="icon-glow-ring">
              <Rocket size={48} className="floating-rocket text-blue" />
            </div>
            
            <h1 className="cs-title">Coming Soon</h1>
            <p className="cs-subtitle">
              We are working hard to build the ultimate <strong>{pageName}</strong> experience. 
              <br/>Stay tuned for our next major update!
            </p>

            <div className="cs-progress-bar">
              <div className="cs-progress-fill"></div>
            </div>
            <span className="cs-status-text">Development in progress... 85%</span>

            <Link to="/dashboard" className="btn-solid-blue cs-back-btn">
              <ArrowLeft size={18} /> Return to Dashboard
            </Link>
            
          </div>
        </div>

      </main>
    </div>
  );
};

export default ComingSoon;