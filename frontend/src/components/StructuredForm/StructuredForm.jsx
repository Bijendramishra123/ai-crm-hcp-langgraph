import React, { useState } from 'react';
import { createInteraction } from '../../services/api';
import './StructuredForm.css';

const StructuredForm = ({ onInteractionAdded }) => {
  const [formData, setFormData] = useState({
    hcp_name: '',
    hcp_specialty: '',
    interaction_type: 'meeting',
    notes: '',
    sentiment_score: 0
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createInteraction(formData);
      setMessage('✅ Interaction logged successfully!');
      setFormData({ hcp_name: '', hcp_specialty: '', interaction_type: 'meeting', notes: '', sentiment_score: 0 });
      if (onInteractionAdded) onInteractionAdded();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('❌ Error logging interaction');
      console.error(error);
    }
    setLoading(false);
  };

  return (
    <div className="form-container">
      <h2>Log HCP Interaction</h2>
      {message && <div className={`message ${message.includes('✅') ? 'success' : 'error'}`}>{message}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>HCP Name *</label>
          <input name="hcp_name" placeholder="e.g., Dr. Rajesh Sharma" value={formData.hcp_name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Specialty</label>
          <input name="hcp_specialty" placeholder="e.g., Cardiologist" value={formData.hcp_specialty} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Interaction Type</label>
          <select name="interaction_type" value={formData.interaction_type} onChange={handleChange}>
            <option value="call">Call</option>
            <option value="meeting">Meeting</option>
            <option value="email">✉️ Email</option>
            <option value="chat">Chat</option>
          </select>
        </div>
        <div className="form-group">
          <label>Notes</label>
          <textarea name="notes" placeholder="Enter interaction details..." value={formData.notes} onChange={handleChange} rows="5" />
        </div>
        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Saving...' : 'Save Interaction'}
        </button>
      </form>
    </div>
  );
};

export default StructuredForm;
