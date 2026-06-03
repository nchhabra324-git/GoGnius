import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Camera, Mail, Phone, User, LogOut, ArrowLeft } from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
      setUser(currentUser);
    } else {
      navigate('/auth');
    }
  }, [navigate]);

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const updatedUser = { ...user, photo: e.target.result };
        setUser(updatedUser);
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogout = () => {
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
