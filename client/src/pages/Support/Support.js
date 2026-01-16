import React from 'react';

const Support = () => {
  return (
    <div className="support-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Support</h1>
          <p className="page-subtitle">Get help with your account</p>
        </div>
      </div>

      <div className="support-grid" style={{ display: 'grid', gap: '24px', maxWidth: '800px' }}>
        <div style={{ background: '#ffffff', padding: '32px', borderRadius: '16px', border: '1px solid #E2E8F0', textAlign: 'center' }}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" style={{ margin: '0 auto 16px' }}>
            <circle cx="12" cy="12" r="10" stroke="#FDB813" strokeWidth="2"/>
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01" stroke="#FDB813" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <h3 style={{ margin: '0 0 8px 0', fontSize: '20px', fontWeight: 600, color: '#2D3748' }}>
            Need Help?
          </h3>
          <p style={{ color: '#718096', marginBottom: '20px' }}>
            Contact our support team for assistance
          </p>
          <a 
            href="mailto:support@jotter.com" 
            style={{ 
              display: 'inline-block',
              padding: '12px 24px',
              background: '#FDB813',
              color: '#2D3748',
              borderRadius: '10px',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '14px'
            }}
          >
            Email Support
          </a>
        </div>

        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
          <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', fontWeight: 600, color: '#2D3748' }}>
            Documentation
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li style={{ padding: '12px 0', borderBottom: '1px solid #E2E8F0' }}>
              <a href="/docs/getting-started" style={{ color: '#3182CE', textDecoration: 'none' }}>Getting Started Guide</a>
            </li>
            <li style={{ padding: '12px 0', borderBottom: '1px solid #E2E8F0' }}>
              <a href="/docs/file-management" style={{ color: '#3182CE', textDecoration: 'none' }}>File Management</a>
            </li>
            <li style={{ padding: '12px 0', borderBottom: '1px solid #E2E8F0' }}>
              <a href="/docs/sharing" style={{ color: '#3182CE', textDecoration: 'none' }}>Sharing and Collaboration</a>
            </li>
            <li style={{ padding: '12px 0' }}>
              <a href="/docs/faq" style={{ color: '#3182CE', textDecoration: 'none' }}>FAQ</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Support;
