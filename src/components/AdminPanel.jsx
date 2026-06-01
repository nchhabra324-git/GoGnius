import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './AdminPanel.css';
import { 
  LayoutDashboard, Users, FileText, Sparkles, Settings, 
  Search, Bell, ChevronDown, UploadCloud, Edit3, Trash2, 
  TrendingUp, ArrowLeft, PlusCircle, CheckCircle2, Shield,
  Cpu, AlertOctagon, Activity
} from 'lucide-react';

// Mock Data
const studentsData = [
  { id: 101, name: "Swayam Manocha", batch: "Advanced", streak: 12, xp: 11900, status: "Active" },
  { id: 102, name: "Elena Rostova", batch: "Elite", streak: 45, xp: 14520, status: "Active" },
  { id: 103, name: "James Wilson", batch: "Intermediate", streak: 2, xp: 4200, status: "Inactive" },
  { id: 104, name: "Aisha Patel", batch: "Advanced", streak: 18, xp: 13450, status: "Active" },
];

const assignmentsList = [
  { id: 1, title: "Descriptive Essay", subject: "English", submissions: 145, status: "Active" },
  { id: 2, title: "Calculus Limits", subject: "Maths", submissions: 89, status: "Active" },
  { id: 3, title: "Syllogisms Basics", subject: "Aptitude", submissions: 210, status: "Closed" },
];

