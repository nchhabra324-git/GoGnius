import React from 'react';
import { Link } from 'react-router-dom';
import './ComingSoon.css'; 
import { 
  Home, BookOpen, FileText, Trophy, Target, Activity, 
  Search, Bell, ChevronDown, Zap, Rocket, ArrowLeft
} from 'lucide-react';

const ComingSoon = ({ pageName = "This Feature" }) => {
  return (
    <div className="layout-base">
      
      {/* --- Standard Sidebar --- */}
      <aside className="sidebar-base">
        <Link to="/" className="logo-base" style={{textDecoration: "none"}}>Go<span className="text-green">Gnius</span></Link>
        <nav className="nav-base">
          <Link to="/dashboard" className="nav-item-base"><Home size={18} /> Dashboard</Link>
          <Link to="/learning" className="nav-item-base"><BookOpen size={18} /> My Learning</Link>
          <Link to="/assignments" className={`nav-item-base ${pageName === 'Assignments' ? 'active' : ''}`}><FileText size={18} /> Assignments</Link>
          <Link to="/leaderboard" className={`nav-item-base ${pageName === 'Leaderboard' ? 'active' : ''}`}><Trophy size={18} /> Leaderboard</Link>
          <Link to="/challenges" className={`nav-item-base ${pageName === 'Challenges' ? 'active' : ''}`}><Target size={18} /> Challenges</Link>
          <Link to="/performance" className={`nav-item-base ${pageName === 'Performance' ? 'active' : ''}`}><Activity size={18} /> Performance</Link>
        </nav>
        <div className="premium-base">
          <Zap size={20} color="#059669" className="premium-icon" />
          <h4>Go Premium</h4>
          <p>Unlock elite features and accelerate your learning.</p>
          <button className="btn-upgrade">Upgrade Now</button>
        </div>
      </aside>

      {/* --- Main Content Area --- */}
      <main className="main-base">
        
        {/* Header */}
        <header className="header-base">
          <div className="search-base">
            <Search size={16} className="text-gray" />
            <input type="text" placeholder="Search for courses, skills or topics..." />
          </div>
          <div className="profile-nav-base">
            <Bell size={18} className="text-gray cursor-pointer hover-effect" />
            {(() => {
              const uStr = localStorage.getItem('currentUser');
              const u = uStr ? JSON.parse(uStr) : null;
              return u ? (
                <Link to="/profile" className="profile-btn-base" style={{textDecoration: 'none'}}>
                  {u.photo ? (
                     <img src={u.photo} alt="Profile" className="avatar-img-base" style={{objectFit: 'cover'}} />
                  ) : (
                     <div className="avatar-img-base" style={{background: 'linear-gradient(135deg, #3b82f6, #059669)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold'}}>
                       {u.name.charAt(0).toUpperCase()}
                     </div>
                  )}
                  <span>{u.name.split(' ')[0]}</span>
                  <ChevronDown size={14} className="text-gray"/>
                </Link>
              ) : (
                <Link to="/auth" style={{ background: '#0f172a', color: 'white', padding: '0.5rem 1.2rem', borderRadius: '8px', fontWeight: '600', textDecoration: 'none', fontSize: '0.85rem' }}>
                  Sign In
                </Link>
              );
            })()}
          </div>
        </header>

        {/* Centered Coming Soon Content */}
        <div className="coming-soon-wrapper">
          <div className="coming-soon-card hover-lift">
            
            <div className="icon-glow-ring">
              <Rocket size={48} className="floating-rocket" />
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

            <Link to="/dashboard" className="cs-back-btn">
              <ArrowLeft size={18} /> Return to Dashboard
            </Link>
            
          </div>
        </div>

      </main>
    </div>
  );
};

export default ComingSoon;