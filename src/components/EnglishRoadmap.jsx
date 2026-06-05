import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Roadmap.css';
import { 
  Home, BookOpen, FileText, Trophy, Target, Activity, 
  Search, Bell, ChevronDown, Zap, ArrowLeft, CheckCircle2, PlayCircle, Lock
} from 'lucide-react';

export const englishData = [
  {
    level: "Beginner",
    color: "#10b981", // Green
    modules: [
      { id: 1, chapter: "Grammar Foundation", topics: ["Parts of Speech", "Nouns", "Pronouns", "Verbs", "Adjectives", "Adverbs", "Prepositions", "Conjunctions"] },
      { id: 2, chapter: "Sentence Structure", topics: ["Subject-verb agreement", "Phrases vs clauses", "Types of sentences", "Active/passive voice", "Direct/indirect speech"] },
      { id: 3, chapter: "Tenses", topics: ["Present", "Past", "Future", "Tense consistency", "Error correction"] },
      { id: 4, chapter: "Articles & Determiners", topics: ["A, an, the usage", "Quantifiers", "Demonstratives", "Possessives"] },
      { id: 5, chapter: "Subject-Verb Agreement", topics: ["Match Subject to Verb"] },
      { id: 6, chapter: "Spelling Rules", topics: ["Common patterns", "Tricky words", "Error detection"] },
      { id: 7, chapter: "Vocabulary Building", topics: ["Root words", "Prefixes", "Suffixes", "Contextual learning"] },
      { id: 8, chapter: "Synonyms & Antonyms", topics: ["High-frequency exam words", "Contextual meaning", "Elimination techniques"] }
    ]
  },
  {
    level: "Intermediate",
    color: "#f59e0b", // Orange/Yellow
    modules: [
      { id: 9, chapter: "Prepositions", topics: ["Time/place", "Prepositional phrases", "Commonly confused", "Error spotting"] },
      { id: 10, chapter: "Conjunctions", topics: ["Coordinating vs subordinating", "Sentence connectors", "Transition words"] },
      { id: 11, chapter: "Active & Passive Voice", topics: ["Sentence Conversion"] },
      { id: 12, chapter: "Direct & Indirect Speech", topics: ["Narration"] },
      { id: 13, chapter: "One-Word Substitutions", topics: ["Precision Writing", "Academic and exam-focused substitutions"] },
      { id: 14, chapter: "Phrasal Verbs", topics: ["Common phrasal verbs", "Separable vs inseparable usage"] },
      { id: 15, chapter: "Confusing Words", topics: ["Homophones", "Commonly misused words", "Word pairs"] },
      { id: 16, chapter: "Error Spotting", topics: ["Grammar Application", "Multi-error detection", "Exam patterns"] },
      { id: 17, chapter: "Sentence Correction", topics: ["Accuracy & Logic", "Grammar-based errors", "Stylistic corrections"] },
      { id: 18, chapter: "Fill in the Blanks", topics: ["Contextual Grammar", "Vocabulary-based", "Double blanks"] },
      { id: 19, chapter: "Cloze Test", topics: ["Reading + Grammar", "Context-based filling", "Grammar clues", "Vocabulary blanks"] }
    ]
  },
  {
    level: "Advanced",
    color: "#ef4444", // Red
    modules: [
      { id: 20, chapter: "Modifiers & Parallelism", topics: ["Misplaced modifiers", "Dangling modifiers", "Parallel sentence construction", "List consistency"] },
      { id: 21, chapter: "Conditionals", topics: ["Hypotheses (If/Then)"] },
      { id: 22, chapter: "Para Jumbles", topics: ["Logical Sequencing", "Logical flow", "Connectors"] },
      { id: 23, chapter: "Idioms & Phrases", topics: ["Figurative Language", "Meaning", "Usage", "Contextual application"] },
      { id: 24, chapter: "Reading Comprehension", topics: ["Inference & Analysis", "Skimming", "Scanning", "Tone identification", "Main idea detection"] },
      { id: 25, chapter: "Word Usage in Context", topics: ["Nuance & Diction", "Collocations", "Natural phrasing", "Contextual correctness"] },
      { id: 26, chapter: "Verbal Ability", topics: ["Critical Reasoning", "Assumption/conclusion", "Strengthening arguments"] },
      { id: 27, chapter: "Business English", topics: ["Formal Correspondence", "Professional vocabulary", "Workplace communication"] },
      { id: 28, chapter: "Writing Skills", topics: ["Descriptive/Essays", "Formal writing", "Email writing", "Report writing basics"] },
      { id: 29, chapter: "Speaking/Listening", topics: ["Pronunciation basics", "Fluency techniques", "Confidence building", "Active listening", "Note-taking"] }
    ]
  }
];

// Simple uncompleted circle icon component
const Circle = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle></svg>
);

