import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Practice.css'; 
import { 
  Home, BookOpen, FileText, Trophy, Target, Activity, 
  Search, Bell, ChevronDown, Zap, ArrowLeft, Mic, 
  SquareAsterisk, CheckCircle2, Type, Send, Volume2, Flame, Award, XCircle, PenTool, ArrowRight, PlusCircle
} from 'lucide-react';
import { englishData } from './EnglishRoadmap';

const fallbackQuiz = [
  {
    topic: "Default",
    question: "System Notice",
    prompt: "No quiz data found for this topic. Please ask the Admin to upload the JSON.",
    options: ["Return to Roadmap"],
    correctIndex: 0,
    explanation: "Missing Data from Database."
  }
];

const EnglishPractice = () => {
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const res = await fetch('https://gognius.onrender.com/api/profile', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setUserProfile(data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchUser();
  }, []);
  const location = useLocation();
  const navigate = useNavigate();

  const incomingTopic = location.state?.topic;

  const initialState = (() => {
    if (location.state?.module && location.state?.topic) {
      return { module: location.state.module, topic: location.state.topic };
    }
    // Default to first module while loading from DB
    return { 
      module: { ...englishData[0].modules[0], phase: englishData[0].level }, 
      topic: englishData[0].modules[0].topics[0] 
    };
  })();

  const [activeModule, setActiveModule] = useState(initialState.module);
  const [activeTopic, setActiveTopic] = useState(initialState.topic);

  useEffect(() => {
    const fetchInit = async () => {
      if (location.state?.module && location.state?.topic) return;
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const res = await fetch('https://gognius.onrender.com/api/progress/English', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          const completedC = data.completedChapters || [];
          const completedT = data.completedTopics || [];
          const attemptedT = data.attemptedTopics || [];
          
          let targetModule = null;
          outerLoop:
          for (const stage of englishData) {
            for (const mod of stage.modules) {
              if (!completedC.includes(mod.id)) {
                targetModule = { ...mod, phase: stage.level };
                break outerLoop;
              }
            }
          }
          if (!targetModule) {
            const lastStage = englishData[englishData.length - 1];
            targetModule = { ...lastStage.modules[lastStage.modules.length - 1], phase: lastStage.level };
          }
          const firstIncomplete = targetModule.topics.find(t => !attemptedT.includes(t)) || targetModule.topics.find(t => !completedT.includes(t)) || targetModule.topics[0];
          
          setActiveModule(targetModule);
          setActiveTopic(firstIncomplete);
        }
      } catch (err) {
        console.error("Failed to load initial progress", err);
      }
    };
    fetchInit();
  }, [location.state]);

  // View States
  const [activeView, setActiveView] = useState(incomingTopic ? 'mcq' : 'menu');
  const [score, setScore] = useState(0);
  
  // Custom Live Quiz State
  const [quizQuestions, setQuizQuestions] = useState(fallbackQuiz);
  const [qIndex, setQIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Speaking State
  const targetPhrase = "The quick brown fox jumps over the lazy dog.";
  const [isRecording, setIsRecording] = useState(false);
  const [speechFeedback, setSpeechFeedback] = useState("");

  // Writing State
  const [writingText, setWritingText] = useState("");
  const [writingFeedback, setWritingFeedback] = useState(null);
  
  // WOTD State
  const [flashcardAdded, setFlashcardAdded] = useState(false);
  const [wotdData, setWotdData] = useState({
    word: "Ephemeral",
    phonetic: "/əˈfem(ə)rəl/ • Adjective",
    def: "Lasting for a very short time; transient.",
    example: "\"The beauty of a sunset is ephemeral, fading as quickly as it appears.\""
  });

  useEffect(() => {
    const fetchWotd = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('https://gognius.onrender.com/api/wotd', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const saved = await res.json();
          if (saved && saved.word) {
            setWotdData(saved);
          }
        }
      } catch (err) {
        console.error("Failed to fetch WOTD", err);
      }
    };
    fetchWotd();
  }, []);

  // Chat State
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: `Hi ${JSON.parse(localStorage.getItem('currentUser'))?.name.split(' ')[0] || 'Learner'}! 👋\n\n${incomingTopic ? `Ready to master "${incomingTopic}"? Let's begin the module!` : "Select a module from the menu, or ask me a question right here!"}` }
  ]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  useEffect(() => {
    const fetchQuiz = async () => {
      if (activeModule && activeTopic) {
        const topicToLoad = activeTopic;
        try {
          const token = localStorage.getItem('token');
          const res = await fetch(`https://gognius.onrender.com/api/quiz/English/${topicToLoad}`, {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          
          if (res.ok) {
            const parsed = await res.json();
            const questions = parsed.questions || [];
            
            if (questions.length === 0) throw new Error("Empty questions array");

            const formatted = questions.map(item => {
              const options = item.options || [];
              const correctIdx = options.findIndex(opt => opt === item.answer);
              
              return {
                topic: topicToLoad,
                prompt: item.question || "No question provided",
                options: options.length > 0 ? options : ["No options provided"],
                correctIndex: correctIdx !== -1 ? correctIdx : 0, 
                explanation: item.explanation
              };
            });
            
            setQuizQuestions(formatted);
            setQIndex(0);
            setSelectedAnswer(null);
            setShowExplanation(false);
            setQuizCompleted(false);
          } else {
            // Not found in DB
            setQuizQuestions([{
              topic: topicToLoad,
              prompt: `Admin has not uploaded the quiz for topic "${topicToLoad}" yet.`,
              options: ["Return to Roadmap"],
              correctIndex: 0,
              explanation: "Data missing."
            }]);
          }
        } catch (e) {
          console.error("Failed to fetch quiz from backend:", e);
          setQuizQuestions(fallbackQuiz);
        }
      }
    };
    fetchQuiz();
  }, [activeModule, activeTopic]);

  // --- MCQ Logic ---
  const handleOptionClick = (idx) => {
    if (showExplanation) return; 
    setSelectedAnswer(idx);
    setShowExplanation(true);
    
    // Check if it's the fallback button
    if (quizQuestions[qIndex].options[idx] === "Return to Roadmap") {
      navigate('/roadmap/english');
      return;
    }

    if (idx === quizQuestions[qIndex].correctIndex) {
      setScore(prev => prev + 10);
    }
  };

  const handleNextQuestion = async () => {
    if (qIndex < quizQuestions.length - 1) {
      setQIndex(qIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizCompleted(true);
      
      try {
        const token = localStorage.getItem('token');
        if (token) {
          await fetch('https://gognius.onrender.com/api/progress/topic', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify({ subject: 'English', topic: activeTopic, incorrectQuestions: [] })
          });
          
          const maxScore = quizQuestions.length * 10;
          // Calculate score based on actual MCQ correct vs wrong. We can assume max score for simplicity if score > maxScore 
          const currentPercent = (score / (maxScore || 10)) * 100;
          
          await fetch('https://gognius.onrender.com/api/progress/chapter', {
             method: 'POST',
             headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
             body: JSON.stringify({ subject: 'English', chapterId: activeModule.id, score: currentPercent })
          });
        }
      } catch (err) {
        console.error(err);
      }
    }
  };

  const resetMCQ = () => {
    setQIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setQuizCompleted(false);
  };

  // --- Audio Logic ---
  const handleListen = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  // --- Speaking Logic ---
  const handleRecord = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Speech recognition is not supported in this browser. Please use Chrome.");
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    
    recognition.onstart = () => {
      setIsRecording(true);
      setSpeechFeedback("Listening... Speak clearly into your microphone.");
    };
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      const cleanTranscript = transcript.toLowerCase().replace(/[^a-z ]/g, '');
      const cleanTarget = targetPhrase.toLowerCase().replace(/[^a-z ]/g, '');
      
      if (cleanTranscript === cleanTarget) {
        setSpeechFeedback("Perfect pronunciation! +10 Points 🌟");
        setScore(prev => prev + 10);
      } else {
        setSpeechFeedback(`I heard: "${transcript}". Keep practicing!`);
      }
    };
    
    recognition.onerror = () => setSpeechFeedback("Could not hear you. Try speaking a bit louder.");
    recognition.onend = () => setIsRecording(false);
    recognition.start();
  };

  // --- Writing Logic ---
  const handleWritingSubmit = () => {
    if (!writingText.trim()) {
      setWritingFeedback({ type: 'error', msg: "Please write something before submitting!" });
      return;
    }
    setWritingFeedback({ type: 'success', msg: "Great job! Excellent use of vocabulary. Your grammar is accurate. +20 Points 📝" });
    setScore(prev => prev + 20);
  };

  // --- Chat Logic ---
  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    setChatMessages(prev => [...prev, { sender: 'user', text: chatInput }]);
    setChatInput("");
    setTimeout(() => {
      setChatMessages(prev => [...prev, { sender: 'bot', text: "I am analyzing your request and preparing a custom exercise for you right now." }]);
    }, 1000);
  };

  return (
    <div className="dash-layout">
      
      {/* Sidebar */}
      <aside className="dash-sidebar">
        <Link to="/" className="dash-logo" style={{textDecoration: "none"}}>Go<span className="text-green">Gnius</span></Link>
        <nav className="dash-nav">
          <Link to="/dashboard" className="dash-nav-item"><Home size={18} /> Dashboard</Link>
          <Link to="/learning" className="dash-nav-item active"><BookOpen size={18} /> My Learning</Link>
          <Link to="/assignments" className="dash-nav-item"><FileText size={18} /> Assignments</Link>
          <Link to="/leaderboard" className="dash-nav-item"><Trophy size={18} /> Leaderboard</Link>
          <Link to="/challenges" className="dash-nav-item"><Target size={18} /> Challenges</Link>
          <Link to="/performance" className="dash-nav-item"><Activity size={18} /> Performance</Link>
        </nav>
        <div className="dash-premium">
          <Zap size={20} color="#059669" className="premium-icon" />
          <h4>Go Premium</h4>
          <p>Unlock elite features and accelerate your learning.</p>
          <button className="btn-upgrade">Upgrade Now</button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="dash-main">
        
        {/* Header */}
        <header className="dash-header">
          <div className="dash-search">
            <Search size={16} className="text-gray" />
            <input type="text" placeholder="Search for courses, skills or topics..." />
          </div>
          <div className="dash-profile">
            <Bell size={18} className="text-gray cursor-pointer hover-effect" />
            {localStorage.getItem('token') ? (
              <Link to="/profile" className="profile-btn" style={{textDecoration: 'none'}}>
                <div className="avatar-img" style={{background: 'linear-gradient(135deg, #3b82f6, #059669)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold'}}>
                  U
                </div>
                <span>User</span>
                <ChevronDown size={14} className="text-gray"/>
              </Link>
            ) : (
              <Link to="/auth" style={{ background: '#0f172a', color: 'white', padding: '0.5rem 1.2rem', borderRadius: '8px', fontWeight: '600', textDecoration: 'none', fontSize: '0.85rem' }}>
                Sign In
              </Link>
            )}
          </div>
        </header>

        {/* Practice Hub Split Layout */}
        <div className="prac-body">
          
          {/* LEFT COL: Dynamic View Area */}
          <div className="prac-left-col">
            
            {/* Header info */}
            <div className="prac-header-row">
              {activeView === 'menu' ? (
                <Link to="/roadmap/english" className="rm-back-link"><ArrowLeft size={16} /> Back to English Roadmap</Link>
              ) : (
                <button className="rm-back-link btn-reset" onClick={() => setActiveView('menu')}><ArrowLeft size={16} /> Back to Practice Menu</button>
              )}
              
              <div className="prac-header-content">
                <div className="prac-title-info">
                  <h2>English Practice Lab 🗣️</h2>
                  <p>Master your skills with targeted speaking, writing, and grammar exercises.</p>
                </div>
                <div className="header-stats">
                  <div className="stat-pill hover-lift">
                    <Flame size={16} color="#059669" />
                    <div className="pill-text"><strong>{userProfile ? userProfile.streak : 0}</strong><span>Day Streak</span></div>
                  </div>
                  <div className="stat-pill hover-lift">
                    <Award size={16} color="#059669" />
                    <div className="pill-text"><strong>{userProfile ? userProfile.totalXP + score : score}</strong><span>Total XP</span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* --- VIEW: MENU --- */}
            {activeView === 'menu' && (
              <div className="prac-menu-grid">
                
                <div className="prac-menu-card hover-lift border-left-blue" onClick={() => setActiveView('speaking')}>
                  <div className="prac-menu-top">
                    <div className="icon-circle bg-blue-light text-blue"><Mic size={24}/></div>
                    <span className="tag-lang bg-blue-light text-blue">Fluency</span>
                  </div>
                  <h3>Speaking Practice</h3>
                  <p>Read sentences aloud and get instant AI feedback on your pronunciation and accent.</p>
                  <button className="btn-menu-action text-blue">Start Module <ArrowRight size={16}/></button>
                </div>

                <div className="prac-menu-card hover-lift border-left-orange" onClick={() => setActiveView('writing')}>
                  <div className="prac-menu-top">
                    <div className="icon-circle bg-orange-light text-orange"><PenTool size={24}/></div>
                    <span className="tag-lang bg-orange-light text-orange">Composition</span>
                  </div>
                  <h3>Writing Practice</h3>
                  <p>Respond to dynamic prompts and let the AI review your grammar, tone, and vocabulary.</p>
                  <button className="btn-menu-action text-orange">Start Module <ArrowRight size={16}/></button>
                </div>

                <div className="prac-menu-card hover-lift border-left-green" onClick={() => { resetMCQ(); setActiveView('mcq'); }}>
                  <div className="prac-menu-top">
                    <div className="icon-circle bg-green-light text-green"><SquareAsterisk size={24}/></div>
                    <span className="tag-lang bg-green-light text-green">Grammar</span>
                  </div>
                  <h3>Grammar MCQs</h3>
                  <p>Test your knowledge with live database quizzes and instant feedback.</p>
                  <button className="btn-menu-action text-green">Start Module <ArrowRight size={16}/></button>
                </div>

                <div className="prac-menu-card hover-lift border-left-purple" onClick={() => setActiveView('wotd')}>
                  <div className="prac-menu-top">
                    <div className="icon-circle bg-purple-light text-purple"><BookOpen size={24}/></div>
                    <span className="tag-lang bg-purple-light text-purple">Vocabulary</span>
                  </div>
                  <h3>Word of the Day</h3>
                  <p>Expand your lexicon with daily curated words, definitions, and audio pronunciations.</p>
                  <button className="btn-menu-action text-purple">View <ArrowRight size={16}/></button>
                </div>

              </div>
            )}

            {/* --- VIEW: SPEAKING --- */}
            {activeView === 'speaking' && (
              <div className="prac-card border-left-blue fade-in">
                <div className="prac-card-header">
                  <h3 className="prac-card-title"><Mic size={20} className="text-blue"/> Speaking Practice</h3>
                  <span className="tag-lang bg-blue-light text-blue">Active Module</span>
                </div>
                <div className="prac-card-body">
                  <p className="prac-instruction">Read the following sentence aloud to test your pronunciation:</p>
                  <blockquote className="target-phrase">"{targetPhrase}"</blockquote>
                  
                  {speechFeedback && (
                    <p className={`feedback-text ${speechFeedback.includes('Perfect') ? 'text-green' : 'text-blue'}`}>
                      {speechFeedback}
                    </p>
                  )}

                  <div className="speaker-actions">
                    <button className="btn-icon-outline" onClick={() => handleListen(targetPhrase)}>
                      <Volume2 size={16}/> Listen to Audio
                    </button>
                    <button className={`btn-mic-record ${isRecording ? 'recording' : ''}`} onClick={handleRecord}>
                      <Mic size={16} color="white"/> {isRecording ? "Recording..." : "Start Speaking"}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* --- VIEW: WRITING --- */}
            {activeView === 'writing' && (
              <div className="prac-card border-left-orange fade-in">
                <div className="prac-card-header">
                  <h3 className="prac-card-title"><PenTool size={20} className="text-orange"/> Writing Practice</h3>
                  <span className="tag-lang bg-orange-light text-orange">Active Module</span>
                </div>
                <div className="prac-card-body">
                  <p className="prac-instruction">
                    <strong>Prompt:</strong> Write 2-3 sentences discussing the benefits of learning a new language in the modern world.
                  </p>
                  <textarea 
                    className="typing-area" 
                    placeholder="Start typing your response here..."
                    rows="5"
                    value={writingText}
                    onChange={(e) => setWritingText(e.target.value)}
                  ></textarea>
                  
                  {writingFeedback && (
                    <div className={`feedback-banner ${writingFeedback.type === 'success' ? 'bg-green-light text-green' : 'bg-red-light text-red'}`}>
                      {writingFeedback.msg}
                    </div>
                  )}

                  <div className="typing-actions">
                    <button className="btn-outline-clear" onClick={() => { setWritingText(""); setWritingFeedback(null); }}>Clear Text</button>
                    <button className="btn-solid-submit" onClick={handleWritingSubmit}>
                      <CheckCircle2 size={16}/> Submit for AI Review
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* --- VIEW: MCQ DYNAMIC RENDERER --- */}
            {activeView === 'mcq' && !quizCompleted && (
              <div className="prac-card border-left-green fade-in">
                <div className="prac-card-header">
                  <h3 className="prac-card-title"><SquareAsterisk size={20} className="text-green"/> {activeModule.phase} Phase</h3>
                  <span className="tag-lang bg-green-light text-green">Chapter {activeModule.id}: {activeModule.chapter} - {activeTopic}</span>
                </div>
                <div className="prac-card-body">
                  <p className="question-text">
                    Question {qIndex + 1} of {quizQuestions.length} • Topics: {activeModule.topics.length > 3 ? activeModule.topics.slice(0, 3).join(', ') + ' and more...' : activeModule.topics.join(', ')}
                  </p>
                  <h4 className="sentence-prompt">{quizQuestions[qIndex].prompt}</h4>
                  
                  <div className="options-grid">
                    {quizQuestions[qIndex].options.map((opt, idx) => {
                      let btnClass = "mcq-option ";
                      if (showExplanation) {
                        if (idx === quizQuestions[qIndex].correctIndex) btnClass += "correct ";
                        else if (idx === selectedAnswer) btnClass += "wrong ";
                        else btnClass += "disabled ";
                      }
                      return (
                        <button 
                          key={idx}
                          className={btnClass}
                          onClick={() => handleOptionClick(idx)}
                          disabled={showExplanation}
                        >
                          {String.fromCharCode(65 + idx)}. {opt}
                        </button>
                      );
                    })}
                  </div>
                  
                  {showExplanation && (
                    <div className="mcq-footer-row">
                      <div className={`mcq-explanation ${selectedAnswer === quizQuestions[qIndex].correctIndex ? 'bg-green-light' : 'bg-red-light'}`}>
                        {selectedAnswer === quizQuestions[qIndex].correctIndex ? 
                          <CheckCircle2 size={20} className="text-green flex-shrink-0" /> : 
                          <XCircle size={20} className="text-red flex-shrink-0" />
                        }
                        <span>
                          <strong className={selectedAnswer === quizQuestions[qIndex].correctIndex ? 'text-green' : 'text-red'}>
                            {selectedAnswer === quizQuestions[qIndex].correctIndex ? "Correct!" : "Incorrect."}
                          </strong> {quizQuestions[qIndex].explanation}
                        </span>
                      </div>
                      
                      {quizQuestions[qIndex].options[selectedAnswer] !== "Return to Roadmap" && (
                        <button className="btn-solid-blue flex-shrink-0" onClick={handleNextQuestion}>
                          {qIndex < quizQuestions.length - 1 ? "Next Question" : "Finish Module"}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* --- VIEW: QUIZ COMPLETED --- */}
            {quizCompleted && (
              <div className="prac-card border-left-green fade-in" style={{ alignItems: 'center', textAlign: 'center', padding: '4rem 1.5rem' }}>
                <CheckCircle2 size={64} color="#10b981" style={{ marginBottom: '1.5rem' }}/>
                <h2 style={{ fontSize: '2.2rem', color: '#0f172a', marginBottom: '0.8rem', fontWeight: '800' }}>Topic Completed!</h2>
                <p style={{ color: '#64748b', fontSize: '1.05rem', marginBottom: '2.5rem', maxWidth: '400px', lineHeight: '1.5' }}>
                  You scored <strong>+{quizQuestions.length * 10} XP</strong> and successfully finished the <strong>"{activeTopic}"</strong> quiz. Keep going to unlock the next chapter!
                </p>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button className="btn-icon-outline" onClick={resetMCQ}>Retry Quiz</button>
                  <button className="btn-solid-submit" style={{ background: '#2563eb' }} onClick={() => navigate('/roadmap/english')}>
                    Return to Roadmap <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* --- VIEW: WORD OF THE DAY --- */}
            {activeView === 'wotd' && (
              <div className="prac-card border-left-purple fade-in">
                <div className="prac-card-header">
                  <h3 className="prac-card-title"><BookOpen size={20} className="text-purple"/> Word of the Day</h3>
                  <span className="tag-lang bg-purple-light text-purple">Active Module</span>
                </div>
                <div className="prac-card-body">
                  <div className="wotd-content">
                    
                    <div className="wotd-top">
                      <div className="wotd-titles">
                        <h2 className="wotd-word">{wotdData.word}</h2>
                        <span className="wotd-phonetic">{wotdData.phonetic}</span>
                      </div>
                      <button className="btn-icon-outline circle-btn" onClick={() => handleListen(wotdData.word)} title="Listen to Pronunciation">
                        <Volume2 size={22} className="text-purple"/>
                      </button>
                    </div>
                    
                    <div className="wotd-dictionary-box">
                      <h4 className="dict-label">Definition</h4>
                      <p className="dict-def">{wotdData.def}</p>
                      
                      <h4 className="dict-label mt-3">Example</h4>
                      <p className="dict-example">{wotdData.example}</p>
                    </div>

                    <div className="wotd-actions">
                      <button 
                        className={`btn-solid-purple ${flashcardAdded ? 'added' : ''}`} 
                        onClick={() => {
                          setFlashcardAdded(true);
                          setScore(prev => prev + 5);
                        }}
                        disabled={flashcardAdded}
                      >
                        {flashcardAdded ? <CheckCircle2 size={18}/> : <PlusCircle size={18}/>}
                        {flashcardAdded ? "Added to Flashcards (+5 XP)" : "Add to Flashcards"}
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            )}

          </div>

          {/* RIGHT COL: AI Tutor Chat */}
          <div className="prac-right-col">
            <div className="dash-card ai-tutor-card full-height-card">
              <div className="ai-header">
                <h3>English Tutor</h3>
                <span className="status-online"><span className="dot"></span> Online</span>
              </div>
              
              <div className="ai-chat-messages">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`chat-bubble ${msg.sender}`}>
                    {msg.text.split('\n').map((line, i) => (
                      <React.Fragment key={i}>{line}<br/></React.Fragment>
                    ))}
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              <div className="ai-chat-bottom-area">
                <div className="mini-robot-wrapper">
                  <div className="robot-scale-container">
                    <div className="css-robot">
                       <div className="robot-arm left"></div>
                       <div className="robot-head">
                           <div className="robot-face">
                               <div className="robot-eye left"></div>
                               <div className="robot-eye right"></div>
                           </div>
                       </div>
                       <div className="robot-body">
                           <div className="robot-core"><span className="core-text">G</span></div>
                       </div>
                       <div className="robot-arm right"></div>
                    </div>
                    <div className="robot-base"></div>
                  </div>
                </div>

                <div className="ai-input glass-input">
                  <input 
                    type="text" 
                    placeholder="Ask your English tutor..." 
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                  />
                  <button className="send-btn" onClick={handleSendChat}><Send size={14} color="#2563eb" /></button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default EnglishPractice;