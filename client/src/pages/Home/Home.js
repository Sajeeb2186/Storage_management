import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { folderService, fileService } from '../../services/apiService';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import './Home.css';

const Home = () => {
  const [folders, setFolders] = useState([]);
  const [recentFiles, setRecentFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [folderColor, setFolderColor] = useState('#FDB813');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [foldersRes, filesRes] = await Promise.all([
        folderService.getFolders(),
        fileService.getFiles({ limit: 6 })
      ]);
      setFolders(foldersRes.data || []);
      setRecentFiles(filesRes.data || []);
    } catch (error) {
      toast.error('Failed to load data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateFolder = async (e) => {
    e.preventDefault();
    if (!newFolderName.trim()) {
      toast.error('Folder name is required');
      return;
    }

    try {
      await folderService.createFolder({
        name: newFolderName,
        color: folderColor,
      });
      toast.success('Folder created successfully');
      setShowCreateModal(false);
      setNewFolderName('');
      setFolderColor('#FDB813');
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create folder');
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const formatDate = (date) => {
    const d = new Date(date);
    const now = new Date();
    const diff = now - d;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getFileIcon = (type) => {
    switch (type) {
      case 'image':
        return (
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="2" stroke="#FDB813" strokeWidth="2"/>
            <circle cx="8.5" cy="8.5" r="1.5" fill="#FDB813"/>
            <polyline points="21 15 16 10 5 21" stroke="#FDB813" strokeWidth="2"/>
          </svg>
        );
      case 'pdf':
        return (
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#E53E3E" strokeWidth="2"/>
            <polyline points="14 2 14 8 20 8" stroke="#E53E3E" strokeWidth="2"/>
            <text x="12" y="16" fontSize="6" fill="#E53E3E" textAnchor="middle" fontWeight="600">PDF</text>
          </svg>
        );
      case 'document':
        return (
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#3182CE" strokeWidth="2"/>
            <polyline points="14 2 14 8 20 8" stroke="#3182CE" strokeWidth="2"/>
            <line x1="8" y1="13" x2="16" y2="13" stroke="#3182CE" strokeWidth="2"/>
            <line x1="8" y1="17" x2="16" y2="17" stroke="#3182CE" strokeWidth="2"/>
          </svg>
        );
      default:
        return (
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" stroke="#718096" strokeWidth="2"/>
            <polyline points="13 2 13 9 20 9" stroke="#718096" strokeWidth="2"/>
          </svg>
        );
    }
  };

  const colors = [
    '#FDB813', '#3182CE', '#38B2AC', '#9F7AEA', 
    '#ED64A6', '#F56565', '#48BB78', '#ECC94B'
  ];

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="home-page">
      {/* Storage Info Card */}
      <div className="storage-card-home">
        <div className="storage-info-home">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M21 16V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" stroke="#FDB813" strokeWidth="2"/>
            <line x1="12" y1="18" x2="12" y2="22" stroke="#FDB813" strokeWidth="2"/>
            <line x1="7" y1="22" x2="17" y2="22" stroke="#FDB813" strokeWidth="2"/>
          </svg>
          <div className="storage-text-home">
            <div className="storage-label">Your storage</div>
            <div className="storage-amount">
              {user ? (
                <>
                  {((user.storageUsed || 0) / 1024 / 1024 / 1024).toFixed(2)} GB
                  <span className="storage-total"> / {((user.storageLimit || 10737418240) / 1024 / 1024 / 1024).toFixed(0)} GB</span>
                </>
              ) : (
                '0 GB / 10 GB'
              )}
            </div>
          </div>
        </div>
        <div className="storage-bar-home">
          <div 
            className="storage-used-home" 
            style={{ 
              width: user ? `${Math.min(100, (user.storageUsed / user.storageLimit) * 100)}%` : '0%' 
            }}
          ></div>
        </div>
        <div className="storage-details">
          <span>Target storage: {user ? ((user.storageUsed || 0) / 1024 / 1024).toFixed(2) : '0.00'} MB</span>
          <span>Available Storage: {user ? (((user.storageLimit - user.storageUsed) / 1024 / 1024 / 1024).toFixed(2)) : '10.00'} GB</span>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <button className="action-card folder" onClick={() => setShowCreateModal(true)}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" fill="#FDB813" opacity="0.2" stroke="#FDB813" strokeWidth="2"/>
          </svg>
          <span>Folder</span>
        </button>
        <button className="action-card note" onClick={() => navigate('/files?type=document')}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="#FF6B6B" opacity="0.2" stroke="#FF6B6B" strokeWidth="2"/>
            <polyline points="14 2 14 8 20 8" stroke="#FF6B6B" strokeWidth="2"/>
          </svg>
          <span>Note</span>
        </button>
        <button className="action-card images" onClick={() => navigate('/files?type=image')}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="2" fill="#4ECDC4" opacity="0.2" stroke="#4ECDC4" strokeWidth="2"/>
            <circle cx="8.5" cy="8.5" r="1.5" fill="#4ECDC4"/>
            <polyline points="21 15 16 10 5 21" stroke="#4ECDC4" strokeWidth="2"/>
          </svg>
          <span>Images</span>
        </button>
        <button className="action-card pdf" onClick={() => navigate('/files?type=pdf')}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="#E74C3C" opacity="0.2" stroke="#E74C3C" strokeWidth="2"/>
            <polyline points="14 2 14 8 20 8" stroke="#E74C3C" strokeWidth="2"/>
          </svg>
          <span>PDF</span>
        </button>
      </div>

      {/* Recent Files Section */}
      <div className="recent-section">
        <div className="section-header">
          <h2 className="section-title">Recent</h2>
        </div>
        
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
          </div>
        ) : recentFiles.length === 0 && folders.length === 0 ? (
          <div className="empty-state-simple">
            <p>No recent files or folders</p>
          </div>
        ) : (
          <div className="recent-list">
            {folders.slice(0, 3).map((folder) => (
              <div 
                key={folder._id} 
                className="recent-item"
                onClick={() => navigate(`/folder/${folder._id}`)}
              >
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path 
                    d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" 
                    fill={folder.color || '#FDB813'} 
                    opacity="0.2"
                    stroke={folder.color || '#FDB813'} 
                    strokeWidth="2"
                  />
                </svg>
                <div className="recent-item-info">
                  <h4>{folder.name}</h4>
                  <p>{formatDate(folder.updatedAt)}</p>
                </div>
                <button className="icon-button-small">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="1" fill="currentColor"/>
                    <circle cx="12" cy="5" r="1" fill="currentColor"/>
                    <circle cx="12" cy="19" r="1" fill="currentColor"/>
                  </svg>
                </button>
              </div>
            ))}
            
            {recentFiles.slice(0, 5).map((file) => (
              <div key={file._id} className="recent-item">
                <div className="file-icon-small">
                  {getFileIcon(file.type)}
                </div>
                <div className="recent-item-info">
                  <h4>{file.name}</h4>
                  <p>{formatFileSize(file.size)} • {formatDate(file.createdAt)}</p>
                </div>
                <button className="icon-button-small">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="1" fill="currentColor"/>
                    <circle cx="12" cy="5" r="1" fill="currentColor"/>
                    <circle cx="12" cy="19" r="1" fill="currentColor"/>
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Create New Folder</h3>
              <button className="close-button" onClick={() => setShowCreateModal(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2"/>
                  <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </button>
            </div>
            <form onSubmit={handleCreateFolder}>
              <div className="form-group">
                <label>Folder Name</label>
                <input
                  type="text"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  placeholder="Enter folder name"
                  autoFocus
                />
              </div>
              <div className="form-group">
                <label>Color</label>
                <div className="color-picker">
                  {colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      className={`color-option ${folderColor === color ? 'selected' : ''}`}
                      style={{ background: color }}
                      onClick={() => setFolderColor(color)}
                    >
                      {folderColor === color && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <polyline points="20 6 9 17 4 12" stroke="white" strokeWidth="3"/>
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create Folder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
