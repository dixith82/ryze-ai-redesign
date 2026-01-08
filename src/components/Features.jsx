import React from 'react';
import { Palette, BarChart, Target, Settings } from 'lucide-react';
import './Features.css';

const Features = () => {
  const features = [
    {
      icon: <Palette size={32} />,
      title: 'Creative Generation',
      description: 'AI-powered creation of ad creatives that convert better than human-made alternatives. Generate multiple variations tested with real users.',
      stats: '92% better performance'
    },
    {
      icon: <BarChart size={32} />,
      title: 'Account Audits',
      description: '24/7 performance monitoring and optimization suggestions. Identifies wasted spend and suggests budget reallocation.',
      stats: '70% budget optimization'
    },
    {
      icon: <Target size={32} />,
      title: 'Smart Targeting',
      description: 'AI identifies and targets high-performing audience segments automatically. Excludes non-converting segments in real-time.',
      stats: '88% targeting accuracy'
    },
    {
      icon: <Settings size={32} />,
      title: 'Automated Bidding',
      description: 'Real-time bid adjustments to maximize conversions within your budget. Optimizes for ROAS, CPA, or impressions.',
      stats: '78% higher conversions'
    }
  ];

  return (
    <section id="features" className="section features">
      <div className="container">
        <div className="features-header">
          <h2 className="section-title">AI-Powered Ad Management</h2>
          <p className="section-subtitle">
            Our autonomous AI handles every aspect of your advertising campaigns, 
            delivering results that outperform human optimization.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">
                  {feature.icon}
                </div>
              </div>
              <div className="feature-content">
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
                <div className="feature-stats">
                  <span className="stats-badge">{feature.stats}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional optimization details */}
        <div className="optimization-details">
          <div className="detail-card">
            <h4>Budget Optimization</h4>
            <ul>
              <li>• Identify high spend on underperforming placements</li>
              <li>• Reallocate 15% of budget to top-performing search terms</li>
              <li>• Cut wasted spend automatically</li>
            </ul>
          </div>
          <div className="detail-card">
            <h4>Campaign Structure</h4>
            <ul>
              <li>• Well-organized ad groups with tight relevance</li>
              <li>• Consistent naming conventions across campaigns</li>
              <li>• Exclusive audience segments to avoid overlap</li>
              <li>• Actively maintained negative keyword lists</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;