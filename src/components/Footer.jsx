import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-text">Ryze</span>
              <span className="logo-badge">AI</span>
            </div>
            <p className="brand-description">
              Autonomous AI marketing platform that manages and optimizes 
              your advertising campaigns 24/7.
            </p>
            <div className="social-links">
              <a href="https://twitter.com" className="social-link" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="https://linkedin.com" className="social-link" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="https://facebook.com" className="social-link" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com" className="social-link" aria-label="Instagram">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Product</h4>
            <a href="/features">Features</a>
            <a href="/pricing">Pricing</a>
            <a href="/integrations">Integrations</a>
            <a href="/updates">Updates</a>
          </div>

          <div className="footer-links">
            <h4>Company</h4>
            <a href="/about">About</a>
            <a href="/careers">Careers</a>
            <a href="/blog">Blog</a>
            <a href="/press">Press</a>
          </div>

          <div className="footer-links">
            <h4>Resources</h4>
            <a href="/help">Help Center</a>
            <a href="/docs">Documentation</a>
            <a href="/community">Community</a>
            <a href="/contact">Contact</a>
          </div>

          <div className="footer-legal">
            <h4>Legal</h4>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/cookies">Cookie Policy</a>
            <a href="/security">Security</a>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="copyright">
            © 2024 Ryze AI. All rights reserved.
          </div>
          <div className="footer-info">
            <span>Made with ❤️ for better advertising</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;