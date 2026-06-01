import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Practice.css'; 
import { 
  Home, BookOpen, FileText, Trophy, Target, Activity, 
  Search, Bell, ChevronDown, Zap, ArrowLeft, Mic, Play, 
  SquareAsterisk, CheckCircle2, Type, Send, Volume2, Flame, Award, XCircle
} from 'lucide-react';

// Massive 20-Question Bank covering the Advanced English Roadmap
const mcqQuestions = [
  {
    question: "Select the correct verb tense to complete the sentence:",
    prompt: "By the time we arrived at the station, the train ________.",
    options: ["has already left", "had already left", "already left", "was already leaving"],
    correctIndex: 1,
    explanation: "We use the Past Perfect ('had left') for an action that happened before another past action ('arrived')."
  },
  {
    question: "Choose the correct conditional form:",
    prompt: "If I ________ about the meeting, I would have attended.",
    options: ["knew", "have known", "had known", "know"],
    correctIndex: 2,
    explanation: "This is a Third Conditional sentence. It uses 'If + Past Perfect' (had known) and 'would have + past participle' (would have attended)."
  },
  {
    question: "Identify the correct subject-verb agreement:",
    prompt: "Neither the manager nor the employees ________ aware of the sudden policy change.",
    options: ["was", "were", "has", "is"],
    correctIndex: 1,
    explanation: "When using 'Neither/Nor', the verb must agree with the noun closest to it (employees -> were)."
  },
  {
    question: "Select the appropriate preposition:",
    prompt: "She has been looking forward ________ meeting you.",
    options: ["to", "for", "at", "on"],
    correctIndex: 0,
    explanation: "The phrasal verb 'look forward to' is always followed by a noun or gerund (meeting)."
  },
  {
    question: "Choose the word that best fits the context:",
    prompt: "The politician's speech was so ________ that the audience was moved to tears.",
    options: ["ephemeral", "eloquent", "apathetic", "notorious"],
    correctIndex: 1,
    explanation: "'Eloquent' means fluent or persuasive in speaking or writing."
  },
  {
    question: "Complete the sentence with the correct phrasal verb:",
    prompt: "We need to ________ the meeting until next week because of the storm.",
    options: ["put off", "put out", "put up", "put away"],
    correctIndex: 0,
    explanation: "'Put off' means to postpone or delay an event."
  },
  {
    question: "Select the correct article:",
    prompt: "Despite his background, he is ________ honest man who always speaks the truth.",
    options: ["a", "an", "the", "no article needed"],
    correctIndex: 1,
    explanation: "We use 'an' before words that begin with a vowel sound. 'Honest' begins with a silent 'h', creating an 'o' vowel sound."
  },
  {
    question: "Fix the dangling modifier:",
    prompt: "Walking down the street, ________.",
    options: ["the trees were beautiful", "the trees looked beautiful", "John saw the beautiful trees", "beautiful trees were seen by John"],
    correctIndex: 2,
    explanation: "A modifier must logically attach to the subject immediately following it. John was the one walking, not the trees."
  },
  {
    question: "Identify the passive voice:",
    prompt: "Which of the following sentences is written in the passive voice?",
    options: ["The chef cooked a delicious meal.", "A delicious meal was cooked by the chef.", "The chef is cooking a meal.", "The chef has cooked a meal."],
    correctIndex: 1,
    explanation: "In passive voice, the target of the action (the meal) is positioned as the subject of the sentence."
  },
  {
    question: "Complete the subjunctive conditional:",
    prompt: "If I ________ rich, I would travel the world.",
    options: ["am", "was", "were", "have been"],
    correctIndex: 2,
    explanation: "In hypothetical or unreal Second Conditional sentences, 'were' is used for all subjects (I, he, she, it)."
  },
  {
    question: "Complete the idiom:",
    prompt: "When she found out she got the promotion, she was over the ________.",
    options: ["sun", "stars", "moon", "clouds"],
    correctIndex: 2,
    explanation: "'Over the moon' is an idiom meaning extremely happy or delighted."
  },
  {
    question: "Choose the correct conjunction:",
    prompt: "________ he was incredibly tired, he finished the project on time.",
    options: ["Despite", "Although", "However", "Because"],
    correctIndex: 1,
    explanation: "'Although' is used to introduce a subordinate clause expressing a contrast. 'Despite' requires a noun phrase, not a full clause."
  },
  {
    question: "One-Word Substitution:",
    prompt: "A person who is completely indifferent to pleasure or pain is called a ________.",
    options: ["stoic", "cynic", "pessimist", "hypocrite"],
    correctIndex: 0,
    explanation: "A 'stoic' is someone who endures pain or hardship without showing their feelings or complaining."
  },
  {
    question: "Pronoun Agreement:",
    prompt: "Everyone must bring ________ own laptop to the coding workshop.",
    options: ["their", "his", "ones", "there"],
    correctIndex: 0,
    explanation: "'Their' is widely accepted as a singular, gender-neutral pronoun to refer back to indefinite pronouns like 'everyone'."
  },
  {
    question: "Commonly Confused Words:",
    prompt: "The new software update will significantly ________ the system's performance.",
    options: ["affect", "effect", "infect", "defect"],
    correctIndex: 0,
    explanation: "'Affect' is usually a verb meaning 'to influence', whereas 'effect' is usually a noun meaning 'a result'."
  },
  {
    question: "Question Tags:",
    prompt: "You're coming to the graduation party tonight, ________?",
    options: ["aren't you", "isn't it", "don't you", "won't you"],
    correctIndex: 0,
    explanation: "Positive statements take a negative question tag using the same auxiliary verb ('are' -> 'aren't')."
  },
  {
    question: "Parallelism:",
    prompt: "She likes hiking, swimming, and ________.",
    options: ["to ride a bike", "ride a bike", "bicycling", "to bicycling"],
    correctIndex: 2,
    explanation: "Parallel structure requires items in a list to use the same grammatical form (hiking, swimming, bicycling)."
  },
  {
    question: "Adjectives vs. Adverbs:",
    prompt: "He completed the analytical task ________ than anyone else in the team.",
    options: ["more quickly", "quicker", "most quickly", "quickest"],
    correctIndex: 0,
    explanation: "'Quickly' is an adverb modifying the verb 'completed'. The comparative form of adverbs ending in -ly requires 'more'."
  },
  {
    question: "Vocabulary (Synonyms):",
    prompt: "Choose the synonym for 'Meticulous'.",
    options: ["Careless", "Sloppy", "Thorough", "Hasty"],
    correctIndex: 2,
    explanation: "'Meticulous' means showing great attention to detail; very careful and precise (thorough)."
  },
  {
    question: "Relative Pronouns:",
    prompt: "The book ________ you lent me last week was absolutely fascinating.",
    options: ["who", "whom", "which", "whose"],
    correctIndex: 2,
    explanation: "'Which' (or 'that') is used as a relative pronoun to refer to objects and animals."
  }
];

