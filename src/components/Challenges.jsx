import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Challenges.css'; 
import { 
  Home, BookOpen, FileText, Trophy, Target, Activity, 
  Search, Bell, ChevronDown, Zap, Clock, Star, 
  Swords, Gift, CheckCircle2, Circle
} from 'lucide-react';

const activeChallenges = [
  {
    id: 1,
    title: "7-Day Vocabulary Streak",
    subject: "English",
    description: "Learn and practice 10 new words every day for a week.",
    xp: 500,
    progress: 70, // percentage
    timeLeft: "2 Days Left",
    color: "blue"
  },
  {
    id: 2,
    title: "Calculus Speed Run",
    subject: "Maths",
    description: "Solve 50 integration problems in under 30 minutes.",
    xp: 1200,
    progress: 20,
    timeLeft: "5 Hours Left",
    color: "green"
  },
  {
    id: 3,
    title: "Syllogism Master",
    subject: "Aptitude",
    description: "Achieve 100% accuracy in the advanced logic module.",
    xp: 800,
    progress: 0,
    timeLeft: "Ends Tomorrow",
    color: "orange"
  }
];

const dailyQuests = [
  { id: 1, task: "Complete 1 English Lesson", xp: 50, done: true },
  { id: 2, task: "Score >80% in any Quiz", xp: 100, done: true },
  { id: 3, task: "Practice speaking for 5 mins", xp: 75, done: false },
  { id: 4, task: "Challenge a friend in Arena", xp: 150, done: false }
];

const Challenges = () => {
  const [quests, setQuests] = useState(dailyQuests);

  const toggleQuest = (id) => {
    setQuests(quests.map(q => q.id === id ? { ...q, done: !q.done } : q));
  };

  const completedQuests = quests.filter(q => q.done).length;

  return (
    <div className="layout-base">
      
      {/* --- Standard Sidebar --- */}
      <aside className="sidebar-base">
        <Link to="/" className="logo-base" style={{textDecoration: "none"}}>Go<span className="text-green">Gnius</span></Link>
        <nav className="nav-base">
          <Link to="/dashboard" className="nav-item-base"><Home size={18} /> Dashboard</Link>
          <Link to="/learning" className="nav-item-base"><BookOpen size={18} /> My Learning</Link>
          <Link to="/assignments" className="nav-item-base"><FileText size={18} /> Assignments</Link>
          <Link to="/leaderboard" className="nav-item-base"><Trophy size={18} /> Leaderboard</Link>
          <Link to="/challenges" className="nav-item-base active"><Target size={18} /> Challenges</Link>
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
        
        {/* Standard Header */}
        <header className="header-base">
          <div className="search-base">
            <Search size={16} className="text-gray" />
            <input type="text" placeholder="Search challenges, tournaments..." />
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

        {/* Challenges Body */}
        <div className="chal-body">
          
          {/* Header Row */}
          <div className="chal-header-row">
            <div className="chal-title-info">
              <h2>Challenges & Quests 🎯</h2>
              <p>Push your limits, earn XP, and unlock exclusive rewards.</p>
            </div>
            
            <div className="header-stats">
              <div className="stat-pill hover-lift">
                <Target size={16} color="#2563eb" />
                <div className="pill-text"><strong>3</strong><span>Active Events</span></div>
              </div>
              <div className="stat-pill hover-lift">
                <Star size={16} color="#eab308" />
                <div className="pill-text"><strong>2,500</strong><span>XP Pool Available</span></div>
              </div>
            </div>
          </div>

          <div className="chal-content-grid">
            
            {/* Left Column: Active Challenges & Arena */}
            <div className="chal-main-col">
              
              <h3 className="section-subtitle">Active Global Challenges</h3>
              <div className="active-chal-list">
                {activeChallenges.map((chal) => (
                  <div key={chal.id} className={`chal-card hover-lift border-${chal.color}`}>
                    <div className="chal-card-top">
                      <span className={`chal-tag bg-${chal.color}`}>{chal.subject}</span>
                      <span className="chal-time"><Clock size={14}/> {chal.timeLeft}</span>
                    </div>
                    
                    <h3 className="chal-title">{chal.title}</h3>
                    <p className="chal-desc">{chal.description}</p>
                    
                    <div className="chal-progress-area">
                      <div className="chal-p-labels">
                        <span>Progress</span>
                        <strong>{chal.progress}%</strong>
                      </div>
                      <div className="chal-p-track">
                        <div className={`chal-p-fill fill-${chal.color}`} style={{width: `${chal.progress}%`}}></div>
                      </div>
                    </div>
                    
                    <div className="chal-card-bottom">
                      <div className="chal-reward">
                        <Star size={16} className="text-gold" />
                        <span><strong>{chal.xp}</strong> XP</span>
                      </div>
                      <button className="btn-chal-action">Continue</button>
                    </div>
                  </div>
                ))}
              </div>

              {/* PvP Arena Section */}
              <div className="arena-card hover-lift">
                <div className="arena-content">
                  <span className="arena-badge">Beta Feature</span>
                  <h2>1v1 Academic Arena ⚔️</h2>
                  <p>Challenge a classmate to a live 5-minute rapid-fire math or grammar duel. Winner takes all the XP!</p>
                  <div className="arena-actions">
                    <button className="btn-solid-dark"><Swords size={16}/> Find an Opponent</button>
                    <button className="btn-outline-dark">Challenge a Friend</button>
                  </div>
                </div>
                <div className="arena-graphic">
                  <div className="versus-circle">VS</div>
                </div>
              </div>

            </div>

            {/* Right Column: Daily Quests & Rewards */}
            <div className="chal-side-col">
              
              {/* Daily Quests Card */}
              <div className="chal-side-card">
                <div className="side-card-header">
                  <h3>Daily Quests</h3>
                  <span className="quest-count">{completedQuests}/{quests.length}</span>
                </div>
                
                <div className="quest-list">
                  {quests.map((quest) => (
                    <div 
                      key={quest.id} 
                      className={`quest-item ${quest.done ? 'completed' : ''}`}
                      onClick={() => toggleQuest(quest.id)}
                    >
                      <div className="quest-check">
                        {quest.done ? <CheckCircle2 size={20} className="text-green"/> : <Circle size={20} className="text-gray"/>}
                      </div>
                      <div className="quest-info">
                        <span className="q-task">{quest.task}</span>
                        <span className="q-xp">+{quest.xp} XP</span>
                      </div>
                    </div>
                  ))}
                </div>

                <button className={`btn-claim-reward ${completedQuests === quests.length ? 'ready' : ''}`}>
                  <Gift size={16}/> {completedQuests === quests.length ? "Claim Daily Chest!" : "Complete quests to unlock"}
                </button>
              </div>

              {/* Upcoming Event Card */}
              <div className="chal-side-card bg-gradient-mesh">
                <div className="upcoming-badge">Starts in 3 Days</div>
                <h3 className="text-white mt-2">National Aptitude Olympiad</h3>
                <p className="text-white opacity-80 text-sm mt-1 mb-4">Compete with top students across the country in this ultimate test of logic.</p>
                <button className="btn-register w-100">Register Now</button>
              </div>

            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default Challenges;