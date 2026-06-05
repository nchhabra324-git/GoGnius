import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './AdminPanel.css';
import { 
  BookOpen, Search, Bell, ChevronDown, Edit3, 
  CheckCircle2, Shield, Settings, FileJson
} from 'lucide-react';

import { englishData } from './EnglishRoadmap';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('English');
  
  // State for Cascading Dropdowns
  const [selectedLevel, setSelectedLevel] = useState(englishData[0].level);
  const [selectedChapter, setSelectedChapter] = useState(englishData[0].modules[0].chapter);
  const [selectedTopic, setSelectedTopic] = useState(englishData[0].modules[0].topics[0]);
  
  // File Upload State
  const [uploadStatus, setUploadStatus] = useState(null);
  
  // WOTD State
  const [wotdWord, setWotdWord] = useState('');
  const [wotdPhonetic, setWotdPhonetic] = useState('');
  const [wotdDef, setWotdDef] = useState('');
  const [wotdExample, setWotdExample] = useState('');
  const [wotdStatus, setWotdStatus] = useState('');

  React.useEffect(() => {
    const fetchWotd = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('https://gognius.onrender.com/api/wotd', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const saved = await res.json();
          setWotdWord(saved.word || '');
          setWotdPhonetic(saved.phonetic || '');
          setWotdDef(saved.def || '');
          setWotdExample(saved.example || '');
        }
      } catch (err) {
        console.error("Failed to fetch WOTD");
      }
    };
    fetchWotd();
  }, []);

  const handleWotdSave = async () => {
    try {
      const wotdData = {
        word: wotdWord,
        phonetic: wotdPhonetic,
        def: wotdDef,
        example: wotdExample
      };
      const token = localStorage.getItem('token');
      const res = await fetch('https://gognius.onrender.com/api/wotd/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(wotdData)
      });
      if (res.ok) {
        setWotdStatus('Saved successfully to database!');
      } else {
        setWotdStatus('Failed to save to database.');
      }
    } catch (err) {
      setWotdStatus('Network error.');
    }
    setTimeout(() => setWotdStatus(''), 3000);
  };

  // Derived data based on selections
  const availableChapters = englishData.find(d => d.level === selectedLevel)?.modules || [];
  const availableTopics = availableChapters.find(c => c.chapter === selectedChapter)?.topics || [];

  // Handle JSON Upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadStatus(null);

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const jsonData = JSON.parse(event.target.result);
        
        if (!Array.isArray(jsonData) || jsonData.length === 0 || !jsonData[0].question) {
          throw new Error("Invalid format. Expected an array of question objects.");
        }

        const token = localStorage.getItem('token');
        const chapterObj = availableChapters.find(c => c.chapter === selectedChapter);
        
        const response = await fetch('https://gognius.onrender.com/api/quiz/upload', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            subject: 'English',
            chapterId: chapterObj ? chapterObj.id : null,
            topic: selectedTopic,
            questions: jsonData
          })
        });

        if (response.ok) {
          setUploadStatus({ 
            type: 'success', 
            msg: `Successfully uploaded ${jsonData.length} questions to Topic "${selectedTopic}"!` 
          });
        } else {
          setUploadStatus({ type: 'error', msg: "Database save failed." });
        }
        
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
        <Link to="/" className="dash-logo" style={{textDecoration: "none"}}>Go<span className="text-green">Gnius</span> <span className="admin-badge">ADMIN</span></Link>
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
            <div className="admin-tab-content">
              
              {/* Add Quizzes Section */}
              <div className="dash-card">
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
                    <div className="col">
                      <label>3. Select Topic</label>
                      <select 
                        className="glass-input-admin"
                        value={selectedTopic}
                        onChange={(e) => setSelectedTopic(e.target.value)}
                      >
                        {availableTopics.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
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
              
              {/* Add WOTD Section */}
              <div className="dash-card">
                <div className="card-header-flex">
                  <h3>Update Word of the Day</h3>
                </div>
                <form className="admin-form">
                  <div className="form-group row-group">
                    <div className="col">
                      <label>Word</label>
                      <input type="text" className="glass-input-admin w-100" value={wotdWord} onChange={(e) => setWotdWord(e.target.value)} />
                    </div>
                    <div className="col">
                      <label>Phonetic Spelling</label>
                      <input type="text" className="glass-input-admin w-100" value={wotdPhonetic} onChange={(e) => setWotdPhonetic(e.target.value)} />
                    </div>
                  </div>
                  
                  <div className="form-group row-group mt-2">
                    <div className="col">
                      <label>Definition</label>
                      <textarea className="glass-input-admin w-100" rows="3" value={wotdDef} onChange={(e) => setWotdDef(e.target.value)} />
                    </div>
                    <div className="col">
                      <label>Example Sentence</label>
                      <textarea className="glass-input-admin w-100" rows="3" value={wotdExample} onChange={(e) => setWotdExample(e.target.value)} />
                    </div>
                  </div>
                  
                  <button type="button" className="btn-solid-admin mt-2 w-100" onClick={handleWotdSave}>
                    <CheckCircle2 size={16} /> Save Word of the Day
                  </button>
                  {wotdStatus && (
                    <div className="feedback-banner bg-green-light text-green mt-2">
                      {wotdStatus}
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