import React from 'react';
import { Link } from 'react-router-dom';
import './Roadmap.css';
import { 
  Home, BookOpen, FileText, Trophy, Target, Activity, 
  Search, Bell, ChevronDown, Zap, ArrowLeft, CheckCircle2, PlayCircle
} from 'lucide-react';

const aptitudeData = [
  {
    level: "Beginner",
    color: "#10b981",
    modules: [
      { id: 1, chapter: "Number System", topics: ["Number classification", "Place value", "Divisibility rules", "Factors & multiples", "Prime numbers", "HCF & LCM", "Remainder basics", "Cyclicity", "Unit digits", "Base systems", "Surds & indices"] },
      { id: 2, chapter: "Square & Cube Roots", topics: ["Concept of roots", "Prime factorization", "Long division method", "Roots of decimals", "Cube root shortcuts", "Estimation techniques", "Applications"] },
      { id: 3, chapter: "Simplification & Approx.", topics: ["BODMAS", "Fractions", "Decimals", "Percentage operations", "Surds simplification", "Algebraic simplification", "Rounding", "Fast calculations", "Error bounds"] },
      { id: 4, chapter: "Percentages", topics: ["Conversions", "Increase/decrease", "Successive change", "Population problems", "Consumption problems", "Reverse percentages", "Net change"] },
      { id: 5, chapter: "Ratio and Proportion", topics: ["Fundamentals", "Simplification", "Equivalent ratios", "Comparison", "Continued proportion", "Direct & inverse variation", "Compound ratio", "Applications"] },
      { id: 6, chapter: "Averages", topics: ["Basic averages", "Weighted averages", "Group averages", "Missing values", "Average speed", "Mixture averages", "Replacement concept"] },
      { id: 7, chapter: "Word Problems on Numbers", topics: ["Digit problems", "Number formation", "Consecutive integers", "Remainder conditions", "Sum/product constraints"] },
      { id: 8, chapter: "Problems Based on Ages", topics: ["Linear equation framing", "Ratio-based ages", "Past/future problems", "Family age problems"] }
    ]
  },
  {
    level: "Intermediate",
    color: "#f59e0b",
    modules: [
      { id: 9, chapter: "Profit, Loss & Discount", topics: ["Cost price", "Selling price", "Marked price", "Profit/loss %", "Discounts", "Successive discounts", "False weights", "Stock problems"] },
      { id: 10, chapter: "Simple Interest", topics: ["Interest fundamentals", "Formula applications", "Rate-time-principal relation", "Finding missing variables", "Word problems"] },
      { id: 11, chapter: "Compound Interest", topics: ["Compounding intervals", "CI vs SI", "Growth & depreciation", "Installment problems", "Population growth"] },
      { id: 12, chapter: "Partnership", topics: ["Capital-time relationship", "Profit sharing", "Working vs sleeping partner", "Changing investments", "Salary/bonus cases"] },
      { id: 13, chapter: "Mixtures & Alligations", topics: ["Ratio mixing", "Alligation rule", "Replacement problems", "Price mixture", "Concentration problems", "Repeated dilution"] },
      { id: 14, chapter: "Time and Work", topics: ["Work rate", "Efficiency comparison", "LCM method", "Alternate work", "Fractional work", "Work & wages", "Negative work", "Team productivity"] },
      { id: 15, chapter: "Pipes and Cisterns", topics: ["Filling and emptying pipes", "Leak problems", "Alternating pipes", "Efficiency comparison", "Time calculation"] },
      { id: 16, chapter: "Time, Speed & Distance", topics: ["Speed basics", "Unit conversions", "Relative speed", "Trains", "Boats & streams", "Races", "Circular motion", "Average speed", "Meeting problems"] },
      { id: 17, chapter: "Algebraic Simplification", topics: ["Algebraic identities", "Factorization", "Polynomial simplification", "Expressions with fractions", "Exponent rules"] },
      { id: 18, chapter: "Linear Equations", topics: ["One-variable equations", "Simultaneous equations", "Substitution & elimination", "Word problem translation"] },
      { id: 19, chapter: "Quadratic Equations", topics: ["Standard form", "Factorization", "Quadratic formula", "Nature of roots", "Sum/product relations", "Equation-based problems"] }
    ]
  },
  {
    level: "Advanced",
    color: "#ef4444",
    modules: [
      { id: 20, chapter: "Permutation & Combination", topics: ["Counting principle", "Factorials", "Permutations with/without repetition", "Circular permutations", "Restricted arrangements", "Combinations"] },
      { id: 21, chapter: "Probability", topics: ["Sample space", "Favorable outcomes", "Classical probability", "Complementary events", "Independent/dependent events", "Conditional probability"] },
      { id: 22, chapter: "Set Theory", topics: ["Sets & subsets", "Union/intersection", "Complement", "Venn diagrams", "Inclusion–exclusion principle", "Applications"] },
      { id: 23, chapter: "Geometry", topics: ["Lines & angles", "Triangles", "Quadrilaterals", "Polygons", "Circles", "Coordinate basics"] },
      { id: 24, chapter: "Mensuration (2D & 3D)", topics: ["Perimeter & area", "Surface area & volume of cube", "Cuboid", "Cylinder", "Cone", "Sphere", "Hemisphere", "Frustum", "Composite solids"] },
      { id: 25, chapter: "Height & Distance", topics: ["Trig ratios", "Standard angles", "Elevation/depression", "Shadow problems", "Tower problems"] },
      { id: 26, chapter: "Statistics", topics: ["Mean", "Median", "Mode", "Weighted mean", "Range"] },
      { id: 27, chapter: "Data Interpretation (DI)", topics: ["Data interpretation theory", "Techniques", "Questions"] }
    ]
  }
];

const AptitudeRoadmap = () => {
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
                <span className="tag-lang" style={{background: '#fef3c7', color: '#d97706'}}>Competitive</span>
                <h2>Logical Aptitude Roadmap</h2>
                <p>Follow this structured path from Number Systems to advanced Data Interpretation.</p>
              </div>
              <button className="rm-start-btn"><PlayCircle size={18} /> Start Module 1</button>
            </div>
          </div>

          {/* Timeline Container */}
          <div className="rm-timeline-wrapper">
            
            {aptitudeData.map((stage, sIndex) => (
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
                  <h3>Aptitude Mastery Achieved 🏆</h3>
                </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
};

export default AptitudeRoadmap;