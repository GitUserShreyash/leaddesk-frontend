import React from 'react';

export const Footer = () => {
  return (
    <footer style={{
      marginTop: 'auto',
      borderTop: '1px solid var(--card-border)',
      padding: '24px',
      textAlign: 'center',
      fontSize: '13px',
      color: 'var(--text-muted)'
    }}>
      <div className="container">
        <p>© {new Date().getFullYear()} LeadDesk Ingestion Platform. Developed in React & Spring Boot.</p>
        <p style={{ marginTop: '8px' }}>
          <a 
            href="https://digitalheroesco.com" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: '500' }}
          >
            Built for Digital Heroes Training Task
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
