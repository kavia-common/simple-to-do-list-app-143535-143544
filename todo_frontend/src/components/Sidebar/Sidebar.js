import React from 'react';
import './Sidebar.css';

// PUBLIC_INTERFACE
const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar__profile">
        <img src="/assets/figma_image_16_41.png" alt="Profile" className="sidebar__profile-img" />
        <h2 className="sidebar__profile-name">Sundar Gurung</h2>
        <p className="sidebar__profile-email">sundargurung360@gmail.com</p>
      </div>
      <nav className="sidebar__nav">
        <a href="#" className="sidebar__nav-item active">
          <span className="sidebar__nav-icon dashboard-icon"></span>
          Dashboard
        </a>
        <a href="#" className="sidebar__nav-item">
          <span className="sidebar__nav-icon mytask-icon"></span>
          My Task
        </a>
        <a href="#" className="sidebar__nav-item">
          <span className="sidebar__nav-icon categories-icon"></span>
          Task Categories
        </a>
        <a href="#" className="sidebar__nav-item">
          <span className="sidebar__nav-icon vital-icon"></span>
          Vital Task
        </a>
        <a href="#" className="sidebar__nav-item">
          <span className="sidebar__nav-icon settings-icon"></span>
          Settings
        </a>
        <a href="#" className="sidebar__nav-item">
          <span className="sidebar__nav-icon help-icon"></span>
          Help
        </a>
        <a href="#" className="sidebar__nav-item sidebar__nav-item--logout">
          <span className="sidebar__nav-icon logout-icon"></span>
          Logout
        </a>
      </nav>
    </aside>
  );
};

export default Sidebar;
