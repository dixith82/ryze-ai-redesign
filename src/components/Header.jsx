import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom'; // REMOVE Link, keep useNavigate
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavClick = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const handleFeaturesClick = () => {
    if (window.location.pathname === '/') {
      const element = document.getElementById('features');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById('features');
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <div className="nav-logo">
            <span className="logo-text">Ryze</span>
            <span className="logo-badge">AI</span>
          </div>

          <div className="nav-links">
            <button onClick={handleFeaturesClick} className="nav-link">Features</button>
            <button onClick={() => handleNavClick('/testimonials')} className="nav-link">Testimonials</button>
            <button onClick={() => handleNavClick('/pricing')} className="nav-link">Pricing</button>
            <button onClick={() => handleNavClick('/about')} className="nav-link">About</button>
            <button className="btn btn-secondary" onClick={() => alert('Book Demo clicked!')}>Book Demo</button>
            <button className="btn btn-primary" onClick={() => alert('Get Started clicked!')}>Get Started</button>
          </div>

          <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {isMenuOpen && (
          <div className="mobile-menu">
            <button onClick={handleFeaturesClick} className="mobile-nav-link">Features</button>
            <button onClick={() => handleNavClick('/testimonials')} className="mobile-nav-link">Testimonials</button>
            <button onClick={() => handleNavClick('/pricing')} className="mobile-nav-link">Pricing</button>
            <button onClick={() => handleNavClick('/about')} className="mobile-nav-link">About</button>
            <div className="mobile-buttons">
              <button className="btn btn-secondary" onClick={() => alert('Book Demo clicked!')}>Book Demo</button>
              <button className="btn btn-primary" onClick={() => alert('Get Started clicked!')}>Get Started</button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;