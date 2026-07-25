import React from 'react';
import { Search, Loader2, Database, LogOut, CheckCircle } from 'lucide-react';

export const LeadTable = ({ 
  leads = [], 
  searchQuery, 
  onSearchChange, 
  onRefresh, 
  onLogout, 
  onStatusUpdate, 
  updatingStatusId, 
  leadsLoading 
}) => {
  return (
    <div className="glass-card" style={{ padding: '24px', borderRadius: 'var(--radius-lg)' }}>
      {/* Search and Action Row */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        flexWrap: 'wrap',
        gap: '16px',
        marginBottom: '24px' 
      }}>
        <h2 style={{ fontSize: '20px' }}>Submitted Profiles</h2>
        
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
          {/* Search bar */}
          <div style={{ position: 'relative' }}>
            <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '13px' }} />
            <input 
              type="text" 
              className="form-control" 
              placeholder="Search name, email..." 
              value={searchQuery}
              onChange={onSearchChange}
              style={{ paddingLeft: '38px', paddingTop: '10px', paddingBottom: '10px', minWidth: '240px', fontSize: '14px' }}
            />
          </div>
          
          {/* Refresh Action */}
          <button className="btn btn-secondary" onClick={onRefresh} disabled={leadsLoading} style={{ padding: '10px 16px', fontSize: '14px' }}>
            Refresh
          </button>

          {/* Logout Action */}
          <button className="btn btn-danger" onClick={onLogout} style={{ padding: '10px 16px', fontSize: '14px' }}>
            <LogOut size={14} /> Logout
          </button>
        </div>
      </div>

      {/* Leads Table */}
      <div style={{ overflowX: 'auto' }}>
        {leadsLoading ? (
          <div style={{ padding: '60px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <Loader2 size={32} className="animate-float" style={{ animationDuration: '1s' }} />
            <span style={{ color: 'var(--text-secondary)' }}>Loading lead databases...</span>
          </div>
        ) : leads.length === 0 ? (
          <div style={{ padding: '60px', textAlign: 'center', color: 'var(--text-muted)' }}>
            No leads found. Make submissions on the landing page!
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <th style={{ padding: '12px 16px', color: 'var(--text-muted)', fontSize: '13px', fontWeight: 600 }}>NAME</th>
                <th style={{ padding: '12px 16px', color: 'var(--text-muted)', fontSize: '13px', fontWeight: 600 }}>EMAIL</th>
                <th style={{ padding: '12px 16px', color: 'var(--text-muted)', fontSize: '13px', fontWeight: 600 }}>BUDGET</th>
                <th style={{ padding: '12px 16px', color: 'var(--text-muted)', fontSize: '13px', fontWeight: 600 }}>MESSAGE</th>
                <th style={{ padding: '12px 16px', color: 'var(--text-muted)', fontSize: '13px', fontWeight: 600 }}>STATUS</th>
                <th style={{ padding: '12px 16px', color: 'var(--text-muted)', fontSize: '13px', fontWeight: 600, textAlign: 'center' }}>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} style={{ 
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                  transition: 'background var(--transition-fast)'
                }} className="table-row-hover">
                  <td style={{ padding: '16px', fontWeight: 500, color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>{lead.name}</td>
                  <td style={{ padding: '16px', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{lead.email}</td>
                  <td style={{ padding: '16px', color: 'var(--accent)', fontWeight: 600 }}>{lead.budgetRange}</td>
                  <td style={{ padding: '16px', color: 'var(--text-secondary)', maxWidth: '280px', textOverflow: 'ellipsis', overflow: 'hidden' }}>{lead.message}</td>
                  <td style={{ padding: '16px' }}>
                    <span className={
                      lead.status === 'NEW' ? 'badge badge-new' :
                      lead.status === 'CONTACTED' ? 'badge badge-contacted' : 'badge badge-closed'
                    }>
                      {lead.status}
                    </span>
                  </td>
                  <td style={{ padding: '16px', textAlign: 'center' }}>
                    <div style={{ display: 'inline-flex', gap: '6px' }}>
                      <button 
                        className="btn btn-secondary" 
                        style={{ 
                          padding: '6px 10px', 
                          fontSize: '11px', 
                          borderRadius: '6px',
                          borderColor: lead.status === 'NEW' ? 'var(--primary)' : 'var(--card-border)' 
                        }}
                        onClick={() => onStatusUpdate(lead.id, 'NEW')}
                        disabled={updatingStatusId === lead.id}
                      >
                        New
                      </button>
                      <button 
                        className="btn btn-secondary" 
                        style={{ 
                          padding: '6px 10px', 
                          fontSize: '11px', 
                          borderRadius: '6px',
                          borderColor: lead.status === 'CONTACTED' ? 'var(--warning)' : 'var(--card-border)' 
                        }}
                        onClick={() => onStatusUpdate(lead.id, 'CONTACTED')}
                        disabled={updatingStatusId === lead.id}
                      >
                        Contact
                      </button>
                      <button 
                        className="btn btn-secondary" 
                        style={{ 
                          padding: '6px 10px', 
                          fontSize: '11px', 
                          borderRadius: '6px',
                          borderColor: lead.status === 'CLOSED' ? 'var(--success)' : 'var(--card-border)' 
                        }}
                        onClick={() => onStatusUpdate(lead.id, 'CLOSED')}
                        disabled={updatingStatusId === lead.id}
                      >
                        Close
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default LeadTable;
