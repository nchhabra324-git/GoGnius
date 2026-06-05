import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';
import {
  ArrowRight, User, BookOpen, Globe, Award, MessageSquare,
  TrendingUp, CheckCircle, Target, Brain, Calculator, Lightbulb,
  Check, Star, Shield, ShieldAlert
} from 'lucide-react';

const Hero = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setUser(null);
          return;
        }
        const res = await fetch('https://gognius.onrender.com/api/profile', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data);
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchUser();
  }, []);

  return (
    <div className="landing-page">

      {/* --- STICKY NAVBAR --- */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            Go<span className="text-green">Gnius</span>
          </div>
          <ul className="nav-links">
            <li><a href="#home" className="active">Home</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#courses">Courses</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#about">About</a></li>
          </ul>
          
          {/* Admin, Dashboard & Auth Buttons */}
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button 
              onClick={() => navigate('/admin')} 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                background: 'white', 
                border: '1px solid #e2e8f0', 
                padding: '0.6rem 1.2rem', 
                borderRadius: '8px', 
                color: '#0f172a', 
                fontWeight: '600', 
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
            >
              <ShieldAlert size={16} /> Admin Panel
            </button>
            <button className="btn-primary" onClick={() => navigate('/dashboard')}>
              Dashboard <ArrowRight size={18} />
            </button>
            
            <div style={{width: '1px', height: '24px', background: '#e2e8f0', margin: '0 0.5rem'}}></div>
            
            {user ? (
              <button onClick={() => navigate('/profile')} style={{background: 'transparent', border: 'none', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: '#0f172a', fontWeight: '600', padding: 0}}>
                {user.photo ? (
                   <img src={user.photo} alt="Profile" style={{width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover', border: '2px solid white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}} />
                ) : (
                   <div style={{width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, #3b82f6, #059669)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold', border: '2px solid white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
                     {user.name.charAt(0).toUpperCase()}
                   </div>
                )}
                <span>{user.name.split(' ')[0]}</span>
              </button>
            ) : (
              <button onClick={() => navigate('/auth')} style={{ background: '#0f172a', color: 'white', padding: '0.6rem 1.2rem', borderRadius: '8px', fontWeight: '600', border: 'none', cursor: 'pointer', fontSize: '0.9rem', display: 'flex', alignItems: 'center' }}>
                Sign In
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="hero-section">
        <div className="hero-container">
          <div className="hero-main">

            {/* Left Content Area */}
            <div className="hero-text-content">
              <p className="subtitle">AI-Powered Learning Revolution</p>
              <h1 className="main-title">
                Learn Smarter,<br />
                Achieve <span className="text-green">Greatness</span>
              </h1>
              <p className="description">
                GoGnius is your AI learning companion that personalizes education, tracks progress, and helps you master skills faster.
              </p>

              <div className="button-group">
                <button className="btn-primary" onClick={() => navigate('/dashboard')}>
                  <User size={18} /> Start Learning Now
                </button>
                <a href="#courses" className="btn-secondary" style={{ textDecoration: 'none' }}>
                  Explore Courses
                </a>
              </div>

              <div className="social-proof">
                <div className="avatars">
                  <div className="avatar bg-gray-200"></div>
                  <div className="avatar bg-gray-300"></div>
                  <div className="avatar bg-gray-400"></div>
                  <div className="avatar bg-gray-500"></div>
                </div>
                <p className="proof-text">
                  Join <strong>50,000+</strong> learners already<br />growing with GoGnius
                </p>
              </div>
            </div>

            {/* Right Robot Area */}
            <div className="hero-visual">
              <div className="robot-wrapper">
                <div className="robot-base"></div>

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

                {/* Floating Features Cards */}
                <div className="floating-card card-tl">
                  <div className="icon-box"><MessageSquare size={16} /></div>
                  <div className="card-text">
                    <h4>AI Tutor</h4>
                    <p>Personalized guidance 24/7</p>
                  </div>
                </div>

                <div className="floating-card card-bl">
                  <div className="icon-box"><TrendingUp size={16} /></div>
                  <div className="card-text">
                    <h4>Real-time Feedback</h4>
                    <p>Instant insights to improve</p>
                  </div>
                </div>

                <div className="floating-card card-tr">
                  <div className="icon-box"><Target size={16} /></div>
                  <div className="card-text">
                    <h4>Smart Paths</h4>
                    <p>Adaptive learning roadmaps</p>
                  </div>
                </div>

                <div className="floating-card card-br">
                  <div className="icon-box"><CheckCircle size={16} /></div>
                  <div className="card-text">
                    <h4>Skill Mastery</h4>
                    <p>Build, practice, and master</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Stats Container */}
          <div className="stats-container">
            <div className="stat-item">
              <div className="stat-icon"><User size={24} color="#059669" /></div>
              <div className="stat-text"><h3>50K+</h3><p>Active Learners</p></div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-icon"><BookOpen size={24} color="#059669" /></div>
              <div className="stat-text"><h3>1,200+</h3><p>Expert Courses</p></div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-icon"><Award size={24} color="#059669" /></div>
              <div className="stat-text"><h3>98.6%</h3><p>Success Rate</p></div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-icon"><Globe size={24} color="#059669" /></div>
              <div className="stat-text"><h3>150+</h3><p>Countries</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section id="features" className="page-section bg-light">
        <div className="section-container">
          <div className="section-header">
            <span className="subtitle">Why Choose Us</span>
            <h2>Supercharge Your Learning</h2>
            <p>Our platform is built with cutting-edge AI to adapt to your unique learning style.</p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="f-icon-wrap"><Brain size={24} /></div>
              <h3>AI-Powered Tutor</h3>
              <p>Get 24/7 personalized help, code reviews, and essay corrections instantly.</p>
            </div>
            <div className="feature-card">
              <div className="f-icon-wrap"><TrendingUp size={24} /></div>
              <h3>Adaptive Roadmaps</h3>
              <p>Your curriculum evolves based on your strengths and weaknesses in real-time.</p>
            </div>
            <div className="feature-card">
              <div className="f-icon-wrap"><Shield size={24} /></div>
              <h3>Verified Certificates</h3>
              <p>Earn industry-recognized certificates upon completing our premium modules.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- COURSES SECTION --- */}
      <section id="courses" className="page-section">
        <div className="section-container">
          <div className="section-header">
            <span className="subtitle">Top Curriculums</span>
            <h2>Master Your Core Skills</h2>
            <p>Choose from our specialized tracks designed for ultimate comprehension.</p>
          </div>

          <div className="courses-grid">
            {/* English Course */}
            <div className="course-card">
              <div className="course-img english-bg">
                <BookOpen size={48} color="white" />
              </div>
              <div className="course-body">
                <div className="course-meta">
                  <span className="tag">Languages</span>
                  <span className="rating"><Star size={14} className="fill-yellow" /> 4.9</span>
                </div>
                <h3>Advanced English Communication</h3>
                <p>Master grammar, vocabulary, and fluent speaking with real-time AI voice feedback.</p>
                <ul className="course-perks">
                  <li><Check size={14} className="text-green" /> Native accent training</li>
                  <li><Check size={14} className="text-green" /> Real-time grammar correction</li>
                </ul>
                <button className="btn-outline-green" onClick={() => navigate('/roadmap/english')}>View Syllabus</button>
              </div>
            </div>

            {/* Maths Course */}
            <div className="course-card">
              <div className="course-img maths-bg">
                <Calculator size={48} color="white" />
              </div>
              <div className="course-body">
                <div className="course-meta">
                  <span className="tag">Academics</span>
                  <span className="rating"><Star size={14} className="fill-yellow" /> 4.8</span>
                </div>
                <h3>Foundations of Mathematics</h3>
                <p>From algebra to advanced calculus, learn step-by-step with interactive problem solving.</p>
                <ul className="course-perks">
                  <li><Check size={14} className="text-green" /> Step-by-step breakdowns</li>
                  <li><Check size={14} className="text-green" /> Infinite practice quizzes</li>
                </ul>
                <button className="btn-outline-green" onClick={() => navigate('/roadmap/maths')}>View Syllabus</button>
              </div>
            </div>

            {/* Aptitude Course */}
            <div className="course-card">
              <div className="course-img aptitude-bg">
                <Lightbulb size={48} color="white" />
              </div>
              <div className="course-body">
                <div className="course-meta">
                  <span className="tag">Competitive</span>
                  <span className="rating"><Star size={14} className="fill-yellow" /> 4.9</span>
                </div>
                <h3>Logical Reasoning & Aptitude</h3>
                <p>Crack competitive exams and interviews with speed-math tricks and logic puzzles.</p>
                <ul className="course-perks">
                  <li><Check size={14} className="text-green" /> Speed optimization tricks</li>
                  <li><Check size={14} className="text-green" /> Mock interview scenarios</li>
                </ul>
                <button className="btn-outline-green" onClick={() => navigate('/roadmap/aptitude')}>View Syllabus</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- PRICING SECTION --- */}
      <section id="pricing" className="page-section bg-light">
        <div className="section-container">
          <div className="section-header">
            <span className="subtitle">Pricing Plans</span>
            <h2>Invest in Your Future</h2>
            <p>Simple, transparent pricing tailored for learners at every stage.</p>
          </div>

          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>Basic Learner</h3>
              <div className="price">Free<span>/forever</span></div>
              <p className="price-desc">Perfect to get a taste of AI learning.</p>
              <ul className="pricing-features">
                <li><Check size={16} className="text-green" /> Access to basic courses</li>
                <li><Check size={16} className="text-green" /> 5 AI Chat queries per day</li>
                <li><Check size={16} className="text-green" /> Standard progress tracking</li>
                <li className="disabled"><Check size={16} /> No certificates</li>
              </ul>
              <button className="btn-secondary w-100" onClick={() => navigate('/dashboard')}>Get Started Free</button>
            </div>

            <div className="pricing-card premium">
              <div className="popular-badge">Most Popular</div>
              <h3>GoGnius Pro</h3>
              <div className="price">$12<span>/month</span></div>
              <p className="price-desc">Everything you need to master your skills.</p>
              <ul className="pricing-features">
                <li><Check size={16} className="text-green" /> Unlimited course access</li>
                <li><Check size={16} className="text-green" /> Unlimited AI Tutor assistance</li>
                <li><Check size={16} className="text-green" /> Advanced analytics & tracking</li>
                <li><Check size={16} className="text-green" /> Verified Certificates</li>
              </ul>
              <button className="btn-primary w-100" onClick={() => navigate('/dashboard')}>Upgrade to Pro</button>
            </div>
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="page-section">
        <div className="section-container about-container">
          <div className="about-text">
            <span className="subtitle">About GoGnius</span>
            <h2>Democratizing Elite Education via Artificial Intelligence</h2>
            <p>
              We built GoGnius because we believe everyone deserves a world-class, 1-on-1 tutor.
              Traditional education is a one-size-fits-all model. By leveraging state-of-the-art AI,
              we've created a platform that listens, adapts, and grows with you.
            </p>
            <p>
              Whether you are brushing up on your English grammar, diving into Calculus, or
              preparing for technical interviews, GoGnius is your personal architect for success.
            </p>
            <div className="about-stats">
              <div><strong>100+</strong><span>Hours of content</span></div>
              <div><strong>24/7</strong><span>AI Availability</span></div>
              <div><strong>50k+</strong><span>Happy users</span></div>
            </div>
          </div>
          <div className="about-visual">
            <div className="glass-panel">
              <div className="logo large">Go<span className="text-green">Gnius</span></div>
              <p>"The future of learning is personalized."</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="footer">
        <div className="section-container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="logo">Go<span className="text-green">Gnius</span></div>
              <p>Your ultimate AI learning companion.</p>
            </div>
            <div className="footer-links">
              <p>© 2026 GoGnius Education. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Hero;