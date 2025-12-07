import React from 'react';
import { NavLink } from 'react-router-dom';
import { Button } from '../ui/Button';
import './Navbar.css';

export const Navbar: React.FC = () => {
  return (
    <nav className="navbar glass-panel">
      <div className="container navbar-content">
        <NavLink to="/" className="brand">
          <span className="brand-logo">✨</span>
          <span className="brand-text text-gradient">VisualGen</span>
        </NavLink>
        
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            Generate
          </NavLink>
          <NavLink to="/history" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            History
          </NavLink>
        </div>

        <div className="nav-actions">
           {/* Placeholder for user profile or settings */}
           <Button variant="ghost" size="sm">Log In</Button>
        </div>
      </div>
    </nav>
  );
};
