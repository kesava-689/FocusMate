import './Footer.css';

import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';

import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <h2 className="footer-title">FOCUSMATE</h2>
        <p className="footer-tagline">Virtual coworking for getting anything done.</p>

        <div className="social-icons">
          <FaTwitter className="social-icon" />
          <FaFacebook className="social-icon" />
          <FaLinkedin className="social-icon" />
          <FaInstagram className="social-icon" />
        </div>
      </div>

      <div className="footer-links">
        <div className="footer-section">
          <h3>Product</h3>
          <ul>
            <li><a href="/how-it-works">How It Works</a></li>
            <li><a href="/what-can-i-do">What Can I Do?</a></li>
            <li><a href="/science-behind-focusmate">The Science</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Resources</h3>
          <ul>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/community-guidelines">Community Guidelines</a></li>
            <li><a href="/help-center">Help Center</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Company</h3>
          <ul>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2024 Focusmate Inc. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
