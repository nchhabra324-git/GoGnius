import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Leaderboard.css'; 
import { 
  Home, BookOpen, FileText, Trophy, Target, Activity, 
  Search, Bell, ChevronDown, Zap, Medal, TrendingUp, 
  TrendingDown, Minus, Crown
} from 'lucide-react';

const leaderboardData = [
  { id: 1, name: "Elena Rostova", score: 14520, rank: 1, trend: "up", avatar: "https://i.pravatar.cc/150?img=47", level: "Elite" },
  { id: 2, name: "Marcus Chen", score: 13980, rank: 2, trend: "same", avatar: "https://i.pravatar.cc/150?img=12", level: "Elite" },
  { id: 3, name: "Aisha Patel", score: 13450, rank: 3, trend: "up", avatar: "https://i.pravatar.cc/150?img=5", level: "Advanced" },
  { id: 4, name: "David Kim", score: 12800, rank: 4, trend: "down", avatar: "https://i.pravatar.cc/150?img=15", level: "Advanced" },
  { id: 5, name: "Sophie Martin", score: 12450, rank: 5, trend: "up", avatar: "https://i.pravatar.cc/150?img=43", level: "Advanced" },
  { id: 6, name: "Swayam (You)", score: 11900, rank: 6, trend: "up", avatar: "https://i.pravatar.cc/100?img=11", level: "Advanced", isUser: true },
  { id: 7, name: "James Wilson", score: 11200, rank: 7, trend: "down", avatar: "https://i.pravatar.cc/150?img=53", level: "Intermediate" },
  { id: 8, name: "Emma Thompson", score: 10850, rank: 8, trend: "same", avatar: "https://i.pravatar.cc/150?img=41", level: "Intermediate" },
  { id: 9, name: "Lucas Garcia", score: 10100, rank: 9, trend: "up", avatar: "https://i.pravatar.cc/150?img=33", level: "Intermediate" },
  { id: 10, name: "Oliver Smith", score: 9800, rank: 10, trend: "down", avatar: "https://i.pravatar.cc/150?img=60", level: "Intermediate" },
];

