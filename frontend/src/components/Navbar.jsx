import React from 'react';
import { GraduationCap, LayoutDashboard, Users, LogOut } from 'lucide-react';

const Navbar = ({ activeTab, setActiveTab }) => {
  return (
    <header className="navbar-header">
      <div className="navbar-container">
        <div className="navbar-logo-section">
          <GraduationCap className="navbar-logo-icon" size={28} />
          <span className="navbar-logo-text">Student Management</span>
        </div>

        <nav className="navbar-navigation">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`navbar-tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </button>
          <button
            onClick={() => setActiveTab('students')}
            className={`navbar-tab-btn ${activeTab === 'students' ? 'active' : ''}`}
          >
            <Users size={18} />
            <span>Students</span>
          </button>
        </nav>

        <div className="navbar-actions">
          <button className="navbar-logout-btn" onClick={() => alert('Logout clicked!')}>
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
