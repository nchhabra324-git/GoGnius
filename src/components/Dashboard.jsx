import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';
import {
  Home, BookOpen, MessageSquare, Map, FileText,
  Trophy, Award, Users, Search, Bell, ChevronDown,
  Flame, Zap, Check, PlayCircle, Star, Zap as Fast, Send,
  Target, Activity, Clock, CheckCircle
} from 'lucide-react';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setLoading(false);
          return;
        }
        const res = await fetch('https://gognius.onrender.com/api/profile', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Loading...</div>;
  }

  if (!user) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', background: '#f8fafc', fontFamily: 'Inter, sans-serif' }}>
        <h2 style={{ fontSize: '2rem', color: '#0f172a', marginBottom: '1rem' }}>Access Denied</h2>
        <p style={{ color: '#64748b', marginBottom: '2rem' }}>Please sign in before accessing the Dashboard.</p>
        <Link to="/auth" style={{ background: '#0f172a', color: 'white', padding: '0.8rem 1.5rem', borderRadius: '8px', textDecoration: 'none', fontWeight: '600' }}>
          Go to Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="layout-base">

      {/* Sidebar */}
      <aside className="sidebar-base">
        <Link to="/" className="logo-base" style={{textDecoration: "none"}}>
          Go<span className="text-green">Gnius</span>
        </Link>

        <nav className="nav-base">
          <Link to="/dashboard" className="nav-item-base active"><Home size={18} /> Dashboard</Link>
          <Link to="/learning" className="nav-item-base"><BookOpen size={18} /> My Learning</Link>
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

      {/* Main Column Area */}
      <main className="main-base">

        {/* Top Header */}
        <header className="header-base">
          <div className="search-base">
            <Search size={16} className="text-gray" />
            <input type="text" placeholder="Search for courses, skills or topics..." />
          </div>

          <div className="profile-nav-base" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <Bell size={18} className="text-gray cursor-pointer hover-effect" />
            {user ? (
              <Link to="/profile" className="profile-btn-base" style={{textDecoration: 'none'}}>
                {user.photo ? (
                   <img src={user.photo} alt="Profile" className="avatar-img-base" style={{objectFit: 'cover'}} />
                ) : (
                   <div className="avatar-img-base" style={{background: 'linear-gradient(135deg, #3b82f6, #059669)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold'}}>
                     {user.name.charAt(0).toUpperCase()}
                   </div>
                )}
                <span>{user.name.split(' ')[0]}</span>
              </Link>
            ) : (
              <Link to="/auth" style={{ background: '#0f172a', color: 'white', padding: '0.5rem 1.2rem', borderRadius: '8px', fontWeight: '600', textDecoration: 'none', fontSize: '0.85rem', display: 'flex', alignItems: 'center' }}>
                Sign In
              </Link>
            )}
          </div>
        </header>

        {/* Dashboard Content Grid */}
        <div className="dash-grid">

          {/* LEFT PANE */}
          <div className="dash-left-pane">

            <div className="welcome-text">
              <h2>👋 Welcome back, {user ? user.name.split(' ')[0] : 'Guest'}!</h2>
              <p>Ready to continue your development journey?</p>
            </div>

            {/* Row 1: Progress & Streak */}
            <div className="row-split">
              {/* Learning Progress */}
              <div className="dash-card flex-2">
                <div className="card-header-flex">
                  <h3>Learning Progress</h3>
                  <Link to="/performance" className="text-link">View Performance &rarr;</Link>
                </div>
                <div className="progress-content">
                  <div className="donut-chart">
                    <svg viewBox="0 0 36 36" className="circular-chart green">
                      <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      <path className="circle" strokeDasharray={`${Math.min(user.totalXP / 10, 100)}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    </svg>
                    <div className="donut-text">
                      <strong>{Math.min(Math.floor(user.totalXP / 10), 100)}%</strong>
                      <span>Overall Progress</span>
                    </div>
                  </div>
                  <div className="progress-bars">
                    <div className="bar-row">
                      <div className="bar-labels"><span>Total XP</span><span>{user.totalXP}</span></div>
                      <div className="bar-track"><div className="bar-fill" style={{ width: `${Math.min(user.totalXP / 10, 100)}%` }}></div></div>
                    </div>
                    <div className="bar-row">
                      <div className="bar-labels"><span>Modules Completed</span><span>{user.totalXP > 0 ? Math.floor(user.totalXP / 50) : 0}</span></div>
                      <div className="bar-track"><div className="bar-fill" style={{ width: `${user.totalXP > 0 ? Math.min((user.totalXP / 50) * 10, 100) : 0}%` }}></div></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Current Streak */}
              <div className="dash-card flex-1 streak-card">
                <div className="card-header-flex">
                  <h3>Current Streak</h3>
                  <Flame size={16} color="#f97316" />
                </div>
                <div className="streak-stats">
                  <h2>{user.streak} <span>Days</span></h2>
                  <p>{user.streak > 0 ? "Keep it up! You're on fire." : "Start learning today to build your streak!"}</p>
                </div>

              </div>
            </div>

            {/* Row 2: Skills & Achievements */}
            <div className="row-split">
              {/* Skills Overview -> EXACTLY 3 SKILLS */}
              <div className="dash-card flex-2">
                <div className="card-header-flex">
                  <h3>Skills Overview</h3>
                  <Link to="/learning" className="text-link">Go to Learning &rarr;</Link>
                </div>
                <div className="skills-circles">
                  <div className="skill-item">
                    <div className="ring-container">
                      <svg viewBox="0 0 36 36" className="circular-chart green"><path className="circle-bg" d="M18 2 a 16 16 0 0 1 0 32 a 16 16 0 0 1 0 -32" /><path className="circle" strokeDasharray={user.englishPhase === 'Beginner' ? "10, 100" : "85, 100"} d="M18 2 a 16 16 0 0 1 0 32 a 16 16 0 0 1 0 -32" /></svg>
                      <span className="val">{user.englishPhase === 'Beginner' ? "0%" : "85%"}</span>
                    </div>
                    <div className="skill-label"><strong>English</strong><span>{user.englishPhase}</span></div>
                  </div>

                  <div className="skill-item">
                    <div className="ring-container">
                      <svg viewBox="0 0 36 36" className="circular-chart green"><path className="circle-bg" d="M18 2 a 16 16 0 0 1 0 32 a 16 16 0 0 1 0 -32" /><path className="circle" strokeDasharray={user.mathsPhase === 'Beginner' ? "10, 100" : "75, 100"} d="M18 2 a 16 16 0 0 1 0 32 a 16 16 0 0 1 0 -32" /></svg>
                      <span className="val">{user.mathsPhase === 'Beginner' ? "0%" : "75%"}</span>
                    </div>
                    <div className="skill-label"><strong>Maths</strong><span>{user.mathsPhase}</span></div>
                  </div>

                  <div className="skill-item">
                    <div className="ring-container">
                      <svg viewBox="0 0 36 36" className="circular-chart green"><path className="circle-bg" d="M18 2 a 16 16 0 0 1 0 32 a 16 16 0 0 1 0 -32" /><path className="circle" strokeDasharray={user.aptitudePhase === 'Beginner' ? "10, 100" : "65, 100"} d="M18 2 a 16 16 0 0 1 0 32 a 16 16 0 0 1 0 -32" /></svg>
                      <span className="val">{user.aptitudePhase === 'Beginner' ? "0%" : "65%"}</span>
                    </div>
                    <div className="skill-label"><strong>Aptitude</strong><span>{user.aptitudePhase}</span></div>
                  </div>
                </div>
              </div>

              {/* Achievements */}
              <div className="dash-card flex-1">
                <div className="card-header-flex">
                  <h3>Recent Achievements</h3>
                  <Link to="/leaderboard" className="text-link">View Leaderboard &rarr;</Link>
                </div>
                <div className="achievements-list">
                  {user.totalXP > 0 ? (
                    <>
                      <div className="ach-item">
                        <div className="ach-icon bg-orange"><Star size={12} color="white" /></div>
                        <div className="ach-text"><strong>First Steps</strong><span>Earned your first XP</span></div>
                        <div className="ach-time">Recently</div>
                      </div>
                    </>
                  ) : (
                    <div className="text-gray" style={{fontSize: '0.9rem', padding: '1rem'}}>
                      Complete your first module to earn achievements!
                    </div>
                  )}
                </div>
              </div>
            </div>



          </div>

          {/* RIGHT PANE: AI Tutor */}
          <div className="dash-right-pane">
            <div className="dash-card ai-tutor-card full-height-card">
              <div className="ai-header">
                <h3>AI Tutor</h3>
                <span className="status-online"><span className="dot"></span> Online</span>
              </div>

              <div className="ai-chat-area">
                <div className="chat-bubble">
                  Hi {user ? user.name.split(' ')[0] : 'Learner'}! 👋<br />Ready to optimize your math skills or practice english grammar today?
                </div>

                {/* PROPERLY CONTAINED SCALED ROBOT */}
                <div className="mini-robot-wrapper">
                  <div className="robot-scale-container">
                    <div className="css-robot">
                      <div className="robot-arm left"></div>
                      <div className="robot-head">
                        <div className="robot-face">
                          <div className="robot-eye left"></div>
                          <div className="robot-eye right"></div>
                        </div>
                      </div>
                      <div className="robot-body">
                        <div className="robot-core"><span className="core-text">G</span></div>
                      </div>
                      <div className="robot-arm right"></div>
                    </div>
                    <div className="robot-base"></div>
                  </div>
                </div>
              </div>

              <div className="ai-suggestions">
                <p className="suggest-title">Suggested prompts:</p>
                <button className="suggest-btn"><MessageSquare size={14} /> Quiz me on Algebra</button>
                <button className="suggest-btn"><Check size={14} /> Check my English essay</button>
                <button className="suggest-btn"><PlayCircle size={14} /> Give me a logic puzzle</button>
              </div>

              <div className="ai-input glass-input">
                <input type="text" placeholder="Type message..." />
                <button className="send-btn"><Send size={14} color="#059669" /></button>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Dashboard;