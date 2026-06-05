import React from 'react';
import { Link } from 'react-router-dom';
import './Roadmap.css';
import { 
  Home, BookOpen, FileText, Trophy, Target, Activity, 
  Search, Bell, ChevronDown, Zap, ArrowLeft, CheckCircle2, PlayCircle
} from 'lucide-react';

const mathsData = [
  {
    level: "Beginner",
    color: "#10b981",
    modules: [
      { id: 1, chapter: "Number Foundation", topics: ["Number system", "Place values", "Odd-even numbers", "Positive-negative numbers"] },
      { id: 2, chapter: "Addition Speed Techniques", topics: ["Fast addition tricks", "Left-to-right addition", "Breaking numbers"] },
      { id: 3, chapter: "Subtraction Speed Techniques", topics: ["Complement method", "Mental subtraction shortcuts"] },
      { id: 4, chapter: "Multiplication Basics", topics: ["Fast multiplication tables (1–20)", "Patterns in multiplication"] },
      { id: 5, chapter: "Multiplication Tricks", topics: ["Multiplying by 5, 9, 11, 25, 50, 99"] },
      { id: 6, chapter: "Division Basics", topics: ["Fast division concepts", "Divisibility rules"] },
      { id: 7, chapter: "Squares Fundamentals", topics: ["Squares from 1–30", "Recognizing square patterns"] },
      { id: 8, chapter: "Cube Fundamentals", topics: ["Cubes from 1–20", "Cube recognition"] },
      { id: 9, chapter: "Number Patterns", topics: ["Missing numbers", "Sequences", "Pattern recognition"] },
      { id: 10, chapter: "Finger Maths Techniques", topics: ["Finger multiplication and counting tricks"] },
      { id: 11, chapter: "Doubling & Halving", topics: ["Quick doubling", "Rapid halving methods"] },
      { id: 12, chapter: "Tables Mastery", topics: ["Rapid table memorization techniques"] },
      { id: 13, chapter: "Mental Calculation Practice", topics: ["Basic mental arithmetic drills"] },
      { id: 14, chapter: "Speed Counting", topics: ["Reverse counting", "Skip counting", "Rapid counting"] },
      { id: 15, chapter: "Introduction to Vedic Maths", topics: ["Basic Vedic concepts and sutras"] },
      { id: 16, chapter: "Ekadhikena Purvena Sutra", topics: ["Basic applications"] },
      { id: 17, chapter: "Nikhilam Sutra Basics", topics: ["Complements of 10, 100, 1000"] },
      { id: 18, chapter: "Simple Percentage Tricks", topics: ["Percentages using mental methods"] },
      { id: 19, chapter: "Time-Based Practice", topics: ["Timed quizzes and speed tests"] },
      { id: 20, chapter: "Confidence Building Exercises", topics: ["Real-life quick calculation exercises"] }
    ]
  },
  {
    level: "Intermediate",
    color: "#f59e0b",
    modules: [
      { id: 21, chapter: "Advanced Multiplication", topics: ["2-digit × 2-digit mental multiplication"] },
      { id: 22, chapter: "Cross Multiplication Techniques", topics: ["Vertical and crosswise methods"] },
      { id: 23, chapter: "Advanced Division", topics: ["Rapid division without long division"] },
      { id: 24, chapter: "Squares Mastery", topics: ["Squares till 200 mentally"] },
      { id: 25, chapter: "Cubes Mastery", topics: ["Cubes till 100 mentally"] },
      { id: 26, chapter: "Cube Root Techniques", topics: ["Fast cube root solving"] },
      { id: 27, chapter: "Square Root Techniques", topics: ["Mental square roots"] },
      { id: 28, chapter: "Fraction Simplification", topics: ["Fast fraction calculations"] },
      { id: 29, chapter: "Decimal Speed Maths", topics: ["Rapid decimal operations"] },
      { id: 30, chapter: "Percentage Mastery", topics: ["Advanced percentage tricks"] },
      { id: 31, chapter: "Profit & Loss Fast Maths", topics: ["Mental business calculations"] },
      { id: 32, chapter: "Ratio & Proportion Tricks", topics: ["Fast ratio solving"] },
      { id: 33, chapter: "Average Calculation Tricks", topics: ["Quick average solving"] },
      { id: 34, chapter: "Speed Time Distance Maths", topics: ["Shortcut methods"] },
      { id: 35, chapter: "Time & Work Tricks", topics: ["Rapid work calculations"] },
      { id: 36, chapter: "Algebraic Speed Tricks", topics: ["Fast simplification"] },
      { id: 37, chapter: "Base Method Multiplication", topics: ["Multiplication near bases like 100, 1000"] },
      { id: 38, chapter: "Nikhilam Advanced", topics: ["Advanced complement calculations"] },
      { id: 39, chapter: "Urdhva Tiryagbhyam Sutra", topics: ["Vertical-crosswise multiplication"] },
      { id: 40, chapter: "Mental Equation Solving", topics: ["Fast linear equation solving"] },
      { id: 41, chapter: "Competitive Exam Arithmetic", topics: ["SSC, Banking, CAT tricks"] },
      { id: 42, chapter: "Data Interpretation Speed", topics: ["Quick percentage and ratio analysis"] },
      { id: 43, chapter: "Calendar Tricks", topics: ["Day and date calculations"] },
      { id: 44, chapter: "Clock Maths", topics: ["Time angle tricks"] },
      { id: 45, chapter: "Speed Drills", topics: ["Daily timed calculation battles"] }
    ]
  },
  {
    level: "Advanced",
    color: "#ef4444",
    modules: [
      { id: 46, chapter: "Ultra Fast Multiplication", topics: ["3-digit × 3-digit mental multiplication"] },
      { id: 47, chapter: "Advanced Sutras Mastery", topics: ["Complete Vedic sutras applications"] },
      { id: 48, chapter: "Multi-Step Mental Solving", topics: ["Complex mental arithmetic"] },
      { id: 49, chapter: "Rapid Square Roots", topics: ["Large number square roots"] },
      { id: 50, chapter: "Rapid Cube Roots", topics: ["Advanced cube root methods"] },
      { id: 51, chapter: "High-Speed Division", topics: ["Competitive division methods"] },
      { id: 52, chapter: "Advanced Algebraic Tricks", topics: ["Polynomial simplification"] },
      { id: 53, chapter: "Advanced Percentage Systems", topics: ["Reverse percentages", "Successive percentages"] },
      { id: 54, chapter: "Compound Interest Shortcuts", topics: ["Fast CI calculations"] },
      { id: 55, chapter: "Permutation & Combination Tricks", topics: ["Mental combinatorics"] },
      { id: 56, chapter: "Probability Speed Maths", topics: ["Quick probability solving"] },
      { id: 57, chapter: "Logical Numerical Reasoning", topics: ["Pattern intelligence"] },
      { id: 58, chapter: "Memory Enhancement Maths", topics: ["Numerical memory systems"] },
      { id: 59, chapter: "Abacus + Vedic Integration", topics: ["Hybrid speed maths system"] },
      { id: 60, chapter: "Visualization Techniques", topics: ["Mental number visualization"] },
      { id: 61, chapter: "Speed Optimization Framework", topics: ["Calculation optimization strategies"] },
      { id: 62, chapter: "Olympiad Maths Tricks", topics: ["Advanced competition methods"] },
      { id: 63, chapter: "CAT Quant Mastery", topics: ["High-level aptitude shortcuts"] },
      { id: 64, chapter: "Banking Exam Mastery", topics: ["Rapid arithmetic solving"] },
      { id: 65, chapter: "AI-Based Adaptive Practice", topics: ["Personalized weak-area improvement"] },
      { id: 66, chapter: "Mental Maths Battles", topics: ["Real-time competitive solving"] },
      { id: 67, chapter: "Time Attack Challenges", topics: ["Ultra-fast timed quizzes"] },
      { id: 68, chapter: "Brain Processing Exercises", topics: ["Cognitive speed enhancement"] },
      { id: 69, chapter: "Genius Calculation Systems", topics: ["Advanced mental frameworks"] },
      { id: 70, chapter: "Mastery Certification Test", topics: ["Final speed & accuracy evaluation"] }
    ]
  }
];

