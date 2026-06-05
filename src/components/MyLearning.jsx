import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './MyLearning.css';
import { 
  Home, BookOpen, FileText, Trophy, Target, Activity, 
  Search, Bell, ChevronDown, Flame, Award, Calculator, Lightbulb, Zap, Map
} from 'lucide-react';

const MyLearning = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const res = await fetch('https://gognius.onrender.com/api/profile', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchUser();
  }, []);
  return (
    <div className="layout-base">
      
      {/* --- Unified Sidebar --- */}
      <aside className="sidebar-base">
        <Link to="/" className="logo-base" style={{textDecoration: "none"}}>Go<span className="text-green">Gnius</span></Link>
        <nav className="nav-base">
          <Link to="/dashboard" className="nav-item-base"><Home size={18} /> Dashboard</Link>
          <Link to="/learning" className="nav-item-base active"><BookOpen size={18} /> My Learning</Link>
          <Link to="/assignments" className="nav-item-base"><FileText size={18} /> Assignments</Link>
          <Link to="/leaderboard" className="nav-item-base"><Trophy size={18} /> Leaderboard</Link>
          <Link to="/challenges" className="nav-item-base"><Target size={18} /> Challenges</Link>
          <Link to="/performance" className="nav-item-base"><Activity size={18} /> Performance</Link>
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
        
        {/* Unified Header */}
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

        {/* My Learning Body */}
        <div className="learn-body">
          
          <div className="learn-header-row">
            <div className="learn-title-info">
              <h2>My Learning Hub 🧠</h2>
              <p>Pick up exactly where you left off across your active modules.</p>
            </div>
            <div className="header-stats">
              <div className="stat-pill hover-lift">
                <Flame size={16} color="#059669" />
                <div className="pill-text"><strong>{user ? user.streak : 0}</strong><span>Day Streak</span></div>
              </div>
              <div className="stat-pill hover-lift">
                <Award size={16} color="#059669" />
                <div className="pill-text"><strong>{user ? user.englishPhase : "Beginner"}</strong><span>Current Batch</span></div>
              </div>
            </div>
          </div>

          {/* 3 Focused Course Cards */}
          <div className="learn-cards-grid">
            
            {/* English Course */}
            <div className="l-card hover-lift">
              <div className="l-card-top">
                <div className="course-icon-wrap english-bg">
                  <BookOpen size={24} color="white"/>
                </div>
                <span className="tag-lang english-theme">Languages</span>
              </div>
              <div className="l-card-info">
                <h3>Advanced English</h3>
                <p>Next Module: Present Perfect Tense & Vocabulary</p>
              </div>
              <div className="l-card-progress">
                <div className="p-bar"><div className="p-fill english-bg" style={{width: `${user && user.totalXP > 0 ? Math.min(user.totalXP/10, 100) : 0}%`}}></div></div>
                <span>{user && user.totalXP > 0 ? Math.min(Math.floor(user.totalXP/10), 100) : 0}%</span>
              </div>
              <div className="l-card-actions">
                <Link to="/roadmap/english" className="btn-outline"><Map size={14} /> View Roadmap</Link>
                <Link to="/practice/english" className="btn-solid english-bg text-white">Continue &rarr;</Link>
              </div>
            </div>

            {/* Maths Course */}
            <div className="l-card hover-lift">
              <div className="l-card-top">
                <div className="course-icon-wrap maths-bg">
                  <Calculator size={24} color="white"/>
                </div>
                <span className="tag-lang maths-theme">Academics</span>
              </div>
              <div className="l-card-info">
                <h3>Foundations of Maths</h3>
                <p>Next Module: Introduction to Calculus & Limits</p>
              </div>
              <div className="l-card-progress">
                <div className="p-bar"><div className="p-fill maths-bg" style={{width: `${user && user.totalXP > 0 ? Math.min(user.totalXP/10, 100) : 0}%`}}></div></div>
                <span>{user && user.totalXP > 0 ? Math.min(Math.floor(user.totalXP/10), 100) : 0}%</span>
              </div>
              <div className="l-card-actions">
                <Link to="/roadmap/maths" className="btn-outline"><Map size={14} /> View Roadmap</Link>
                <Link to="/roadmap/maths" className="btn-solid maths-bg text-white">Continue &rarr;</Link>
              </div>
            </div>

            {/* Aptitude Course */}
            <div className="l-card hover-lift">
              <div className="l-card-top">
                <div className="course-icon-wrap apt-bg">
                  <Lightbulb size={24} color="white"/>
                </div>
                <span className="tag-lang apt-theme">Competitive</span>
              </div>
              <div className="l-card-info">
                <h3>Logical Aptitude</h3>
                <p>Next Module: Syllogisms & Pattern Recognition</p>
              </div>
              <div className="l-card-progress">
                <div className="p-bar"><div className="p-fill apt-bg" style={{width: `${user && user.totalXP > 0 ? Math.min(user.totalXP/10, 100) : 0}%`}}></div></div>
                <span>{user && user.totalXP > 0 ? Math.min(Math.floor(user.totalXP/10), 100) : 0}%</span>
              </div>
              <div className="l-card-actions">
                <Link to="/roadmap/aptitude" className="btn-outline"><Map size={14} /> View Roadmap</Link>
                <Link to="/roadmap/aptitude" className="btn-solid apt-bg text-white">Continue &rarr;</Link>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default MyLearning;