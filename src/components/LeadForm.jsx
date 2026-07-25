import React, { useState } from 'react';
import { submitLead } from '../services/api';
import { Send, CheckCircle, AlertCircle, Loader2, User, Mail, DollarSign, MessageSquare } from 'lucide-react';

export const LeadForm = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    budgetRange: '',
    message: ''
  });
  
  const [formErrors, setFormErrors] = useState({});
  const [formStatus, setFormStatus] = useState({ type: '', message: '' }); // 'success', 'error'
  const [formLoading, setFormLoading] = useState(false);

  // Client-Side Validation
  const validate = () => {
    const errors = {};
    if (!form.name.trim()) {
      errors.name = "Name is required";
    }
    
    if (!form.email.trim()) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errors.email = "Please enter a valid email address";
    }
    
    if (!form.budgetRange) {
      errors.budgetRange = "Please select a budget range";
    }
    
    if (!form.message.trim()) {
      errors.message = "Message is required";
    } else if (form.message.trim().length < 10) {
      errors.message = "Message must be at least 10 characters long";
    } else if (form.message.trim().length > 1000) {
      errors.message = "Message cannot exceed 1000 characters";
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ type: '', message: '' });

    if (!validate()) return;

    setFormLoading(true);
    try {
      await submitLead(form);
      setFormStatus({
        type: 'success',
        message: 'Thank you! Your lead has been submitted successfully.'
      });
      // Clear form
      setForm({ name: '', email: '', budgetRange: '', message: '' });
      setFormErrors({});
    } catch (error) {
      console.error(error);
      const serverMsg = error.response?.data?.message || 'Failed to submit form. Please try again.';
      setFormStatus({
        type: 'error',
        message: serverMsg
      });
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="glass-card" style={{ padding: '36px', borderRadius: 'var(--radius-lg)' }}>
      <h2 style={{ marginBottom: '10px', fontSize: '24px' }}>Get Started Today</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', fontSize: '14px' }}>
        Fill out the form below. Our consultants will evaluate your query and return in 24 hours.
      </p>

      {formStatus.message && (
        <div style={{ 
          padding: '16px', 
          borderRadius: 'var(--radius-sm)', 
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          backgroundColor: formStatus.type === 'success' ? 'var(--success-glow)' : 'var(--danger-glow)',
          border: `1px solid ${formStatus.type === 'success' ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}`,
          color: formStatus.type === 'success' ? '#86efac' : '#fca5a5',
          fontSize: '14px'
        }}>
          {formStatus.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
          <span>{formStatus.message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="name">Full Name</label>
          <div style={{ position: 'relative' }}>
            <User size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '16px', top: '15px' }} />
            <input 
              type="text" 
              id="name" 
              name="name" 
              className="form-control" 
              placeholder="John Doe" 
              value={form.name}
              onChange={handleChange}
              style={{ paddingLeft: '44px', width: '100%' }}
            />
          </div>
          {formErrors.name && <span className="form-error"><AlertCircle size={13} /> {formErrors.name}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">Email Address</label>
          <div style={{ position: 'relative' }}>
            <Mail size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '16px', top: '15px' }} />
            <input 
              type="email" 
              id="email" 
              name="email" 
              className="form-control" 
              placeholder="john@example.com" 
              value={form.email}
              onChange={handleChange}
              style={{ paddingLeft: '44px', width: '100%' }}
            />
          </div>
          {formErrors.email && <span className="form-error"><AlertCircle size={13} /> {formErrors.email}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="budgetRange">Estimated Budget</label>
          <div style={{ position: 'relative' }}>
            <DollarSign size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '16px', top: '15px' }} />
            <select 
              id="budgetRange" 
              name="budgetRange" 
              className="form-control" 
              value={form.budgetRange}
              onChange={handleChange}
              style={{ paddingLeft: '44px', width: '100%', appearance: 'none', cursor: 'pointer' }}
            >
              <option value="">Select Range</option>
              <option value="<$5k">Less than $5,000</option>
              <option value="$5k-$10k">$5,000 - $10,000</option>
              <option value="$10k-$25k">$10,000 - $25,000</option>
              <option value="$25k+">$25,000 or more</option>
            </select>
          </div>
          {formErrors.budgetRange && <span className="form-error"><AlertCircle size={13} /> {formErrors.budgetRange}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="message">Your Message</label>
          <div style={{ position: 'relative' }}>
            <MessageSquare size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '16px', top: '15px' }} />
            <textarea 
              id="message" 
              name="message" 
              className="form-control" 
              rows="4" 
              placeholder="Tell us about your project requirements..." 
              value={form.message}
              onChange={handleChange}
              style={{ paddingLeft: '44px', width: '100%', resize: 'none' }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
            {formErrors.message ? (
              <span className="form-error"><AlertCircle size={13} /> {formErrors.message}</span>
            ) : <div />}
            <span style={{ fontSize: '11px', color: form.message.length > 1000 ? 'var(--danger)' : 'var(--text-muted)' }}>
              {form.message.length} / 1000
            </span>
          </div>
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }} disabled={formLoading}>
          {formLoading ? (
            <>
              <Loader2 size={16} className="animate-float" style={{ animationDuration: '1s' }} /> Submitting...
            </>
          ) : (
            <>
              <Send size={16} /> Submit Proposal
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default LeadForm;