const EnglishRoadmap = () => {
  const navigate = useNavigate();
  const [selectedModule, setSelectedModule] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  
  // Track completed chapters from local storage
  const [completedChapters, setCompletedChapters] = useState([]);
  const [completedTopics, setCompletedTopics] = useState([]);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const res = await fetch('https://gognius.onrender.com/api/progress/English', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        if (res.ok) {
          setCompletedChapters(data.completedChapters || []);
          setCompletedTopics(data.completedTopics || []);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchProgress();
  }, []);

  const handlePracticeClick = () => {
    if (selectedModule && selectedTopic) {
      // Pass complete module details including phase for the practice page
      navigate('/practice/english', { 
        state: { 
          topic: selectedTopic,
          chapterId: selectedModule.id,
          module: selectedModule
        } 
      });
    }
  };

  // Helper to determine if a module is unlocked
  // Rule: Module 1 is always unlocked. Module N is unlocked if Module N-1 is completed.
  const isModuleUnlocked = (currentId) => {
    if (currentId === 1) return true;
    return completedChapters.includes(currentId - 1);
  };

  return (
    <div className="layout-base">
      
      {/* --- Sidebar --- */}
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
          
          <div className="rm-header">
            <Link to="/learning" className="rm-back-link"><ArrowLeft size={16} /> Back to My Learning</Link>
            <div className="rm-title-row">
              <div className="rm-title-info">
                <span className="tag-lang">Languages</span>
                <h2>Advanced English Roadmap</h2>
                <p>Complete chapters sequentially. Passing a quiz unlocks the next level.</p>
              </div>
              {/* Dynamic Practice Button */}
              <button 
                className="rm-start-btn" 
                onClick={handlePracticeClick}
                disabled={!selectedModule || !selectedTopic}
                style={{ opacity: (!selectedModule || !selectedTopic) ? 0.5 : 1, cursor: (!selectedModule || !selectedTopic) ? 'not-allowed' : 'pointer', transition: 'all 0.2s' }}
              >
                <PlayCircle size={18} /> 
                {selectedTopic ? `Practice: ${selectedTopic}` : "Select a Topic"}
              </button>
            </div>
          </div>

          <div className="rm-timeline-wrapper">
            {englishData.map((stage, sIndex) => (
              <div key={sIndex} className="rm-stage">
                
                <div className="rm-stage-header">
                  <div className="stage-dot" style={{ backgroundColor: stage.color }}></div>
                  <h3 style={{ color: stage.color }}>{stage.level} Phase</h3>
                  <div className="stage-line" style={{ backgroundColor: stage.color }}></div>
                </div>

                <div className="rm-modules">
                  {stage.modules.map((mod) => {
                    const isSelected = selectedModule?.id === mod.id;
                    const unlocked = isModuleUnlocked(mod.id);
                    const completed = completedChapters.includes(mod.id);

                    return (
                      <div 
                        key={mod.id} 
                        onClick={() => {
                          // Only allow selecting if the module is unlocked
                          if (unlocked) {
                            const willSelect = !isSelected;
                            setSelectedModule(willSelect ? { ...mod, phase: stage.level } : null);
                            setSelectedTopic(willSelect ? mod.topics[0] : null);
                          }
                        }}
                        className={`rm-module-card ${unlocked ? 'hover-lift' : ''} ${isSelected ? 'selected-card' : ''}`}
                        style={{ 
                          opacity: unlocked ? 1 : 0.6, 
                          cursor: unlocked ? 'pointer' : 'not-allowed',
                          borderColor: isSelected ? '#2563eb' : 'var(--border)', 
                          boxShadow: isSelected ? '0 0 0 3px rgba(37,99,235,0.1)' : 'var(--shadow-sm)',
                          filter: !unlocked ? 'grayscale(100%)' : 'none',
                          transition: 'all 0.2s ease'
                        }}
                      >
                        <div className="mod-header">
                          <div className="mod-number" style={{ color: stage.color, backgroundColor: `${stage.color}15` }}>
                            Module {mod.id}
                          </div>
                          
                          {/* Dynamic Status Icon */}
                          {completed ? (
                            <CheckCircle2 size={20} color="#10b981" className="mod-check" />
                          ) : !unlocked ? (
                            <Lock size={18} color="#94a3b8" />
                          ) : (
                            <Circle size={18} color={isSelected ? "#2563eb" : "#cbd5e1"} />
                          )}
                        </div>
                        
                        <h4 className="mod-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          {mod.chapter}
                          {!unlocked && <span style={{fontSize: '0.65rem', color: '#ef4444', fontWeight: '800', background: '#fee2e2', padding: '2px 6px', borderRadius: '4px'}}>LOCKED</span>}
                        </h4>
                        
                        <div className="mod-topics">
                          {mod.topics.map((topic, tIndex) => {
                            const isTopicSelected = selectedTopic === topic && isSelected;
                            const isTopicCompleted = completedTopics.includes(topic);
                            return (
                              <span 
                                key={tIndex} 
                                className={`mod-topic-tag`}
                                style={{
                                  cursor: unlocked ? 'pointer' : 'default',
                                  backgroundColor: isTopicSelected ? '#3b82f6' : (isTopicCompleted ? '#dcfce7' : ''),
                                  color: isTopicSelected ? 'white' : (isTopicCompleted ? '#166534' : ''),
                                  border: isTopicCompleted && !isTopicSelected ? '1px solid #bbf7d0' : '',
                                }}
                                onClick={(e) => {
                                  if (unlocked) {
                                    e.stopPropagation();
                                    setSelectedModule({ ...mod, phase: stage.level });
                                    setSelectedTopic(topic);
                                  }
                                }}
                              >
                                {topic} {isTopicCompleted && !isTopicSelected && '✓'}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    )
                  })}
                </div>

              </div>
            ))}

            <div className="rm-stage end-stage">
                <div className="rm-stage-header">
                  <div className="stage-dot end-dot"></div>
                  <h3>English Mastery Achieved 🏆</h3>
                </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default EnglishRoadmap;