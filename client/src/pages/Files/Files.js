import React, { useState, useEffect } from 'react';
import { fileService, folderService } from '../../services/apiService';
import { toast } from 'react-toastify';
import './Files.css';

const Files = () => {
  const [files, setFiles] = useState([]);
  const [folders, setFolders] = useState([]);
  const [filter, setFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedFolder, setSelectedFolder] = useState('');
  const fileInputRef = React.createRef();

  const fetchFiles = async () => {
    try {
      setLoading(true);
      const params = filter !== 'all' ? { type: filter } : {};
      const response = await fileService.getFiles(params);
      setFiles(response.data || []);
    } catch (error) {
      toast.error('Failed to load files');
    } finally {
      setLoading(false);
    }
  };

  const fetchFolders = async () => {
    try {
      const response = await folderService.getFolders();
      setFolders(response.data || []);
    } catch (error) {
      console.error('Failed to load folders');
    }
  };

  useEffect(() => {
    fetchFiles();
    fetchFolders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    if (selectedFolder) {
      formData.append('folder', selectedFolder);
    }

    try {
      setUploading(true);
      await fileService.uploadFile(formData);
      toast.success('File uploaded successfully');
      fetchFiles();
      setShowUploadModal(false);
      setSelectedFolder('');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to upload file');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleUploadClick = () => {
    setShowUploadModal(true);
  };

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getFileIcon = (type) => {
    switch (type) {
      case 'image':
        return (
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="2" stroke="#FDB813" strokeWidth="2"/>
            <circle cx="8.5" cy="8.5" r="1.5" fill="#FDB813"/>
            <polyline points="21 15 16 10 5 21" stroke="#FDB813" strokeWidth="2"/>
          </svg>
        );
      case 'pdf':
        return (
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#E53E3E" strokeWidth="2"/>
            <polyline points="14 2 14 8 20 8" stroke="#E53E3E" strokeWidth="2"/>
          </svg>
        );
      case 'document':
        return (
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#3182CE" strokeWidth="2"/>
            <polyline points="14 2 14 8 20 8" stroke="#3182CE" strokeWidth="2"/>
          </svg>
        );
      default:
        return (
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
            <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" stroke="#718096" strokeWidth="2"/>
          </svg>
        );
    }
  };

  const filters = [
    { value: 'all', label: 'All Files' },
    { value: 'image', label: 'Images' },
    { value: 'pdf', label: 'PDFs' },
    { value: 'document', label: 'Documents' },
  ];

  return (
    <div className="files-page">
      <input
        ref={fileInputRef}
        type="file"
        style={{ display: 'none' }}
        onChange={handleFileUpload}
        accept="image/*,.pdf,.doc,.docx,.txt"
      />

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="modal-overlay" onClick={() => setShowUploadModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Upload File</h2>
              <button className="close-button" onClick={() => setShowUploadModal(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Select Folder (Optional)</label>
                <select 
                  value={selectedFolder} 
                  onChange={(e) => setSelectedFolder(e.target.value)}
                  className="folder-select"
                >
                  <option value="">Root (No Folder)</option>
                  {folders.map((folder) => (
                    <option key={folder._id} value={folder._id}>
                      {folder.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <button 
                  className="select-file-button"
                  onClick={handleFileSelect}
                  disabled={uploading}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <polyline points="17 8 12 3 7 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <line x1="12" y1="3" x2="12" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {uploading ? 'Uploading...' : 'Choose File'}
                </button>
              </div>
              {selectedFolder && (
                <div className="selected-folder-info">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" fill="#FDB813"/>
                  </svg>
                  <span>File will be saved to: <strong>{folders.find(f => f._id === selectedFolder)?.name}</strong></span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      
      <div className="page-header">
        <div>
          <h1 className="page-title">All Files</h1>
          <p className="page-subtitle">{files.length} files total</p>
        </div>
        <div className="header-actions">
          <button 
            className="upload-button"
            onClick={handleUploadClick}
            disabled={uploading}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <polyline points="17 8 12 3 7 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="12" y1="3" x2="12" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {uploading ? 'Uploading...' : 'Upload File'}
          </button>
          <div className="view-controls">
          <button 
            className={`view-button ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="7" height="7" stroke="currentColor" strokeWidth="2"/>
              <rect x="14" y="3" width="7" height="7" stroke="currentColor" strokeWidth="2"/>
              <rect x="3" y="14" width="7" height="7" stroke="currentColor" strokeWidth="2"/>
              <rect x="14" y="14" width="7" height="7" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
          <button 
            className={`view-button ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <line x1="8" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="2"/>
              <line x1="8" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="2"/>
              <line x1="8" y1="18" x2="21" y2="18" stroke="currentColor" strokeWidth="2"/>
              <rect x="3" y="4" width="2" height="4" fill="currentColor"/>
              <rect x="3" y="10" width="2" height="4" fill="currentColor"/>
              <rect x="3" y="16" width="2" height="4" fill="currentColor"/>
            </svg>
          </button>
        </div>
        </div>
      </div>

      <div className="filter-tabs">
        {filters.map((f) => (
          <button
            key={f.value}
            className={`filter-tab ${filter === f.value ? 'active' : ''}`}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading files...</p>
        </div>
      ) : files.length === 0 ? (
        <div className="empty-state">
          <svg width="120" height="120" viewBox="0 0 24 24" fill="none">
            <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" stroke="#CBD5E0" strokeWidth="2"/>
          </svg>
          <h3>No files found</h3>
          <p>Upload your first file to get started</p>
        </div>
      ) : (
        <div className={`files-${viewMode}`}>
          {files.map((file) => (
            <div key={file._id} className={`file-${viewMode}-item`}>
              <div className="file-icon">
                {file.thumbnail ? (
                  <img src={file.thumbnail} alt={file.name} />
                ) : (
                  getFileIcon(file.type)
                )}
              </div>
              <div className="file-details">
                <h4 className="file-name">{file.name}</h4>
                <p className="file-meta">
                  {formatFileSize(file.size)} • {formatDate(file.createdAt)}
                </p>
              </div>
              <button className="icon-button">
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
  );
};

export default Files;
