import React, { useState, useEffect } from 'react';
import StructuredForm from './components/StructuredForm/StructuredForm';
import ChatInterface from './components/ChatInterface/ChatInterface';
import { getInteractions, deleteInteraction } from './services/api';
import './App.css';

function App() {
  const [interactions, setInteractions] = useState([]);
  const [activeTab, setActiveTab] = useState('form');

  const fetchInteractions = async () => {
    try {
      const response = await getInteractions();
      setInteractions(response.data);
    } catch (error) {
      console.error('Error fetching interactions:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this interaction?')) {
      await deleteInteraction(id);
      fetchInteractions();
    }
  };

  useEffect(() => {
    fetchInteractions();
  }, []);

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>AI-First CRM</h1>
          <p>Healthcare Professional Interaction Module</p>
        </div>
      </header>
      
      <div className="tab-container">
        <button 
          className={`tab-btn ${activeTab === 'form' ? 'active' : ''}`}
          onClick={() => setActiveTab('form')}
        >
          Structured Form
        </button>
        <button 
          className={`tab-btn ${activeTab === 'chat' ? 'active' : ''}`}
          onClick={() => setActiveTab('chat')}
        >
          AI Chat Interface
        </button>
        <button 
          className={`tab-btn ${activeTab === 'list' ? 'active' : ''}`}
          onClick={() => setActiveTab('list')}
        >
          View Interactions
        </button>
      </div>

      <div className="content">
        {activeTab === 'form' && <StructuredForm onInteractionAdded={fetchInteractions} />}
        {activeTab === 'chat' && <ChatInterface onInteractionAdded={fetchInteractions} />}
        
        {activeTab === 'list' && (
          <div className="interactions-list">
            <h2>Recent Interactions</h2>
            {interactions.length === 0 ? (
              <div className="empty-state">
                <p>No interactions yet. Start logging!</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="interactions-table">
                  <thead>
                    <tr>
                      <th>HCP Name</th>
                      <th>Specialty</th>
                      <th>Type</th>
                      <th>Notes</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {interactions.map(interaction => (
                      <tr key={interaction.id}>
                        <td data-label="HCP Name"><strong>{interaction.hcp_name}</strong></td>
                        <td data-label="Specialty">{interaction.hcp_specialty || '-'}</td>
                        <td data-label="Type">
                          <span className={`badge badge-${interaction.interaction_type}`}>
                            {interaction.interaction_type === 'call' && ''}
                            {interaction.interaction_type === 'meeting' && ''}
                            {interaction.interaction_type === 'email' && '✉️'}
                            {interaction.interaction_type === 'chat' && ''}
                            {' '}{interaction.interaction_type}
                          </span>
                        </td>
                        <td data-label="Notes">{interaction.notes?.substring(0, 60)}...</td>
                        <td data-label="Actions">
                          <button onClick={() => handleDelete(interaction.id)} className="delete-btn">
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
