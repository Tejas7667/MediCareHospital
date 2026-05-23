// src/Components/Header/Header.jsx
import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo Section */}
        <div className="logo-section">
          <div className="logo">
            <span className="logo-icon">🏥</span>
            <span className="logo-text">MediCare<span className="logo-highlight">Hospital</span></span>
          </div>
          <div className="tagline">Your Health, Our Priority</div>
        </div>

        {/* Desktop Navigation */}
        <nav className="nav-menu">
          <ul className="nav-links">
            <li><a href="/" className="nav-link active">🏡 Home</a></li>
            <li><a href="#about" className="nav-link">📖 About Us</a></li>
            <li><a href="#services" className="nav-link">⚙️ Services</a></li>
            <li><a href="#doctors" className="nav-link">🩺 Doctors</a></li>
            {/* <li><a href="#appointments" className="nav-link">🗓️ Appointments</a></li> */}
            <li><a href="/ai-assistant" className="nav-link">🧠 AI Assistant</a></li>
            {/* <li><a href="#contact" className="nav-link">Contact</a></li> */}
          </ul>
        </nav> 

        {/* User Actions */}
        <div className="user-actions">
          <button className="emergency-btn">
            <span className="emergency-icon">🚨</span>
            Emergency: 911
          </button>
          
          <div className="auth-buttons">
            <a className="login-btn" href="/login">Login</a>
            <a className="signup-btn" href="/signUpForm">Sign Up</a>
          </div>

          {/* Profile Dropdown (when logged in) */}
          <div className="profile-dropdown" onClick={toggleDropdown}>
            <div className="profile-icon">
              <img src="https://ui-avatars.com/api/?background=667eea&color=fff&name=User" alt="Profile" />
            </div>
            {isDropdownOpen && (
              <div className="dropdown-menu">
                <a href="/profile" className="dropdown-item">👤 My Profile</a>
                <a href="/dashboard" className="dropdown-item">📊 Dashboard</a>
                <a href="/appointments" className="dropdown-item">📅 My Appointments</a>
                <a href="/settings" className="dropdown-item">⚙️ Settings</a>
                <div className="dropdown-divider"></div>
                <a href="/logout" className="dropdown-item logout">🚪 Logout</a>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="mobile-menu-btn" onClick={toggleMobileMenu}>
          <div className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          <li><a href="/" onClick={toggleMobileMenu}>🏠 Home</a></li>
          <li><a href="/about" onClick={toggleMobileMenu}>📖 About Us</a></li>
          <li><a href="/services" onClick={toggleMobileMenu}>💊 Services</a></li>
          <li><a href="/doctors" onClick={toggleMobileMenu}>👨‍⚕️ Doctors</a></li>
          <li><a href="/appointments" onClick={toggleMobileMenu}>📅 Appointments</a></li>
          <li><a href="/contact" onClick={toggleMobileMenu}>📞 Contact</a></li>
          <li><div className="mobile-divider"></div></li>
          <li><button className="mobile-emergency-btn">🚨 Emergency: 911</button></li>
          <li><div className="mobile-auth-buttons">
            <button className="mobile-login-btn">Login</button>
            <button className="mobile-signup-btn">Sign Up</button>
          </div></li>
        </ul>
      </div>
    </header>
  );
};

export default Header;