const aiLogs = [
  { id: "AI-902", user: "James Wilson", prompt: "Write my essay for me on global warming.", flag: "Academic Dishonesty", risk: "High" },
  { id: "AI-903", user: "Aisha Patel", prompt: "Why is my code failing here?", flag: "None", risk: "Safe" },
  { id: "AI-904", user: "Unknown_88", prompt: "How to bypass the payment gateway?", flag: "Security Alert", risk: "Critical" },
];

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('AIOps');

  return (
    <div className="dash-layout">
      
      {/* Admin Sidebar */}
      <aside className="dash-sidebar admin-sidebar">
        <div className="dash-logo">Go<span className="text-green">Gnius</span> <span className="admin-badge">ADMIN</span></div>
        <nav className="dash-nav">
          <button className={`dash-nav-item ${activeTab === 'Overview' ? 'active' : ''}`} onClick={() => setActiveTab('Overview')}><LayoutDashboard size={18} /> Overview</button>
          <button className={`dash-nav-item ${activeTab === 'Students' ? 'active' : ''}`} onClick={() => setActiveTab('Students')}><Users size={18} /> Students & Performance</button>
          <button className={`dash-nav-item ${activeTab === 'Assignments' ? 'active' : ''}`} onClick={() => setActiveTab('Assignments')}><FileText size={18} /> Assignments Manager</button>
          <button className={`dash-nav-item ${activeTab === 'Content' ? 'active' : ''}`} onClick={() => setActiveTab('Content')}><Sparkles size={18} /> Content & Challenges</button>
          <button className={`dash-nav-item ${activeTab === 'AIOps' ? 'active' : ''}`} onClick={() => setActiveTab('AIOps')}><Cpu size={18} /> AI Operations</button>
          <button className={`dash-nav-item ${activeTab === 'Settings' ? 'active' : ''}`} onClick={() => setActiveTab('Settings')}><Settings size={18} /> System Settings</button>
        </nav>
        
        <div className="dash-premium bg-slate">
          <Shield size={20} color="#3b82f6" className="premium-icon" />
          <h4>Admin Portal</h4>
          <p>System operations and content management.</p>
          <Link to="/dashboard" className="btn-upgrade bg-dark-blue">Exit to App</Link>
        </div>
      </aside>

      {/* Admin Main Area */}
      <main className="dash-main">
        
        {/* Header */}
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

        {/* Content Body */}
        <div className="admin-body">
          
          <div className="welcome-text mb-4">
            <h2>Admin Dashboard ⚙️</h2>
            <p>Manage platform content, evaluate student performance, and monitor AI systems.</p>
          </div>

          {/* TAB: OVERVIEW */}
          {activeTab === 'Overview' && (
            <div className="admin-tab-content">
              <div className="dash-kpi-grid">
                <div className="kpi-card hover-lift">
                  <div className="kpi-icon-wrap bg-blue-light"><Users size={22} className="text-blue"/></div>
                  <div className="kpi-info">
                    <span>Total Students</span>
                    <strong>1,248</strong>
                    <p className="trend-text text-green"><TrendingUp size={14}/> +12% this month</p>
                  </div>
                </div>
                <div className="kpi-card hover-lift">
                  <div className="kpi-icon-wrap bg-green-light"><CheckCircle2 size={22} className="text-green"/></div>
                  <div className="kpi-info">
                    <span>Assignments Submitted</span>
                    <strong>8,492</strong>
                    <p className="trend-text text-gray">Across all batches</p>
                  </div>
                </div>
                <div className="kpi-card hover-lift">
                  <div className="kpi-icon-wrap bg-orange-light"><Sparkles size={22} className="text-orange"/></div>
                  <div className="kpi-info">
                    <span>Avg. Platform XP</span>
                    <strong>8,450</strong>
                    <p className="trend-text text-green"><TrendingUp size={14}/> +450 from last week</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: STUDENTS */}
          {activeTab === 'Students' && (
            <div className="admin-tab-content">
              <div className="dash-card">
                <div className="card-header-flex">
                  <h3>Student Directory & Performance</h3>
                  <button className="btn-outline-admin"><Search size={14}/> Filter Students</button>
                </div>
                <div className="data-table-wrapper">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Student ID</th>
                        <th>Name</th>
                        <th>Current Batch</th>
                        <th>Streak</th>
                        <th>Total XP</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {studentsData.map(student => (
                        <tr key={student.id}>
                          <td className="text-gray">#{student.id}</td>
                          <td><strong>{student.name}</strong></td>
                          <td><span className="badge-batch">{student.batch}</span></td>
                          <td><span className="text-orange font-bold">{student.streak} Days</span></td>
                          <td>{student.xp.toLocaleString()}</td>
                          <td><span className={`status-dot ${student.status === 'Active' ? 'bg-green' : 'bg-red'}`}></span> {student.status}</td>
                          <td>
                            <div className="action-row">
                              <button className="icon-btn text-blue"><LayoutDashboard size={16}/></button>
                              <button className="icon-btn text-gray"><Edit3 size={16}/></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB: ASSIGNMENTS */}
          {activeTab === 'Assignments' && (
            <div className="admin-tab-content row-split">
              <div className="dash-card flex-2">
                <div className="card-header-flex">
                  <h3>Active Assignments</h3>
                </div>
                <div className="data-table-wrapper">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Subject</th>
                        <th>Submissions</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {assignmentsList.map(assign => (
                        <tr key={assign.id}>
                          <td><strong>{assign.title}</strong></td>
                          <td>{assign.subject}</td>
                          <td>{assign.submissions}</td>
                          <td><span className={`badge ${assign.status === 'Active' ? 'bg-green-light text-green' : 'bg-gray-light text-gray'}`}>{assign.status}</span></td>
                          <td>
                            <div className="action-row">
                              <button className="icon-btn text-blue"><Edit3 size={16}/></button>
                              <button className="icon-btn text-red"><Trash2 size={16}/></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="dash-card flex-1">
                <div className="card-header-flex">
                  <h3>Upload New Assignment</h3>
                </div>
                <form className="admin-form">
                  <div className="form-group">
                    <label>Assignment Title</label>
                    <input type="text" placeholder="e.g. Advanced Calculus Test" className="glass-input-admin" />
                  </div>
                  <div className="form-group">
                    <label>Subject Category</label>
                    <select className="glass-input-admin">
                      <option>English</option>
                      <option>Maths</option>
                      <option>Aptitude</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Upload File / Document</label>
                    <div className="upload-dropzone">
                      <UploadCloud size={24} className="text-gray mb-2"/>
                      <span>Drag & drop files here</span>
                      <span className="text-xs text-gray">PDF, DOCX, CSV up to 10MB</span>
                    </div>
                  </div>
                  <button type="button" className="btn-solid-admin w-100 mt-2"><PlusCircle size={16}/> Publish Assignment</button>
                </form>
              </div>
            </div>
          )}

          {/* TAB: CONTENT */}
          {activeTab === 'Content' && (
            <div className="admin-tab-content row-split">
              <div className="dash-card flex-1">
                <div className="card-header-flex">
                  <h3>Update Word of the Day</h3>
                </div>
                <form className="admin-form">
                  <div className="form-group">
                    <label>Word</label>
                    <input type="text" defaultValue="Ephemeral" className="glass-input-admin" />
                  </div>
                  <div className="form-group row-group">
                    <div className="col">
                      <label>Phonetic</label>
                      <input type="text" defaultValue="/əˈfem(ə)rəl/" className="glass-input-admin" />
                    </div>
                    <div className="col">
                      <label>Type</label>
                      <input type="text" defaultValue="Adjective" className="glass-input-admin" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Definition</label>
                    <textarea rows="2" defaultValue="Lasting for a very short time; transient." className="glass-input-admin"></textarea>
                  </div>
                  <div className="form-group">
                    <label>Example Sentence</label>
                    <input type="text" defaultValue="Fashions are ephemeral." className="glass-input-admin" />
                  </div>
                  <button type="button" className="btn-solid-admin w-100 mt-2"><Edit3 size={16}/> Update Word</button>
                </form>
              </div>

              <div className="dash-card flex-1">
                <div className="card-header-flex">
                  <h3>Create Global Challenge</h3>
                </div>
                <form className="admin-form">
                  <div className="form-group">
                    <label>Challenge Title</label>
                    <input type="text" placeholder="e.g. 7-Day Vocab Streak" className="glass-input-admin" />
                  </div>
                  <div className="form-group row-group">
                    <div className="col">
                      <label>Subject</label>
                      <select className="glass-input-admin">
                        <option>English</option><option>Maths</option><option>Aptitude</option>
                      </select>
                    </div>
                    <div className="col">
                      <label>XP Reward</label>
                      <input type="number" placeholder="500" className="glass-input-admin" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Goal Description</label>
                    <textarea rows="3" placeholder="Learn 10 new words every day..." className="glass-input-admin"></textarea>
                  </div>
                  <button type="button" className="btn-solid-admin w-100 mt-2"><PlusCircle size={16}/> Broadcast Challenge</button>
                </form>
              </div>
            </div>
          )}

          {/* TAB: AI OPERATIONS */}
          {activeTab === 'AIOps' && (
            <div className="admin-tab-content">
              
              {/* AI KPIs */}
              <div className="dash-kpi-grid">
                <div className="kpi-card hover-lift ai-glow">
                  <div className="kpi-icon-wrap bg-purple-light"><Cpu size={22} className="text-purple"/></div>
                  <div className="kpi-info">
                    <span>LLM Tokens Used</span>
                    <strong>2.4M</strong>
                    <p className="trend-text text-purple"><Activity size={14}/> Normal Volume</p>
                  </div>
                </div>
                <div className="kpi-card hover-lift">
                  <div className="kpi-icon-wrap bg-blue-light"><LayoutDashboard size={22} className="text-blue"/></div>
                  <div className="kpi-info">
                    <span>Active Tutor Sessions</span>
                    <strong>142</strong>
                    <p className="trend-text text-green">Live right now</p>
                  </div>
                </div>
                <div className="kpi-card hover-lift border-red">
                  <div className="kpi-icon-wrap bg-red-light"><AlertOctagon size={22} className="text-red"/></div>
                  <div className="kpi-info">
                    <span>Flagged Prompts</span>
                    <strong>12</strong>
                    <p className="trend-text text-red">Requires admin review</p>
                  </div>
                </div>
              </div>

              {/* Flagged AI Logs */}
              <div className="dash-card mt-2">
                <div className="card-header-flex">
                  <h3>AI Conversation Moderation</h3>
                  <button className="btn-outline-admin">Export Logs</button>
                </div>
                <div className="data-table-wrapper">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Session ID</th>
                        <th>Student</th>
                        <th>Prompt Snippet</th>
                        <th>System Flag</th>
                        <th>Risk Level</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {aiLogs.map(log => (
                        <tr key={log.id}>
                          <td className="text-gray">{log.id}</td>
                          <td><strong>{log.user}</strong></td>
                          <td><span className="prompt-snippet">"{log.prompt}"</span></td>
                          <td>
                            {log.flag === 'None' ? 
                              <span className="text-gray">No Flag</span> : 
                              <span className="text-red font-bold">{log.flag}</span>
                            }
                          </td>
                          <td>
                            <span className={`badge ${log.risk === 'Safe' ? 'bg-green-light text-green' : log.risk === 'High' ? 'bg-orange-light text-orange' : 'bg-red-light text-red'}`}>
                              {log.risk}
                            </span>
                          </td>
                          <td>
                            <div className="action-row">
                              <button className="icon-btn text-blue">Review</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* TAB: SETTINGS */}
          {activeTab === 'Settings' && (
            <div className="admin-tab-content row-split">
              <div className="dash-card flex-2">
                <div className="card-header-flex">
                  <h3>Global Platform Controls</h3>
                </div>
                
                <div className="settings-list">
                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>Maintenance Mode</h4>
                      <p>Disable student access to the dashboard. Admins can still log in.</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                  
                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>Allow New Registrations</h4>
                      <p>Enable or disable the sign-up form on the landing page.</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>Enable AI Tutor</h4>
                      <p>Master kill-switch for the LLM integration across the entire platform.</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>

                <div className="card-header-flex mt-4" style={{marginTop: '2rem'}}>
                  <h3>General Information</h3>
                </div>
                <form className="admin-form">
                  <div className="form-group row-group">
                    <div className="col">
                      <label>Platform Name</label>
                      <input type="text" defaultValue="GoGnius" className="glass-input-admin" />
                    </div>
                    <div className="col">
                      <label>Support Email</label>
                      <input type="email" defaultValue="support@gognius.edu" className="glass-input-admin" />
                    </div>
                  </div>
                  <button type="button" className="btn-solid-admin mt-2" style={{width: 'max-content'}}><CheckCircle2 size={16}/> Save Settings</button>
                </form>
              </div>

              <div className="dash-card flex-1 bg-slate">
                <div className="card-header-flex">
                  <h3>System Status</h3>
                </div>
                <div className="sys-status-list">
                  <div className="sys-item">
                    <span>Database Connection</span>
                    <span className="status-dot bg-green"></span>
                  </div>
                  <div className="sys-item">
                    <span>OpenAI API Status</span>
                    <span className="status-dot bg-green"></span>
                  </div>
                  <div className="sys-item">
                    <span>Storage Capacity</span>
                    <strong>45% Used</strong>
                  </div>
                  <div className="sys-item">
                    <span>Current Version</span>
                    <strong>v2.4.1 (Stable)</strong>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default AdminPanel;