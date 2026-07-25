import React from 'react';
import { Database, ExternalLink, LayoutDashboard } from 'lucide-react';

export const Header = ({ path, navigate }) => {
  return (
    <header className="glass-card" style={{
      margin: '16px 24px',
      padding: '16px 32px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--card-border)',
      zIndex: 50
    }}>
      <div 
        style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} 
        onClick={() => navigate('/')}
      >
        <div style={{ 
          background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
          width: '40px',
          height: '40px',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 15px rgba(99, 102, 241, 0.2)'
        }}>
          <Database size={22} color="#fff" />
        </div>
        <div>
          <h3 style={{ margin: 0, fontSize: '20px' }}>
            Lead<span className="accent-text" style={{ WebkitTextFillColor: 'initial', background: 'none', color: 'var(--accent)' }}>Desk</span>
          </h3>
          <span style={{ fontSize: '10px', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
            CAP & MANAGE
          </span>
        </div>
      </div>

      <nav style={{ display: 'flex', gap: '16px' }}>
        {path === '/admin' ? (
          <button className="btn btn-secondary" onClick={() => navigate('/')}>
            <ExternalLink size={16} /> Public Site
          </button>
        ) : (
          <button className="btn btn-primary" onClick={() => navigate('/admin')}>
            <LayoutDashboard size={16} /> Admin Panel
          </button>
        )}
      </nav>
    </header>
  );
};

export default Header;