const MathsRoadmap = () => {
  return (
    <div className="layout-base">
      
      {/* Sidebar */}
      <aside className="sidebar-base">
        <Link to="/" className="logo-base" style={{textDecoration: "none"}}>
          Go<span className="text-green">Gnius</span>
        </Link>
        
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

      {/* Main Content Area */}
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

        {/* Roadmap Body */}
        <div className="rm-body">
          
          {/* Breadcrumb & Title */}
          <div className="rm-header">
            <Link to="/learning" className="rm-back-link"><ArrowLeft size={16} /> Back to My Learning</Link>
            <div className="rm-title-row">
              <div className="rm-title-info">
                <span className="tag-lang" style={{background: '#d1fae5', color: '#059669'}}>Academics</span>
                <h2>Foundations of Maths Roadmap</h2>
                <p>Follow this structured path from Number Foundations to Olympiad Math Tricks.</p>
              </div>
              <button className="rm-start-btn"><PlayCircle size={18} /> Start Module 1</button>
            </div>
          </div>

          {/* Timeline Container */}
          <div className="rm-timeline-wrapper">
            
            {mathsData.map((stage, sIndex) => (
              <div key={sIndex} className="rm-stage">
                
                {/* Stage Header */}
                <div className="rm-stage-header">
                  <div className="stage-dot" style={{ backgroundColor: stage.color }}></div>
                  <h3 style={{ color: stage.color }}>{stage.level} Phase</h3>
                  <div className="stage-line" style={{ backgroundColor: stage.color }}></div>
                </div>

                {/* Modules Grid */}
                <div className="rm-modules">
                  {stage.modules.map((mod) => (
                    <div key={mod.id} className="rm-module-card hover-lift">
                      <div className="mod-header">
                        <div className="mod-number" style={{ color: stage.color, backgroundColor: `${stage.color}15` }}>
                          Module {mod.id}
                        </div>
                        <CheckCircle2 size={18} color="#cbd5e1" className="mod-check" />
                      </div>
                      <h4 className="mod-title">{mod.chapter}</h4>
                      <div className="mod-topics">
                        {mod.topics.map((topic, tIndex) => (
                          <span key={tIndex} className="mod-topic-tag">{topic}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            ))}

            {/* Final Goal Node */}
            <div className="rm-stage end-stage">
                <div className="rm-stage-header">
                  <div className="stage-dot end-dot"></div>
                  <h3>Maths Mastery Achieved 🏆</h3>
                </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
};

export default MathsRoadmap;