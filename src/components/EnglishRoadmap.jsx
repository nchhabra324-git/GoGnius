import React from 'react';
import { Link } from 'react-router-dom';
import './Roadmap.css';
import { 
  Home, BookOpen, FileText, Trophy, Target, Activity, 
  Search, Bell, ChevronDown, Zap, ArrowLeft, CheckCircle2, PlayCircle
} from 'lucide-react';

const englishData = [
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

const EnglishRoadmap = () => {
  return (
    <div className="layout-base">
      
      {/* --- Reused Standard Sidebar --- */}
      <aside className="sidebar-base">
        <div className="logo-base">
          Go<span className="text-green">Gnius</span>
        </div>
        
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
        
        {/* Reused Header */}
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

        {/* Roadmap Body */}
        <div className="rm-body">
          
          {/* Breadcrumb & Title */}
          <div className="rm-header">
            <Link to="/learning" className="rm-back-link"><ArrowLeft size={16} /> Back to My Learning</Link>
            <div className="rm-title-row">
              <div className="rm-title-info">
                <span className="tag-lang">Languages</span>
                <h2>Advanced English Roadmap</h2>
                <p>Follow this structured path from Grammar Foundations to Business English Mastery.</p>
              </div>
              <button className="rm-start-btn"><PlayCircle size={18} /> Start Module 1</button>
            </div>
          </div>

          {/* Timeline Container */}
          <div className="rm-timeline-wrapper">
            
            {englishData.map((stage, sIndex) => (
              <div key={sIndex} className="rm-stage">
                
                {/* Stage Header (Beginner/Intermediate/Advanced) */}
                <div className="rm-stage-header">
                  <div className="stage-dot" style={{ backgroundColor: stage.color }}></div>
                  <h3 style={{ color: stage.color }}>{stage.level} Phase</h3>
                  <div className="stage-line" style={{ backgroundColor: stage.color }}></div>
                </div>

                {/* Modules Grid for this Stage */}
                <div className="rm-modules">
                  {stage.modules.map((mod, mIndex) => (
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