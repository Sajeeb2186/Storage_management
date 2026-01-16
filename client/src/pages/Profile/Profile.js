import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/apiService';
import { toast } from 'react-toastify';
import './Profile.css';

const Profile = () => {
  const { user, setUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const response = await authService.updateProfile(formData);
      setUser(response.data);
      toast.success('Profile updated successfully');
      setIsEditing(false);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    try {
      await authService.changePassword(passwordData);
      toast.success('Password changed successfully');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to change password');
    }
  };

  const getInitials = (name) => {
    return name?.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2) || 'U';
  };

  const storageUsedPercent = ((user?.storageUsed || 0) / (user?.storageLimit || 10737418240)) * 100;
  const storageUsedGB = ((user?.storageUsed || 0) / 1073741824).toFixed(2);
  const storageLimitGB = ((user?.storageLimit || 10737418240) / 1073741824).toFixed(0);

  return (
    <div className="profile-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Profile Settings</h1>
          <p className="page-subtitle">Manage your account information</p>
        </div>
      </div>

      <div className="profile-grid">
        <div className="profile-card">
          <div className="profile-avatar-section">
            <div className="profile-avatar-large">
              {user?.profileImage ? (
                <img src={user.profileImage} alt={user.name} />
              ) : (
                <span>{getInitials(user?.name)}</span>
              )}
            </div>
            <button className="btn btn-secondary btn-sm">Change Photo</button>
          </div>

          <div className="profile-info-section">
            {isEditing ? (
              <form onSubmit={handleUpdateProfile}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="form-actions">
                  <button type="button" className="btn btn-secondary" onClick={() => setIsEditing(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Save Changes
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div className="info-item">
                  <label>Full Name</label>
                  <p>{user?.name}</p>
                </div>
                <div className="info-item">
                  <label>Email Address</label>
                  <p>{user?.email}</p>
                </div>
                <div className="info-item">
                  <label>Account Type</label>
                  <p className="badge">{user?.role}</p>
                </div>
                <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
                  Edit Profile
                </button>
              </>
            )}
          </div>
        </div>

        <div className="storage-card">
          <h3>Storage Usage</h3>
          <div className="storage-visual">
            <svg width="160" height="160" viewBox="0 0 160 160">
              <circle cx="80" cy="80" r="70" fill="none" stroke="#E2E8F0" strokeWidth="12"/>
              <circle 
                cx="80" 
                cy="80" 
                r="70" 
                fill="none" 
                stroke="#FDB813" 
                strokeWidth="12"
                strokeDasharray={`${storageUsedPercent * 4.4} 440`}
                strokeLinecap="round"
                transform="rotate(-90 80 80)"
              />
              <text x="80" y="75" textAnchor="middle" fontSize="24" fontWeight="700" fill="#2D3748">
                {storageUsedGB} GB
              </text>
              <text x="80" y="95" textAnchor="middle" fontSize="14" fill="#718096">
                of {storageLimitGB} GB
              </text>
            </svg>
          </div>
          <div className="storage-breakdown">
            <div className="breakdown-item">
              <span className="item-color" style={{ background: '#FDB813' }}></span>
              <span>Used: {storageUsedGB} GB</span>
            </div>
            <div className="breakdown-item">
              <span className="item-color" style={{ background: '#E2E8F0' }}></span>
              <span>Free: {(storageLimitGB - storageUsedGB).toFixed(2)} GB</span>
            </div>
          </div>
        </div>

        <div className="security-card">
          <h3>Change Password</h3>
          <form onSubmit={handleChangePassword}>
            <div className="form-group">
              <label>Current Password</label>
              <input
                type="password"
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Confirm New Password</label>
              <input
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Update Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
