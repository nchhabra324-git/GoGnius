import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Assignments.css'; 
import { 
  Home, BookOpen, FileText, Trophy, Target, Activity, 
  Search, Bell, ChevronDown, Zap, Clock, CheckCircle2, 
  AlertCircle, PlayCircle, Calculator, Lightbulb, PenTool
} from 'lucide-react';

const assignmentsData = [
  {
    id: 1,
    subject: "English",
    title: "Descriptive Essay: Global Warming",
    topic: "Writing Skills",
    dueDate: "Today, 11:59 PM",
    status: "urgent",
    score: null,
    icon: <PenTool size={18} color="white" />
  },
  {
    id: 2,
    subject: "Maths",
    title: "Calculus: Limits & Derivatives",
    topic: "Advanced Maths",
    dueDate: "Tomorrow, 10:00 AM",
    status: "pending",
    score: null,
    icon: <Calculator size={18} color="white" />
  },
  {
    id: 3,
    subject: "Aptitude",
    title: "Logical Reasoning: Syllogisms",
    topic: "Verbal Reasoning",
    dueDate: "Oct 15, 2026",
    status: "pending",
    score: null,
    icon: <Lightbulb size={18} color="white" />
  },
  {
    id: 4,
    subject: "English",
    title: "Reading Comprehension Analysis",
    topic: "Advanced English",
    dueDate: "Submitted 2 days ago",
    status: "submitted",
    score: null,
    icon: <BookOpen size={18} color="white" />
  },
  {
    id: 5,
    subject: "Maths",
    title: "Vedic Maths: Speed Multiplication",
    topic: "Calculation Speed",
    dueDate: "Graded",
    status: "graded",
    score: "95/100",
    icon: <Calculator size={18} color="white" />
  },
  {
    id: 6,
    subject: "Aptitude",
    title: "Data Interpretation: Pie Charts",
    topic: "Data Analysis",
    dueDate: "Graded",
    status: "graded",
    score: "88/100",
    icon: <Lightbulb size={18} color="white" />
  },
  {
    id: 7,
    subject: "English",
    title: "Conditionals Worksheet",
    topic: "Grammar Rules",
    dueDate: "Overdue",
    status: "overdue",
    score: null,
    icon: <BookOpen size={18} color="white" />
  }
];

const Assignments = () => {
  const [activeTab, setActiveTab] = useState('All');

  // Filter logic
  const filteredAssignments = assignmentsData.filter(assignment => {
    if (activeTab === 'All') return true;
    return assignment.subject === activeTab;
  });

  // Calculate quick stats
  const pendingCount = assignmentsData.filter(a => a.status === 'pending' || a.status === 'urgent').length;
  const gradedCount = assignmentsData.filter(a => a.status === 'graded').length;

  return (
    <div className="layout-base">
      
      {/* --- Standard Sidebar --- */}
      <aside className="sidebar-base">
        <Link to="/" className="logo-base" style={{textDecoration: "none"}}>Go<span className="text-green">Gnius</span></Link>
        <nav className="nav-base">
          <Link to="/dashboard" className="nav-item-base"><Home size={18} /> Dashboard</Link>
          <Link to="/learning" className="nav-item-base"><BookOpen size={18} /> My Learning</Link>
          <Link to="/assignments" className="nav-item-base active"><FileText size={18} /> Assignments</Link>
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
        
        {/* Standard Header */}
        <header className="header-base">
          <div className="search-base">
            <Search size={16} className="text-gray" />
            <input type="text" placeholder="Search for assignments, tests..." />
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

        {/* Assignments Body (Internal Scroll) */}
        <div className="assign-page-body">
          
          {/* Header & Stats Row */}
          <div className="assign-header-row">
            <div className="assign-title-info">
              <h2>My Assignments 📝</h2>
              <p>Track your pending tasks, deadlines, and recent grades.</p>
            </div>
            
            <div className="header-stats">
              <div className="stat-pill hover-lift">
                <Clock size={16} color="#d97706" />
                <div className="pill-text"><strong>{pendingCount}</strong><span>Pending Tasks</span></div>
              </div>
              <div className="stat-pill hover-lift">
                <CheckCircle2 size={16} color="#059669" />
                <div className="pill-text"><strong>{gradedCount}</strong><span>Recently Graded</span></div>
              </div>
            </div>
          </div>

          {/* Filtering Tabs */}
          <div className="assign-tabs">
            {['All', 'English', 'Maths', 'Aptitude'].map(tab => (
              <button 
                key={tab}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Assignments Grid */}
          <div className="assign-cards-grid">
            {filteredAssignments.map((task) => {
              
              // Dynamic coloring based on Subject
              let bgClass = "";
              if (task.subject === "English") bgClass = "english-bg";
              else if (task.subject === "Maths") bgClass = "maths-bg";
              else if (task.subject === "Aptitude") bgClass = "apt-bg";

              // Dynamic Status Badge
              let badgeClass = "badge-default";
              let badgeIcon = <Clock size={12} />;
              let badgeText = task.status;

              if (task.status === "urgent") { badgeClass = "badge-urgent"; badgeIcon = <AlertCircle size={12} />; badgeText = "Due Soon"; }
              else if (task.status === "overdue") { badgeClass = "badge-overdue"; badgeIcon = <AlertCircle size={12} />; badgeText = "Overdue"; }
              else if (task.status === "pending") { badgeClass = "badge-pending"; badgeText = "Pending"; }
              else if (task.status === "submitted") { badgeClass = "badge-submitted"; badgeIcon = <CheckCircle2 size={12} />; badgeText = "Under Review"; }
              else if (task.status === "graded") { badgeClass = "badge-graded"; badgeIcon = <Trophy size={12} />; badgeText = "Graded"; }

              return (
                <div key={task.id} className="a-card hover-lift">
                  
                  {/* Card Header (Icon + Status) */}
                  <div className="a-card-top">
                    <div className={`a-icon-wrap ${bgClass}`}>
                      {task.icon}
                    </div>
                    <div className={`a-status-badge ${badgeClass}`}>
                      {badgeIcon} <span>{badgeText}</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="a-card-body">
                    <span className="a-topic-tag">{task.topic}</span>
                    <h3 className="a-title">{task.title}</h3>
                    <p className="a-due">
                      <Clock size={12} className="meta-icon"/> {task.dueDate}
                    </p>
                  </div>

                  {/* Card Footer (Actions / Score) */}
                  <div className="a-card-footer">
                    {task.status === 'graded' ? (
                      <div className="a-score-display">
                        <span>Final Score</span>
                        <strong>{task.score}</strong>
                      </div>
                    ) : (
                      <button className={`btn-action ${task.status === 'urgent' || task.status === 'overdue' ? 'btn-dark' : 'btn-secondary'}`}>
                        <PlayCircle size={14} /> 
                        {task.status === 'submitted' ? 'View Submission' : 'Start Assignment'}
                      </button>
                    )}
                  </div>
                  
                </div>
              );
            })}
          </div>

        </div>
      </main>
    </div>
  );
};

export default Assignments;