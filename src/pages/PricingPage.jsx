import React from 'react';
import './Pages.css';

const PricingPage = () => {
  return (
    <div className="page">
      <main className="page-content">
        <div className="container">
          <h1>Pricing Plans</h1>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>Starter</h3>
              <div className="price">$99<span>/month</span></div>
              <ul>
                <li>✓ Up to $5,000 ad spend</li>
                <li>✓ Basic AI optimization</li>
                <li>✓ Email support</li>
                <li>✓ Weekly reports</li>
              </ul>
              <button className="btn btn-primary">Get Started</button>
            </div>
            
            <div className="pricing-card featured">
              <h3>Professional</h3>
              <div className="price">$299<span>/month</span></div>
              <ul>
                <li>✓ Up to $50,000 ad spend</li>
                <li>✓ Advanced AI optimization</li>
                <li>✓ Priority support</li>
                <li>✓ Daily reports</li>
                <li>✓ Custom strategies</li>
              </ul>
              <button className="btn btn-primary">Get Started</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PricingPage;