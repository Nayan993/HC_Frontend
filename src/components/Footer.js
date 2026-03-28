import React from 'react';
import './Footer.css';

const Footer = ({ onSignupClick, onLoginClick }) => {
  return (
    <footer className="footer">
      <div className="footer-left">
        <h2>HC</h2>
        <p>Healthy Contributors</p>
        <p>&copy; {new Date().getFullYear()} HC. All rights reserved.</p>
      </div>
      <div className="footer-right">
        <h3>Links</h3>
        <div className="footer-links-grid">
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="#developer-section">Contact</a></li>
            <li>
              <button onClick={onLoginClick} className="footer-btn-link">Login</button>
            </li>
          </ul>
          <ul>
            <li>
              <button onClick={onSignupClick} className="footer-btn-link">Signup</button>
            </li>
            <li><a href="#services">Services</a></li>
            <li><a href="#testi1">Testimonials</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
