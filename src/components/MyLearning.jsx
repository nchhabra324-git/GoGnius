import React from 'react';
import { Link } from 'react-router-dom';
import './MyLearning.css';
import { 
  Home, BookOpen, FileText, Trophy, Target, Activity, 
  Search, Bell, ChevronDown, Flame, Award, Calculator, Lightbulb, Zap, Map
} from 'lucide-react';

const MyLearning = () => {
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
            <div className="profile-btn-base">
              <div className="avatar-img-base"></div>
              <span>Swayam</span>
              <ChevronDown size={14} className="text-gray"/>
            </div>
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
                <div className="pill-text"><strong>12</strong><span>Day Streak</span></div>
              </div>
              <div className="stat-pill hover-lift">
                <Award size={16} color="#059669" />
                <div className="pill-text"><strong>Advanced</strong><span>Current Batch</span></div>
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
                <div className="p-bar"><div className="p-fill english-bg" style={{width: '45%'}}></div></div>
                <span>45%</span>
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
                <div className="p-bar"><div className="p-fill maths-bg" style={{width: '60%'}}></div></div>
                <span>60%</span>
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
                <div className="p-bar"><div className="p-fill apt-bg" style={{width: '30%'}}></div></div>
                <span>30%</span>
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