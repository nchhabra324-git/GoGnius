import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Camera, Mail, Phone, User, LogOut, ArrowLeft } from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/auth');
          return;
        }
        const res = await fetch('https://gognius.onrender.com/api/profile', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data);
        } else {
          navigate('/auth');
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
  }, [navigate]);

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64Photo = e.target.result;
        try {
          const token = localStorage.getItem('token');
          await fetch('https://gognius.onrender.com/api/profile', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify({ photo: base64Photo })
          });
          setUser({ ...user, photo: base64Photo });
        } catch (err) {
          console.error(err);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="profile-layout">
      <div className="profile-container">
        <div className="profile-header">
          <Link to="/dashboard" className="back-link"><ArrowLeft size={18} /> Back to Dashboard</Link>
          <button className="logout-btn" onClick={handleLogout}><LogOut size={16} /> Logout</button>
        </div>

        <div className="profile-card">
          <div className="profile-photo-section">
            <div className="photo-wrapper">
              {user.photo ? (
                <img src={user.photo} alt="Profile" className="profile-image" />
              ) : (
                <div className="profile-image-placeholder">{user.name ? user.name.charAt(0).toUpperCase() : 'U'}</div>
              )}
              <label className="photo-edit-btn" title="Edit Profile Photo">
                <Camera size={16} />
                <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ display: 'none' }} />
              </label>
            </div>
            <h2>{user.name}</h2>
            <span className="profile-badge">Premium Member</span>
          </div>

          <div className="profile-details">
            <div className="detail-item">
              <div className="detail-icon"><User size={20} /></div>
              <div className="detail-text">
                <label>Full Name</label>
                <p>{user.name}</p>
              </div>
            </div>
            
            <div className="detail-item">
              <div className="detail-icon"><Mail size={20} /></div>
              <div className="detail-text">
                <label>Email Address</label>
                <p>{user.email}</p>
              </div>
            </div>

            <div className="detail-item">
              <div className="detail-icon"><Phone size={20} /></div>
              <div className="detail-text">
                <label>Phone Number</label>
                <p>{user.phone || 'Not provided'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
