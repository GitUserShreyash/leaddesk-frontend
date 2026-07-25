import React, { useState, useEffect } from 'react';
import { loginAdmin, getLeads, searchLeads, updateLeadStatus } from '../services/api';
import { StatsPanel } from '../components/StatsPanel';
import { LeadTable } from '../components/LeadTable';
import { Key, Eye, EyeOff, ShieldAlert, Loader2 } from 'lucide-react';

export const AdminPage = ({ token, setToken, onLogout }) => {
  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Dashboard state
  const [leads, setLeads] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [leadsLoading, setLeadsLoading] = useState(false);
  const [leadsError, setLeadsError] = useState('');
  const [updatingStatusId, setUpdatingStatusId] = useState(null);

  // Fetch Leads on Mount if token exists
  useEffect(() => {
    if (token) {
      fetchLeadsList();
    }
  }, [token]);

  // Auth Handler
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setLoginError("Please enter both email and password.");
      return;
    }

    setLoginLoading(true);
    try {
      const data = await loginAdmin({
        email: loginEmail,
        password: loginPassword
      });
      localStorage.setItem('admin_token', data.token);
      setToken(data.token);
      setLoginEmail('');
      setLoginPassword('');
    } catch (error) {
      console.error(error);
      const serverMsg = error.response?.status === 403 || error.response?.status === 401
        ? 'Invalid email or password.'
        : 'Server error. Please try again later.';
      setLoginError(serverMsg);
    } finally {
      setLoginLoading(false);
    }
  };

  // Fetch all leads list
  const fetchLeadsList = async () => {
    setLeadsLoading(true);
    setLeadsError('');
    try {
      const data = await getLeads();
      setLeads(data);
    } catch (error) {
      console.error(error);
      if (error.response?.status === 403 || error.response?.status === 401) {
        onLogout(); // Token expired or invalid
      } else {
        setLeadsError('Failed to fetch leads. Make sure your server is running.');
      }
    } finally {
      setLeadsLoading(false);
    }
  };

  // Search leads list
  const handleSearch = async (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    
    setLeadsLoading(true);
    try {
      let data;
      if (val.trim() === '') {
        data = await getLeads();
      } else {
        data = await searchLeads(val);
      }
      setLeads(data);
    } catch (error) {
      console.error(error);
      setLeadsError('Search query failed.');
    } finally {
      setLeadsLoading(false);
    }
  };

  // Update Status of Lead
  const handleStatusUpdate = async (id, newStatus) => {
    setUpdatingStatusId(id);
    try {
      const updatedLead = await updateLeadStatus(id, newStatus);
      setLeads(prev => prev.map(lead => lead.id === id ? updatedLead : lead));
    } catch (error) {
      console.error(error);
      alert('Failed to update status.');
    } finally {
      setUpdatingStatusId(null);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ marginTop: '20px' }}>
      
      {/* AUTHENTICATION VIEW */}
      {!token ? (
        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '60px' }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '440px', padding: '36px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px auto',
                boxShadow: '0 8px 25px rgba(99, 102, 241, 0.3)'
              }}>
                <Key size={26} color="#fff" />
              </div>
              <h2 style={{ fontSize: '24px' }}>Admin Portal</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '6px' }}>
                Sign in to manage and audit lead operations.
              </p>
            </div>

            {loginError && (
              <div style={{ 
                padding: '12px 16px', 
                borderRadius: 'var(--radius-sm)', 
                backgroundColor: 'var(--danger-glow)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#fca5a5',
                fontSize: '14px',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <ShieldAlert size={18} />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label className="form-label" htmlFor="loginEmail">Admin Email</label>
                <input 
                  type="email" 
                  id="loginEmail" 
                  className="form-control" 
                  placeholder="admin@example.com" 
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="loginPassword">Password</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    id="loginPassword" 
                    className="form-control" 
                    placeholder="••••••••" 
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                    style={{ width: '100%', paddingRight: '48px' }}
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '12px',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: 'var(--text-muted)'
                    }}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }} disabled={loginLoading}>
                {loginLoading ? <Loader2 size={16} className="animate-float" /> : "Authenticate"}
              </button>
            </form>
          </div>
        </div>
      ) : (
        
        /* DASHBOARD BOARD PANEL */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {/* Stats section */}
          <StatsPanel leads={leads} />

          {/* Table list section */}
          <LeadTable 
            leads={leads}
            searchQuery={searchQuery}
            onSearchChange={handleSearch}
            onRefresh={fetchLeadsList}
            onLogout={onLogout}
            onStatusUpdate={handleStatusUpdate}
            updatingStatusId={updatingStatusId}
            leadsLoading={leadsLoading}
            leadsError={leadsError}
          />
        </div>
      )}
    </div>
  );
};

export default AdminPage;
