import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ onSignupClick, onLoginClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".navbar")) {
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

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="brand">
          HC
          <span className="sub-brand">Healthy Contributors</span>
        </h1>
      </div>

      <div className="navbar-center">
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#developer-section1">Developer</a></li>
          <li>
            <button onClick={onSignupClick} className="button-link nav-button-link">
              Sign Up
            </button>
          </li>
          <li>
            <button onClick={onLoginClick} className="button-link nav-button-link">
              Login
            </button>
          </li>
        </ul>
      </div>

      <div className="hamburger" onClick={toggleMenu}>
        <div className={menuOpen ? "bar open" : "bar"}></div>
        <div className={menuOpen ? "bar open" : "bar"}></div>
        <div className={menuOpen ? "bar open" : "bar"}></div>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <ul>
            <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
            <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
            <li><a href="#developer-section1" onClick={() => setMenuOpen(false)}>Developer</a></li>
            <li>
              <span className="mobile-link" onClick={() => { setMenuOpen(false); onSignupClick(); }}>
                Sign Up
              </span>
            </li>
            <li>
              <span className="mobile-link" onClick={() => { setMenuOpen(false); onLoginClick(); }}>
                Login
              </span>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
