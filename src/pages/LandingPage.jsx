import React from 'react';
import { LeadForm } from '../components/LeadForm';
import { Briefcase, CheckCircle } from 'lucide-react';

export const LandingPage = () => {
  return (
    <div className="container animate-fade-in" style={{ marginTop: '30px' }}>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
        gap: '64px',
        alignItems: 'center',
        paddingTop: '20px'
      }}>
        {/* Left Column - Hero Branding */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="badge badge-new" style={{ alignSelf: 'flex-start' }}>
            <Briefcase size={12} /> Core Lead Capture
          </div>
          <h1 className="gradient-text" style={{ fontSize: '52px', lineHeight: '1.1', fontWeight: 800 }}>
            Capture Leads.<br />
            Optimize Workflows.<br />
            <span className="accent-text" style={{ fontWeight: 800 }}>Grow Sales.</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '18px', lineHeight: '1.6' }}>
            Empower your marketing and sales pipelines with LeadDesk's dynamic ingestion engine. Set custom budget filters, manage contacts instantly, and scale your operations.
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '10px' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <CheckCircle size={20} color="var(--accent)" />
              <span style={{ fontSize: '15px', color: 'var(--text-primary)' }}>Secure Validation</span>
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <CheckCircle size={20} color="var(--accent)" />
              <span style={{ fontSize: '15px', color: 'var(--text-primary)' }}>MySQL Storage</span>
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <CheckCircle size={20} color="var(--accent)" />
              <span style={{ fontSize: '15px', color: 'var(--text-primary)' }}>Stateless JWT Security</span>
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <CheckCircle size={20} color="var(--accent)" />
              <span style={{ fontSize: '15px', color: 'var(--text-primary)' }}>Live Status Tracking</span>
            </div>
          </div>
        </div>

        {/* Right Column - Form */}
        <LeadForm />
      </div>
    </div>
  );
};

export default LandingPage;
