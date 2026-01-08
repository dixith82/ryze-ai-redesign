import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Let AI Manage<br />Your Ads
          </h1>
          <p className="hero-subtitle">
            Autonomous AI marketer that optimizes your ad campaigns 24/7, 
            generates creatives, and improves ROAS automatically.
          </p>
          
          <div className="hero-cta">
            <div className="email-input-wrapper">
              <input 
                type="email" 
                placeholder="Enter your work email"
                className="email-input"
              />
              <button className="btn btn-primary email-btn">
                Get Started
              </button>
            </div>
            <p className="cta-note">Start free trial • No credit card required</p>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">+63%</div>
              <div className="stat-label">Average ROAS Increase</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Performance Monitoring</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">2,000+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;