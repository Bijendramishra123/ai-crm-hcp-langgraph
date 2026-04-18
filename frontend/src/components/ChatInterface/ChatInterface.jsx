import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import './ChatInterface.css';

const ChatInterface = ({ onInteractionAdded }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [hcpName, setHcpName] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || !hcpName.trim()) return;
    
    const userMessage = { role: 'user', content: input, timestamp: new Date().toLocaleTimeString() };
    setMessages(prev => [...prev, userMessage]);
    setLoading(true);
    
    try {
      const response = await axios.post('http://localhost:8000/api/interactions/', {
        hcp_name: hcpName,
        hcp_specialty: 'General',
        interaction_type: 'chat',
        notes: input,
        sentiment_score: 0
      });
      const aiMessage = { 
        role: 'ai', 
        content: `✅ Interaction logged successfully! ID: ${response.data.id}`,
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, aiMessage]);
      if (onInteractionAdded) onInteractionAdded();
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: '❌ Error logging interaction', timestamp: new Date().toLocaleTimeString() }]);
    }
    setInput('');
    setLoading(false);
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2>AI Chat Interface</h2>
        <p>Powered by LangGraph + Groq LLM</p>
      </div>
      
      <div className="hcp-input-section">
        <input 
          type="text"
          placeholder="Enter HCP Name (e.g., Dr. Priya Gupta)"
          value={hcpName}
          onChange={(e) => setHcpName(e.target.value)}
          className="hcp-input"
        />
      </div>
      
      <div className="messages-area">
        {messages.length === 0 ? (
          <div className="welcome-message">
            <p>Start a conversation to log HCP interactions naturally!</p>
            <p>Example: "Met with Dr. Sharma today. He is interested in our new product."</p>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div key={idx} className={`message-bubble ${msg.role}`}>
              <div className="message-content">
                <strong>{msg.role === 'user' ? 'You' : 'AI'}:</strong>
                <p>{msg.content}</p>
              </div>
              <div className="message-time">{msg.timestamp}</div>
            </div>
          ))
        )}
        {loading && (
          <div className="typing-indicator">
            <span></span><span></span><span></span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="input-area">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Type your interaction here..."
          disabled={loading || !hcpName}
          className="message-input"
        />
        <button onClick={sendMessage} disabled={loading || !hcpName} className="send-btn">
          {loading ? 'Sending...' : 'Send'}
        </button>
      </div>
    </div>
  );
};

export default ChatInterface;
