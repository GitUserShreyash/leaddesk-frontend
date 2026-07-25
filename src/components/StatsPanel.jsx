import React from 'react';
import { Database, Check, Loader2, CheckCircle } from 'lucide-react';

export const StatsPanel = ({ leads = [] }) => {
  const totalLeads = leads.length;
  const newLeads = leads.filter(l => l.status === 'NEW').length;
  const contactedLeads = leads.filter(l => l.status === 'CONTACTED').length;
  const closedLeads = leads.filter(l => l.status === 'CLOSED').length;

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
      gap: '20px' 
    }}>
      <div className="glass-card" style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 500 }}>TOTAL LEADS</span>
          <h2 style={{ fontSize: '32px', marginTop: '4px' }}>{totalLeads}</h2>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '12px', color: 'var(--text-primary)' }}>
          <Database size={24} />
        </div>
      </div>
      
      <div className="glass-card" style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 500 }}>NEW LEADS</span>
          <h2 style={{ fontSize: '32px', marginTop: '4px', color: '#a5b4fc' }}>{newLeads}</h2>
        </div>
        <div style={{ background: 'rgba(99,102,241,0.1)', padding: '12px', borderRadius: '12px', color: 'var(--primary)' }}>
          <Check size={24} />
        </div>
      </div>
      
      <div className="glass-card" style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 500 }}>CONTACTED</span>
          <h2 style={{ fontSize: '32px', marginTop: '4px', color: '#fde047' }}>{contactedLeads}</h2>
        </div>
        <div style={{ background: 'rgba(245,158,11,0.1)', padding: '12px', borderRadius: '12px', color: 'var(--warning)' }}>
          <Loader2 size={24} />
        </div>
      </div>
      
      <div className="glass-card" style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 500 }}>CLOSED</span>
          <h2 style={{ fontSize: '32px', marginTop: '4px', color: '#86efac' }}>{closedLeads}</h2>
        </div>
        <div style={{ background: 'rgba(16,185,129,0.1)', padding: '12px', borderRadius: '12px', color: 'var(--success)' }}>
          <CheckCircle size={24} />
        </div>
      </div>
    </div>
  );
};

export default StatsPanel;
