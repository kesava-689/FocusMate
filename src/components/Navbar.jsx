import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/" className="logo-link logo-btn">FOCUSMATE</Link>
      </div>
      <ul className="nav-links">
        {/* Dropdown Button */}
        <li className="dropdown">
          <button className="dropdown-btn">
            Product ▼
          </button>
          {/* Dropdown Menu */}
          <ul className="dropdown-menu">
            <li>
              <Link to="/how-it-works">How it Works</Link>
            </li>
            <li>
              <Link to="/features">Features</Link>
            </li>
            <li>
              <Link to="/what-can-i-do">What Can I Do On Focusmate?</Link>
            </li>
            <li>
              <Link to="/science-behind-focusmate">The Science Behind Focusmate</Link>
            </li>
            <li>
              <Link to="/pricing">Pricing</Link>
            </li>
          </ul>
        </li>
        {/* Other Nav Links */}
        <li><Link to="/faq" className="nav-item">FAQ</Link></li>
        <li><Link to="/testimonials" className="nav-item">Testimonials</Link></li>
        <li><Link to="/signin" className="nav-item">Sign in</Link></li>
        <li><Link to="/signup" className="join-btn">Join for free</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
