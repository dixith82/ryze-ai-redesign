import React, { useState } from 'react';
import { MessageCircle, Send, ChevronRight } from 'lucide-react';
import './AIAssistant.css';

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    { text: "How can I improve ROAS?", isUser: true },
    { text: "Cost caps are too tight and restricting delivery. Loosen caps 10-15% to stabilize volume.", isUser: false }
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (inputValue.trim()) {
      setMessages([...messages, { text: inputValue, isUser: true }]);
      setInputValue('');
      
      // Simulate AI response
      setTimeout(() => {
        const responses = [
          "Your bids are set correctly for current performance targets.",
          "Consider reallocating budget from underperforming display placements.",
          "Try Maximize Conversions for new campaigns to increase volume."
        ];
        setMessages(prev => [...prev, { 
          text: responses[Math.floor(Math.random() * responses.length)], 
          isUser: false 
        }]);
      }, 1000);
    }
  };

  const quickQuestions = [
    "What are my best-performing assets?",
    "Which campaigns are wasting spend?",
    "Are bids set correctly?",
    "Suggest creative improvements"
  ];

  const aiSuggestions = [
    "Pause 27 queries burning spend",
    "Split Brand (ROAS 8.2) from Generic",
    "Isolate 'project management' campaigns",
    "Raise cap on Brand US (Los Angeles)",
    "Add 85 negatives ('jobs', 'free')",
    "Fix tracking: use one conversion action"
  ];

  return (
    <section className="section ai-assistant">
      <div className="container">
        <div className="ai-header">
          <MessageCircle className="ai-icon" size={32} />
          <h2 className="section-title">AI Marketing Assistant</h2>
        </div>
        <p className="section-subtitle">
          Ask questions about your campaigns and get instant AI-powered insights
        </p>

        <div className="ai-container">
          <div className="ai-chat">
            <div className="chat-header">
              <h3>ChatGPT for Ads</h3>
              <span className="online-status">● Online</span>
            </div>
            
            <div className="chat-messages">
              {messages.map((message, index) => (
                <div 
                  key={index} 
                  className={`message ${message.isUser ? 'user' : 'ai'}`}
                >
                  {message.text}
                </div>
              ))}
            </div>
            
            <div className="chat-input">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about your campaigns..."
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <button onClick={handleSend} className="send-btn">
                <Send size={20} />
              </button>
            </div>
            
            <div className="quick-questions">
              <p className="quick-label">Quick questions:</p>
              <div className="questions-grid">
                {quickQuestions.map((question, index) => (
                  <button 
                    key={index}
                    className="question-btn"
                    onClick={() => setInputValue(question)}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="ai-suggestions">
            <h3>Autonomous AI Actions</h3>
            <div className="suggestions-list">
              {aiSuggestions.map((suggestion, index) => (
                <div key={index} className="suggestion-item">
                  <ChevronRight size={16} />
                  <span>{suggestion}</span>
                </div>
              ))}
            </div>
            <div className="ai-features">
              <div className="ai-feature">
                <div className="feature-icon">✓</div>
                <span>24/7 performance audits</span>
              </div>
              <div className="ai-feature">
                <div className="feature-icon">🎨</div>
                <span>AI creative generation</span>
              </div>
              <div className="ai-feature">
                <div className="feature-icon">📈</div>
                <span>Suggests tweaks to improve ROAS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAssistant;