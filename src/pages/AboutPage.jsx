import React from 'react';
import './Pages.css';

const AboutPage = () => {
  return (
    <div className="page">
      <main className="page-content">
        <div className="container">
          <h1>About Ryze AI</h1>
          <div className="about-content">
            <p>We're revolutionizing digital advertising with autonomous AI technology.</p>
            
            <div className="about-section">
              <h3>Our Mission</h3>
              <p>To make AI-powered ad management accessible to businesses of all sizes, eliminating manual optimization and maximizing ROI.</p>
            </div>
            
            <div className="about-section">
              <h3>Our Story</h3>
              <p>Founded in 2023 by marketing and AI experts, Ryze AI was born from the frustration of manual ad management and the belief that AI could do it better.</p>
            </div>
            
            <div className="about-stats">
              <div className="stat">
                <div className="stat-number">2,000+</div>
                <div className="stat-label">Happy Clients</div>
              </div>
              <div className="stat">
                <div className="stat-number">63%</div>
                <div className="stat-label">Avg. ROAS Increase</div>
              </div>
              <div className="stat">
                <div className="stat-number">24/7</div>
                <div className="stat-label">AI Monitoring</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AboutPage;