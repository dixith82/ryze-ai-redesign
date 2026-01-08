import React from 'react';
import './Pages.css';

const FeaturesPage = () => {
  const detailedFeatures = [
    {
      category: 'AI Optimization',
      features: [
        'Real-time bid adjustments based on performance',
        'Automated budget allocation across campaigns',
        'Predictive performance forecasting',
        'Competitor analysis and gap identification'
      ]
    },
    {
      category: 'Creative Intelligence',
      features: [
        'AI-generated ad copy variations',
        'Automated image and video optimization',
        'A/B testing at scale (1000+ variations)',
        'Performance-based creative rotation'
      ]
    },
    {
      category: 'Analytics & Reporting',
      features: [
        'Customizable dashboards with real-time data',
        'Automated weekly performance reports',
        'ROAS and CPA trend analysis',
        'Cross-channel attribution modeling'
      ]
    },
    {
      category: 'Audience Management',
      features: [
        'AI-driven audience segmentation',
        'Lookalike audience generation',
        'Customer lifetime value prediction',
        'Retargeting optimization'
      ]
    }
  ];

  return (
    <div className="page">
      <main className="page-content">
        <div className="container">
          <h1>Complete Feature Set</h1>
          <p className="page-intro">
            Ryze AI offers a comprehensive suite of tools to automate and optimize every aspect of your advertising campaigns.
          </p>

          <div className="features-overview">
            {detailedFeatures.map((category, index) => (
              <div key={index} className="feature-category">
                <h3>{category.category}</h3>
                <ul>
                  {category.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="feature-highlights">
            <div className="highlight-card">
              <h4>🚀 Setup in Minutes</h4>
              <p>Connect your ad accounts and start seeing optimizations within 24 hours.</p>
            </div>
            <div className="highlight-card">
              <h4>📈 Guaranteed Results</h4>
              <p>Average 63% ROAS improvement within the first quarter.</p>
            </div>
            <div className="highlight-card">
              <h4>🛡️ Enterprise Security</h4>
              <p>SOC 2 compliant with bank-level encryption for all data.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FeaturesPage;