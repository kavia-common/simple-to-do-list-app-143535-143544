import React from 'react';
import './Navbar.css';

// PUBLIC_INTERFACE 
const Navbar = () => {
  return (
    <nav className="nav">
      <h1 className="nav__logo">Dashboard</h1>
      <div className="nav__search">
        <input type="text" placeholder="Search your task here..." className="nav__search-input" />
        <button className="nav__search-btn">
          <img src="/assets/figma_image_37_42.png" alt="Search" />
        </button>
      </div>
      <div className="nav__actions">
        <button className="nav__action-btn notifications">
          <img src="/assets/figma_image_442_912.png" alt="Notifications" />
        </button>
        <button className="nav__action-btn calendar">
          <img src="/assets/figma_image_442_928.png" alt="Calendar" />
        </button>
        <div className="nav__date">
          <div className="nav__date-day">Tuesday</div>
          <div className="nav__date-full">20/06/2023</div>
        </div>
        <div className="nav__team">
          <div className="nav__team-avatars">
            <img src="/assets/figma_image_442_962.png" alt="Team member" className="nav__team-avatar" />
            <img src="/assets/figma_image_443_1312.png" alt="Team member" className="nav__team-avatar" />
            <img src="/assets/figma_image_449_1409.png" alt="Team member" className="nav__team-avatar" />
            <img src="/assets/figma_image_449_1486.png" alt="Team member" className="nav__team-avatar" />
            <div className="nav__team-count">+4</div>
          </div>
          <button className="nav__team-invite">Invite</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
