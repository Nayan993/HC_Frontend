import React from 'react';
import './DashboardFooter.css';
import { Link } from 'react-router-dom';

const DashboardFooter = () => {
  return (
    <footer className="dash-footer">
      <div className="dash-footer-left">
        <h2>HC</h2>
        <p>Healthy Contributors</p>
        <p>&copy; {new Date().getFullYear()} HC. All rights reserved.</p>
      </div>
      <div className="dash-footer-right">
        <h3>Links</h3>
        <div className="dash-footer-links-grid">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><a href="#article">Articles</a></li>
            <li><a href="#assignment">Assignment</a></li>
          </ul>
          <ul>
            <li><a href="#coding">Coding Resources</a></li>
            <li><a href="#mca">Mca Resources</a></li>
             <li><a href="#feedback">Add Feedback</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default DashboardFooter;
