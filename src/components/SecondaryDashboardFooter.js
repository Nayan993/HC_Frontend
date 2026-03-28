import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';

const SecondaryDashboardFooter = () => {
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
          </ul>
          <ul>
            {/* <li><Link to="/signup">Signup</Link></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#testi1">Testimonials</a></li> */}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default SecondaryDashboardFooter;