const Leaderboard = () => {
  const [activeTab, setActiveTab] = useState('Global');

  // Extract Top 3 for the Podium
  const top3 = leaderboardData.slice(0, 3);
  // Extract the rest for the list
  const restOfList = leaderboardData.slice(3);

  return (
    <div className="layout-base">
      
      {/* --- Standard Sidebar --- */}
      <aside className="sidebar-base">
        <Link to="/" className="logo-base" style={{textDecoration: "none"}}>Go<span className="text-green">Gnius</span></Link>
        <nav className="nav-base">
          <Link to="/dashboard" className="nav-item-base"><Home size={18} /> Dashboard</Link>
          <Link to="/learning" className="nav-item-base"><BookOpen size={18} /> My Learning</Link>
          <Link to="/assignments" className="nav-item-base"><FileText size={18} /> Assignments</Link>
          <Link to="/leaderboard" className="nav-item-base active"><Trophy size={18} /> Leaderboard</Link>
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
        
        {/* Standard Header */}
        <header className="header-base">
          <div className="search-base">
            <Search size={16} className="text-gray" />
            <input type="text" placeholder="Search for users or batches..." />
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

        {/* Leaderboard Body */}
        <div className="lb-body">
          
          {/* Header & Tabs */}
          <div className="lb-header-row">
            <div className="lb-title-info">
              <h2>Hall of Fame 🏆</h2>
              <p>Compete with peers globally or within your current batch.</p>
            </div>
            
            <div className="lb-tabs">
              {['Global', 'My Batch', 'Friends'].map(tab => (
                <button 
                  key={tab}
                  className={`lb-tab-btn ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="lb-content-grid">
            
            {/* Left Col: Podium & List */}
            <div className="lb-main-col">
              
              {/* Top 3 Podium */}
              <div className="lb-podium-container">
                
                {/* Rank 2 (Silver) */}
                <div className="podium-item silver hover-lift">
                  <div className="podium-avatar-wrap">
                    <img src={top3[1].avatar} alt={top3[1].name} />
                    <div className="medal-badge bg-silver">2</div>
                  </div>
                  <h4 className="podium-name">{top3[1].name}</h4>
                  <span className="podium-score">{top3[1].score.toLocaleString()} XP</span>
                </div>

                {/* Rank 1 (Gold) */}
                <div className="podium-item gold hover-lift">
                  <Crown size={28} color="#eab308" className="crown-icon" />
                  <div className="podium-avatar-wrap rank-1">
                    <img src={top3[0].avatar} alt={top3[0].name} />
                    <div className="medal-badge bg-gold">1</div>
                  </div>
                  <h4 className="podium-name">{top3[0].name}</h4>
                  <span className="podium-score">{top3[0].score.toLocaleString()} XP</span>
                </div>

                {/* Rank 3 (Bronze) */}
                <div className="podium-item bronze hover-lift">
                  <div className="podium-avatar-wrap">
                    <img src={top3[2].avatar} alt={top3[2].name} />
                    <div className="medal-badge bg-bronze">3</div>
                  </div>
                  <h4 className="podium-name">{top3[2].name}</h4>
                  <span className="podium-score">{top3[2].score.toLocaleString()} XP</span>
                </div>

              </div>

              {/* Leaderboard List */}
              <div className="lb-list">
                <div className="lb-list-header">
                  <div className="col-rank">Rank</div>
                  <div className="col-user">Student</div>
                  <div className="col-level">Tier</div>
                  <div className="col-score">Total XP</div>
                </div>

                {restOfList.map((user) => (
                  <div key={user.id} className={`lb-list-row hover-lift ${user.isUser ? 'is-current-user' : ''}`}>
                    <div className="col-rank">
                      <span className="rank-num">{user.rank}</span>
                      {user.trend === 'up' && <TrendingUp size={14} className="text-green" />}
                      {user.trend === 'down' && <TrendingDown size={14} className="text-red" />}
                      {user.trend === 'same' && <Minus size={14} className="text-gray" />}
                    </div>
                    
                    <div className="col-user">
                      <img src={user.avatar} alt={user.name} className="list-avatar" />
                      <div className="user-details">
                        <strong>{user.name}</strong>
                        {user.isUser && <span className="you-tag">You</span>}
                      </div>
                    </div>
                    
                    <div className="col-level">
                      <span className={`tier-tag ${user.level.toLowerCase()}`}>{user.level}</span>
                    </div>
                    
                    <div className="col-score">
                      <strong>{user.score.toLocaleString()}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Col: Your Stats Panel */}
            <div className="lb-side-col">
              <div className="lb-side-card">
                <h3>Your Ranking Status</h3>
                
                <div className="user-rank-highlight">
                  <div className="ur-rank">#6</div>
                  <div className="ur-details">
                    <span>Global Rank</span>
                    <strong>Top 5%</strong>
                  </div>
                </div>

                <div className="ur-stats">
                  <div className="ur-stat-row">
                    <span>Current XP</span>
                    <strong>11,900</strong>
                  </div>
                  <div className="ur-stat-row">
                    <span>Next Rank (Rank 5)</span>
                    <strong className="text-orange">12,450 XP</strong>
                  </div>
                  <div className="ur-progress">
                    <div className="ur-p-text"><span>XP to next rank:</span> <strong>550 XP</strong></div>
                    <div className="ur-p-bar"><div className="ur-p-fill" style={{width: '65%'}}></div></div>
                  </div>
                </div>

                <button className="btn-earn-xp"><Target size={16}/> Earn XP Now</button>
              </div>

              <div className="lb-side-card bg-mesh">
                <h3>Weekly Challenge</h3>
                <h2>Complete 5 Assignments</h2>
                <p>Earn a massive 2,000 XP bonus and secure your spot in the Elite Tier.</p>
                <div className="challenge-progress">
                  <span>3 / 5 Completed</span>
                  <div className="c-p-bar"><div className="c-p-fill" style={{width: '60%'}}></div></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default Leaderboard;