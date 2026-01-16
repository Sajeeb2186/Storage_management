import React, { useState, useEffect } from 'react';
import { folderService, fileService } from '../../services/apiService';
import { toast } from 'react-toastify';

const Favorites = () => {
  const [starredFolders, setStarredFolders] = useState([]);
  const [starredFiles, setStarredFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      const foldersRes = await folderService.getStarredFolders();
      const filesRes = await fileService.getFiles({ isStarred: true });
      setStarredFolders(foldersRes.data || []);
      setStarredFiles(filesRes.data || []);
    } catch (error) {
      toast.error('Failed to load favorites');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading favorites...</p>
      </div>
    );
  }

  return (
    <div className="favorites-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Favorites</h1>
          <p className="page-subtitle">Quick access to your starred items</p>
        </div>
      </div>

      {starredFolders.length === 0 && starredFiles.length === 0 ? (
        <div className="empty-state">
          <svg width="120" height="120" viewBox="0 0 24 24" fill="none">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" stroke="#CBD5E0" strokeWidth="2"/>
          </svg>
          <h3>No favorites yet</h3>
          <p>Star folders and files to see them here</p>
        </div>
      ) : (
        <>
          {starredFolders.length > 0 && (
            <div className="favorites-section">
              <h2 className="section-title">Folders</h2>
              <div className="folders-grid">
                {starredFolders.map((folder) => (
                  <div key={folder._id} className="folder-card">
                    <div className="folder-header">
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" fill={folder.color || '#FDB813'} opacity="0.2" stroke={folder.color || '#FDB813'} strokeWidth="2"/>
                      </svg>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="#FDB813">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" stroke="#FDB813" strokeWidth="2"/>
                      </svg>
                    </div>
                    <div className="folder-info">
                      <h3 className="folder-name">{folder.name}</h3>
                      <p className="folder-meta">{folder.fileCount || 0} files</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {starredFiles.length > 0 && (
            <div className="favorites-section">
              <h2 className="section-title">Files</h2>
              <div className="files-list">
                {starredFiles.map((file) => (
                  <div key={file._id} className="file-item">
                    <div className="file-icon">
                      {file.thumbnail ? (
                        <img src={file.thumbnail} alt={file.name} />
                      ) : (
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                          <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" stroke="#718096" strokeWidth="2"/>
                        </svg>
                      )}
                    </div>
                    <div className="file-info">
                      <h4 className="file-name">{file.name}</h4>
                      <p className="file-meta">{file.size} bytes</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Favorites;
