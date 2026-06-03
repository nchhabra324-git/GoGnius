import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './AdminPanel.css';
import { 
  BookOpen, Search, Bell, ChevronDown, Edit3, 
  CheckCircle2, Shield, Settings, FileJson
} from 'lucide-react';

// Roadmap Data for Cascading Dropdowns (Matches EnglishRoadmap.jsx exactly)
const englishData = [
  {
    level: "Beginner",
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

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('English');
  
  // State for Cascading Dropdowns
  const [selectedLevel, setSelectedLevel] = useState(englishData[0].level);
  const [selectedChapter, setSelectedChapter] = useState(englishData[0].modules[0].chapter);
  const [selectedTopic, setSelectedTopic] = useState(englishData[0].modules[0].topics[0]);
  
  // File Upload State
  const [uploadStatus, setUploadStatus] = useState(null);

  // Derived data based on selections
  const availableChapters = englishData.find(d => d.level === selectedLevel)?.modules || [];
  const availableTopics = availableChapters.find(c => c.chapter === selectedChapter)?.topics || [];

  // Handle JSON Upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadStatus(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const jsonData = JSON.parse(event.target.result);
        
        if (!Array.isArray(jsonData) || !jsonData[0].question) {
          throw new Error("Invalid format. Expected an array of question objects.");
        }

        // SAVE TO LOCAL STORAGE USING EXACT TOPIC NAME
        localStorage.setItem(`quiz_${selectedTopic}`, JSON.stringify(jsonData));
        
        setUploadStatus({ 
          type: 'success', 
          msg: `Successfully uploaded ${jsonData.length} questions to "${selectedTopic}"!` 
        });
        
        e.target.value = null;
      } catch (error) {
        setUploadStatus({ 
          type: 'error', 
          msg: "Invalid JSON file format. Please ensure it matches the required schema." 
        });
        e.target.value = null;
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="dash-layout">
      
      {/* Admin Sidebar */}
      <aside className="dash-sidebar admin-sidebar">
        <div className="dash-logo">Go<span className="text-green">Gnius</span> <span className="admin-badge">ADMIN</span></div>
        <nav className="dash-nav">
          <button className={`dash-nav-item ${activeTab === 'English' ? 'active' : ''}`} onClick={() => setActiveTab('English')}><BookOpen size={18} /> English Content Hub</button>
        </nav>
        
        <div className="dash-premium bg-slate">
          <Shield size={20} color="#3b82f6" className="premium-icon" />
          <h4>Admin Portal</h4>
          <p>Manage curriculum and upload live quiz data.</p>
          <Link to="/dashboard" className="btn-upgrade bg-dark-blue">Exit to App</Link>
        </div>
      </aside>

      {/* Admin Main Area */}
      <main className="dash-main">
        <header className="dash-header">
          <div className="dash-search">
            <Search size={16} className="text-gray" />
            <input type="text" placeholder="Search system, users, or records..." />
          </div>
          <div className="dash-profile">
            <Bell size={18} className="text-gray cursor-pointer hover-effect" />
            <div className="profile-btn">
              <div className="avatar-img admin-avatar"></div>
              <span>Admin System</span>
              <ChevronDown size={14} className="text-gray"/>
            </div>
          </div>
        </header>

        <div className="admin-body">
          <div className="welcome-text mb-4">
            <h2>English Content Hub 📚</h2>
            <p>Upload JSON quiz banks to map directly to the student roadmap.</p>
          </div>

          {activeTab === 'English' && (
            <div className="admin-tab-content row-split">
              
              {/* Add Quizzes Section */}
              <div className="dash-card flex-2">
                <div className="card-header-flex">
                  <h3>Upload Real-Time Quiz Data</h3>
                </div>
                <form className="admin-form">
                  <div className="form-group row-group">
                    <div className="col">
                      <label>1. Select Section Level</label>
                      <select 
                        className="glass-input-admin" 
                        value={selectedLevel}
                        onChange={(e) => {
                          const newLevel = e.target.value;
                          setSelectedLevel(newLevel);
                          const chapters = englishData.find(d => d.level === newLevel).modules;
                          setSelectedChapter(chapters[0].chapter);
                          setSelectedTopic(chapters[0].topics[0]);
                        }}
                      >
                        {englishData.map(d => <option key={d.level} value={d.level}>{d.level}</option>)}
                      </select>
                    </div>
                    <div className="col">
                      <label>2. Select Chapter</label>
                      <select 
                        className="glass-input-admin"
                        value={selectedChapter}
                        onChange={(e) => {
                          const newChapter = e.target.value;
                          setSelectedChapter(newChapter);
                          const topics = availableChapters.find(c => c.chapter === newChapter).topics;
                          setSelectedTopic(topics[0]);
                        }}
                      >
                        {availableChapters.map(c => <option key={c.id} value={c.chapter}>{c.chapter}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>3. Select Exact Topic</label>
                    <select 
                      className="glass-input-admin"
                      value={selectedTopic}
                      onChange={(e) => setSelectedTopic(e.target.value)}
                    >
                      {availableTopics.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>

                  <div className="form-group mt-2">
                    <label>4. Upload JSON Data File</label>
                    <label className="upload-dropzone" htmlFor="json-upload">
                      <FileJson size={32} className="text-blue mb-2"/>
                      <span>Click to upload Quiz JSON</span>
                      <span className="text-xs text-gray">Must follow the structured question/options/answer format</span>
                      <input 
                        type="file" 
                        id="json-upload" 
                        accept=".json" 
                        style={{ display: 'none' }}
                        onChange={handleFileUpload}
                      />
                    </label>
                  </div>

                  {uploadStatus && (
                    <div className={`feedback-banner ${uploadStatus.type === 'success' ? 'bg-green-light text-green' : 'bg-red-light text-red'}`}>
                      {uploadStatus.msg}
                    </div>
                  )}
                </form>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;