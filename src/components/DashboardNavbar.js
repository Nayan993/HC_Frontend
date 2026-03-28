import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./DashboardNavbar.css";

const DashboardNavbar = ({ onProfileClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (e) => {
      const clickedInsideNavbar = e.target.closest(".dashboard-navbar");
      if (!clickedInsideNavbar) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const toggleMenu = (e) => {
    e.stopPropagation();
    setMenuOpen(!menuOpen);
  };

  const handleProfileClick = (e) => {
    e.stopPropagation();
    console.log("Profile clicked");
    onProfileClick(); // 🔥 trigger parent state
    setMenuOpen(false);
  };

  return (
    <nav className="dashboard-navbar">
      <div className="dashboard-navbar-left">
        <h1 className="dashboard-brand">
          HC
          <span className="dashboard-sub-brand">Healthy Contributors</span>
        </h1>
      </div>

      <div className="dashboard-navbar-center">
        <ul className="dashboard-nav-links">
          <li><Link to="/">Home</Link></li>
          <li><a href="#coding">Coding Resources</a></li>
            <li><a href="#mca">Mca Resources</a></li>
          <li><a href="#article">Articles</a></li>
          <li><a href="#assignment">Assignment</a></li>
            <li><a href="#feedback">Add Feedback</a></li>
        </ul>
      </div>

      <div className="dashboard-navbar-right hide-on-mobile">
        <span className="dashboard-profile-link" onClick={handleProfileClick}>
          Your Profile
        </span>
      </div>

      <div className="dashboard-hamburger" onClick={toggleMenu}>
        <div className={menuOpen ? "dashboard-bar open" : "dashboard-bar"}></div>
        <div className={menuOpen ? "dashboard-bar open" : "dashboard-bar"}></div>
        <div className={menuOpen ? "dashboard-bar open" : "dashboard-bar"}></div>
      </div>

      {menuOpen && (
        <div className="dashboard-mobile-menu">
          <ul>
            <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
            <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
            <li><a href="#developer-section1" onClick={() => setMenuOpen(false)}>Developer</a></li>
            <li>
              <span className="dashboard-mobile-link" onClick={handleProfileClick}>
                Your Profile
              </span>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default DashboardNavbar;
