import React from 'react';

const Settings = () => {
  return (
    <div className="settings-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Manage your application preferences</p>
        </div>
      </div>

      <div className="settings-grid" style={{ display: 'grid', gap: '24px', maxWidth: '800px' }}>
        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
          <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', fontWeight: 600, color: '#2D3748' }}>
            Application Settings
          </h3>
          <p style={{ color: '#718096', margin: 0 }}>
            Settings page coming soon. You can manage notifications, privacy, and other preferences here.
          </p>
        </div>

        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
          <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', fontWeight: 600, color: '#2D3748' }}>
            Appearance
          </h3>
          <p style={{ color: '#718096', margin: 0 }}>
            Theme and display options will be available here.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
