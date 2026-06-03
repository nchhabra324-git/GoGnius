import React from 'react';
import { Link } from 'react-router-dom';
import './Performance.css'; 
import { 
  Home, BookOpen, FileText, Trophy, Target, Activity, 
  Search, Bell, ChevronDown, Zap, Download, Clock, 
  TrendingUp, Brain, CheckCircle2, AlertTriangle, ChevronRight, BarChart3
} from 'lucide-react';

// Mock Data for Analytics
const activityData = [
  { day: 'Mon', hours: 2.5 },
  { day: 'Tue', hours: 3.8 },
  { day: 'Wed', hours: 1.5 },
  { day: 'Thu', hours: 4.2 },
  { day: 'Fri', hours: 2.0 },
  { day: 'Sat', hours: 5.5 },
  { day: 'Sun', hours: 3.0 },
];
const maxHours = Math.max(...activityData.map(d => d.hours));

const subjectMastery = [
  { subject: 'Advanced English', progress: 78, color: 'blue' },
  { subject: 'Foundations of Maths', progress: 62, color: 'green' },
  { subject: 'Logical Aptitude', progress: 45, color: 'orange' },
];

const recentAssessments = [
  { id: 1, title: 'Calculus Quiz 3', date: 'Today', score: 92, status: 'excellent' },
  { id: 2, title: 'Grammar: Tenses', date: 'Yesterday', score: 85, status: 'good' },
  { id: 3, title: 'Syllogisms Test', date: 'Oct 12', score: 68, status: 'average' },
  { id: 4, title: 'Reading Comprehension', date: 'Oct 10', score: 95, status: 'excellent' },
];

const Performance = () => {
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
          <Link to="/challenges" className="nav-item-base"><Target size={18} /> Challenges</Link>
          <Link to="/performance" className="nav-item-base active"><Activity size={18} /> Performance</Link>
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
            <input type="text" placeholder="Search analytics, reports..." />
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

        {/* Performance Body */}
        <div className="perf-body">
          
          {/* Header Row */}
          <div className="perf-header-row">
            <div className="perf-title-info">
              <h2>Performance Analytics 📊</h2>
              <p>Track your progress, identify strengths, and target areas for improvement.</p>
            </div>
            <button className="btn-download-report">
              <Download size={16} /> Export Full Report
            </button>
          </div>

          {/* Top KPI Cards */}
          <div className="perf-kpi-grid">
            <div className="kpi-card hover-lift">
              <div className="kpi-icon-wrap bg-blue-light"><Target size={20} className="text-blue"/></div>
              <div className="kpi-info">
                <span>Average Accuracy</span>
                <strong>88.5%</strong>
                <p className="trend-up"><TrendingUp size={12}/> +2.4% this week</p>
              </div>
            </div>
            <div className="kpi-card hover-lift">
              <div className="kpi-icon-wrap bg-green-light"><Clock size={20} className="text-green"/></div>
              <div className="kpi-info">
                <span>Total Study Time</span>
                <strong>42.5 hrs</strong>
                <p className="trend-up"><TrendingUp size={12}/> +5 hrs this week</p>
              </div>
            </div>
            <div className="kpi-card hover-lift">
              <div className="kpi-icon-wrap bg-orange-light"><FileText size={20} className="text-orange"/></div>
              <div className="kpi-info">
                <span>Assessments Taken</span>
                <strong>24</strong>
                <p className="trend-neutral">Consistent pace</p>
              </div>
            </div>
            <div className="kpi-card hover-lift">
              <div className="kpi-icon-wrap bg-purple-light"><Trophy size={20} className="text-purple"/></div>
              <div className="kpi-info">
                <span>Global Percentile</span>
                <strong>Top 5%</strong>
                <p className="trend-up"><TrendingUp size={12}/> Up from 8%</p>
              </div>
            </div>
          </div>

          {/* Middle Charts Row */}
          <div className="perf-charts-row">
            
            {/* Activity Bar Chart */}
            <div className="perf-chart-card flex-2 hover-lift">
              <div className="card-header">
                <h3><BarChart3 size={16} className="text-gray"/> Learning Activity (Last 7 Days)</h3>
                <select className="perf-dropdown"><option>This Week</option><option>Last Month</option></select>
              </div>
              <div className="bar-chart-container">
                <div className="chart-y-axis">
                  <span>6h</span><span>4h</span><span>2h</span><span>0h</span>
                </div>
                <div className="chart-bars">
                  {activityData.map((data, index) => {
                    const heightPercent = (data.hours / 6) * 100; // Hardcoded max of 6h for visual scale
                    return (
                      <div key={index} className="bar-col">
                        <div className="bar-wrapper">
                          <div className="bar-fill" style={{ height: `${heightPercent}%` }}>
                            <div className="bar-tooltip">{data.hours} hrs</div>
                          </div>
                        </div>
                        <span className="bar-label">{data.day}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Subject Mastery Radial / Bars */}
            <div className="perf-chart-card flex-1 hover-lift">
              <div className="card-header">
                <h3><Brain size={16} className="text-gray"/> Subject Mastery</h3>
              </div>
              <div className="mastery-list">
                {subjectMastery.map((sub, idx) => (
                  <div key={idx} className="mastery-item">
                    <div className="m-info">
                      <span className="m-name">{sub.subject}</span>
                      <strong className={`text-${sub.color}`}>{sub.progress}%</strong>
                    </div>
                    <div className="m-track">
                      <div className={`m-fill bg-${sub.color}`} style={{width: `${sub.progress}%`}}></div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="btn-text-link mt-auto">View detailed syllabus breakdown <ChevronRight size={14}/></button>
            </div>
          </div>

          {/* Bottom Insights Row */}
          <div className="perf-charts-row">
            
            {/* AI Insights Panel */}
            <div className="perf-chart-card flex-1 hover-lift bg-insight">
              <div className="card-header border-none">
                <h3 className="text-dark"><Zap size={16} className="text-orange"/> AI Insights & Recommendations</h3>
              </div>
              <div className="insights-content">
                <div className="insight-box positive">
                  <CheckCircle2 size={20} className="text-green flex-shrink-0 mt-1"/>
                  <div>
                    <h4>Strong in Calculus</h4>
                    <p>Your accuracy in Integration & Limits is in the 92nd percentile. Keep it up!</p>
                  </div>
                </div>
                <div className="insight-box warning">
                  <AlertTriangle size={20} className="text-orange flex-shrink-0 mt-1"/>
                  <div>
                    <h4>Review Needed: Syllogisms</h4>
                    <p>You missed 3 questions on your last Aptitude test regarding Syllogisms. Recommend retaking Module 4.</p>
                  </div>
                </div>
                <button className="btn-solid-dark w-100 mt-2">Generate Custom Practice Test</button>
              </div>
            </div>

            {/* Recent Assessments */}
            <div className="perf-chart-card flex-1 hover-lift">
              <div className="card-header">
                <h3>Recent Assessment Scores</h3>
                <Link to="/assignments" className="text-sm-link">View All</Link>
              </div>
              <div className="recent-tests-list">
                {recentAssessments.map((test) => (
                  <div key={test.id} className="test-row">
                    <div className="test-info">
                      <h4>{test.title}</h4>
                      <span>{test.date}</span>
                    </div>
                    <div className={`score-badge ${test.status}`}>
                      {test.score}%
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
};

export default Performance;