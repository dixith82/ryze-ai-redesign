import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Marketing Director @ TechCorp',
      content: 'Ryze AI increased our ROAS by 63% in just 3 months. The AI optimization is truly revolutionary.',
      roas: '+63% ROAS'
    },
    {
      name: 'Michael Chen',
      role: 'CEO @ StartupScale',
      content: 'We saved 20 hours weekly on manual optimization. Our team can now focus on strategy instead of reporting.',
      roas: '20 hrs saved'
    },
    {
      name: 'Jessica Williams',
      role: 'E-commerce Manager',
      content: 'The AI creative suggestions doubled our CTR. We never would have tested those combinations manually.',
      roas: '2x CTR'
    },
    {
      name: 'David Rodriguez',
      role: 'Digital Agency Owner',
      content: 'Our agency serves 5x more clients now with Ryze AI. The automated audits save us days of work.',
      roas: '5x capacity'
    }
  ];

  return (
    <section id="testimonials" className="section testimonials">
      <div className="container">
        <h2 className="section-title">Trusted by Industry Leaders</h2>
        <p className="section-subtitle">
          See how businesses are transforming their advertising with Ryze AI
        </p>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-content">
                <p className="testimonial-text">"{testimonial.content}"</p>
              </div>
              <div className="testimonial-footer">
                <div>
                  <h4 className="testimonial-name">{testimonial.name}</h4>
                  <p className="testimonial-role">{testimonial.role}</p>
                </div>
                <div className="roas-badge">
                  {testimonial.roas}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="trustpilot-section">
          <div className="trustpilot-rating">
            <div className="stars">★★★★★</div>
            <span className="rating">4.9/5.0</span>
          </div>
          <p className="trustpilot-text">Rated excellent on Trustpilot by 200+ clients</p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;