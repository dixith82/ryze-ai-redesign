import React from 'react';
import './Clients.css';

const Clients = () => {
  return (
    <section className="section clients">
      <div className="container">
        <div className="clients-card">
          <div className="clients-content">
            <h2>Managed by Ryze AI</h2>
            <div className="clients-stats">
              <div className="clients-number">2,000+</div>
              <div className="clients-label">Happy Clients</div>
            </div>
            <p className="clients-description">
              From startups to enterprises, businesses trust Ryze AI to manage 
              their advertising campaigns with precision and intelligence.
            </p>
            <button className="btn btn-primary audit-btn">
              Audit Your Ads for Free
            </button>
          </div>
          <div className="clients-badges">
            <div className="badge">95% Client Retention</div>
            <div className="badge">24/7 Support</div>
            <div className="badge">Enterprise Security</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;