const EnglishPractice = () => {
  // Global Score
  const [score, setScore] = useState(140);

  // MCQ State
  const [qIndex, setQIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);

  // AI Speaker State
  const targetPhrase = "The quick brown fox jumps over the lazy dog.";
  const [isRecording, setIsRecording] = useState(false);
  const [speechFeedback, setSpeechFeedback] = useState("");

  // Typing State
  const transcriptTarget = "Technology is evolving faster than ever before.";
  const [typedText, setTypedText] = useState("");
  const [typingFeedback, setTypingFeedback] = useState(null);

  // Chat State
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: "Hi Swayam! 👋\n\nI am your dedicated English tutor. We can practice conversational fluency, review grammar rules, or I can quiz you on vocabulary. \n\nWhat shall we do?" }
  ]);
  const chatEndRef = useRef(null);

  // Scroll chat to bottom automatically
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // --- MCQ Logic ---
  const handleOptionClick = (idx) => {
    if (showExplanation) return; 
    setSelectedAnswer(idx);
    setShowExplanation(true);
    if (idx === mcqQuestions[qIndex].correctIndex) {
      setScore(prev => prev + 10);
    }
  };

  const handleNextQuestion = () => {
    if (qIndex < mcqQuestions.length - 1) {
      setQIndex(qIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const resetMCQ = () => {
    setQIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
  };

  // --- AI Speaker Logic ---
  const handleListen = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const handleRecord = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Speech recognition is not supported in this browser. Please use Google Chrome.");
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    
    recognition.onstart = () => {
      setIsRecording(true);
      setSpeechFeedback("Listening...");
    };
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      const cleanTranscript = transcript.toLowerCase().replace(/[^a-z ]/g, '');
      const cleanTarget = targetPhrase.toLowerCase().replace(/[^a-z ]/g, '');
      
      if (cleanTranscript === cleanTarget) {
        setSpeechFeedback("Perfect pronunciation! +10 Points");
        setScore(prev => prev + 10);
      } else {
        setSpeechFeedback(`I heard: "${transcript}". Keep practicing!`);
      }
    };
    
    recognition.onerror = () => setSpeechFeedback("Could not hear you perfectly. Try speaking a bit louder.");
    recognition.onend = () => setIsRecording(false);
    recognition.start();
  };

  // --- Typing Logic ---
  const handleTypingSubmit = () => {
    const cleanTyped = typedText.toLowerCase().trim().replace(/[^a-z ]/g, '');
    const cleanTarget = transcriptTarget.toLowerCase().trim().replace(/[^a-z ]/g, '');
    
    if (!cleanTyped) {
      setTypingFeedback({ type: 'error', msg: "Please type something first!" });
      return;
    }
    if (cleanTyped === cleanTarget) {
      setTypingFeedback({ type: 'success', msg: "Perfect transcription! +20 Points" });
      setScore(prev => prev + 20);
    } else {
      setTypingFeedback({ type: 'error', msg: "Not quite right. Listen again and check your spelling." });
    }
  };

  // --- Chat Logic ---
  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    setChatMessages(prev => [...prev, { sender: 'user', text: chatInput }]);
    setChatInput("");
    
    // Simulate AI response
    setTimeout(() => {
      setChatMessages(prev => [...prev, { 
        sender: 'bot', 
        text: "That sounds great! I'm analyzing your request and preparing a custom exercise for you right now." 
      }]);
    }, 1000);
  };

  return (
    <div className="layout-base">
      
      {/* Sidebar */}
      <aside className="sidebar-base">
        <div className="logo-base">Go<span className="text-green">Gnius</span></div>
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

      {/* Main Content */}
      <main className="main-base">
        
        {/* Header */}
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

        {/* Practice Layout */}
        <div className="prac-body">
          
          {/* LEFT COL: Widgets */}
          <div className="prac-left-col">
            <div className="prac-header-row">
              <Link to="/roadmap/english" className="rm-back-link"><ArrowLeft size={16} /> Back to English Roadmap</Link>
              <div className="prac-header-content">
                <div className="prac-title-info">
                  <h2>English Practice Lab 🗣️</h2>
                  <p>Improve your fluency, grammar, and vocabulary in real-time.</p>
                </div>
                <div className="header-stats">
                  <div className="stat-pill hover-lift">
                    <Flame size={16} color="#059669" />
                    <div className="pill-text"><strong>12</strong><span>Day Streak</span></div>
                  </div>
                  <div className="stat-pill hover-lift">
                    <Award size={16} color="#059669" />
                    <div className="pill-text"><strong>Advanced</strong><span>Current Batch</span></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="prac-widgets-grid">
              
              {/* Widget 1: AI Speaker */}
              <div className="prac-card hover-lift">
                <div className="prac-card-header">
                  <h3><Mic size={16} className="text-blue"/> AI Pronunciation Coach</h3>
                  <span className="tag-lang english-theme">Module 4</span>
                </div>
                <div className="speaker-content">
                  <p className="prompt-text">Read the following sentence aloud:</p>
                  <blockquote className="target-phrase">"{targetPhrase}"</blockquote>
                  
                  {speechFeedback && (
                    <p className={`feedback-text ${speechFeedback.includes('Perfect') ? 'text-green' : 'text-blue'}`}>
                      {speechFeedback}
                    </p>
                  )}

                  <div className="speaker-actions">
                    <button className="btn-icon-outline" onClick={() => handleListen(targetPhrase)}>
                      <Volume2 size={16}/> Listen
                    </button>
                    <button className={`btn-mic-record ${isRecording ? 'recording' : ''}`} onClick={handleRecord}>
                      <Mic size={20} color="white"/>
                    </button>
                  </div>
                </div>
              </div>

              {/* Widget 2: Word of the Day */}
              <div className="prac-card hover-lift">
                <div className="prac-card-header">
                  <h3><BookOpen size={16} className="text-green"/> Word of the Day</h3>
                  <span className="tag-lang english-theme">Vocab</span>
                </div>
                <div className="wotd-content">
                  <div className="word-header">
                    <h2>Ephemeral <Volume2 size={18} className="text-green cursor-pointer" onClick={() => handleListen('Ephemeral')}/></h2>
                    <span className="phonetic">/əˈfem(ə)rəl/ • Adjective</span>
                  </div>
                  <p className="word-def">Lasting for a very short time; transient.</p>
                  <div className="word-example">
                    <strong>Example:</strong> "Fashions are ephemeral."
                  </div>
                  <button className="btn-text-action mt-auto">+ Add to Flashcards</button>
                </div>
              </div>

              {/* Widget 3: Dynamic Grammar MCQ */}
              <div className="prac-card span-full hover-lift mcq-widget">
                <div className="prac-card-header">
                  <h3><SquareAsterisk size={16} className="text-orange"/> Grammar Challenge</h3>
                  <span className="prac-score">Total Score: <strong>{score}</strong></span>
                </div>
                <div className="mcq-content">
                  <p className="question-text">Question {qIndex + 1} of {mcqQuestions.length}: {mcqQuestions[qIndex].question}</p>
                  <h4 className="sentence-prompt">{mcqQuestions[qIndex].prompt}</h4>
                  
                  <div className="options-grid">
                    {mcqQuestions[qIndex].options.map((opt, idx) => {
                      let btnClass = "mcq-option ";
                      if (showExplanation) {
                        if (idx === mcqQuestions[qIndex].correctIndex) btnClass += "correct ";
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
                      <div className={`mcq-explanation ${selectedAnswer === mcqQuestions[qIndex].correctIndex ? 'success-bg' : 'error-bg'}`}>
                        {selectedAnswer === mcqQuestions[qIndex].correctIndex ? 
                          <CheckCircle2 size={18} className="text-green flex-shrink-0" /> : 
                          <XCircle size={18} className="text-red flex-shrink-0" />
                        }
                        <span><strong>{selectedAnswer === mcqQuestions[qIndex].correctIndex ? "Correct!" : "Incorrect."}</strong> {mcqQuestions[qIndex].explanation}</span>
                      </div>
                      
                      {qIndex < mcqQuestions.length - 1 ? (
                        <button className="btn-solid-blue flex-shrink-0" onClick={handleNextQuestion}>Next Question</button>
                      ) : (
                        <button className="btn-outline-base flex-shrink-0" onClick={resetMCQ}>Restart Quiz</button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Widget 4: Typing Practice */}
              <div className="prac-card span-full hover-lift typing-widget">
                <div className="prac-card-header">
                  <h3><Type size={16} className="text-blue"/> Transcription Practice</h3>
                  {typingFeedback && (
                    <span className={`feedback-tag ${typingFeedback.type === 'success' ? 'tag-green' : 'tag-red'}`}>
                      {typingFeedback.msg}
                    </span>
                  )}
                </div>
                <div className="typing-content">
                  <div className="audio-prompt">
                    <button className="btn-play-audio" onClick={() => {
                        const u = new SpeechSynthesisUtterance(transcriptTarget);
                        u.rate = 0.85; // slightly slower
                        window.speechSynthesis.speak(u);
                    }}><Play size={14} className="text-blue"/> Play Audio</button>
                    <span>Listen carefully and type exactly what you hear.</span>
                  </div>
                  <textarea 
                    className="typing-area" 
                    placeholder="Type the transcript here..."
                    rows="3"
                    value={typedText}
                    onChange={(e) => setTypedText(e.target.value)}
                  ></textarea>
                  <div className="typing-actions">
                    <button className="btn-outline-base" onClick={() => { setTypedText(""); setTypingFeedback(null); }}>Clear</button>
                    <button className="btn-solid-blue" onClick={handleTypingSubmit}>Submit Transcription</button>
                  </div>
                </div>
              </div>

            </div>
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
                {/* Visual Robot */}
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