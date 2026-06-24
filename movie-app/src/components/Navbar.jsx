import React from 'react';

export const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <svg width="25" height="20" viewBox="0 0 25 20" fill="#FC4747" xmlns="http://www.w3.org/2000/svg">
          <path d="M19.75 0H2.25C1.01 0 0 1.01 0 2.25V17.75C0 18.99 1.01 20 2.25 20H19.75C20.99 20 22 18.99 22 17.75V2.25C22 1.01 20.99 0 19.75 0ZM2.25 2.5H4.75V5H2.25V2.5ZM2.25 7.5H4.75V10H2.25V7.5ZM2.25 12.5H4.75V15H2.25V12.5ZM19.75 17.5H2.25V17.25H4.75V15H17.25V17.25H19.75V17.5ZM17.25 12.5H4.75V7.5H17.25V12.5ZM17.25 5H4.75V2.5H17.25V5ZM19.75 15H17.25V12.5H19.75V15ZM19.75 10H17.25V7.5H19.75V10ZM19.75 5H17.25V2.5H19.75V5Z"/>
        </svg>
      </div>
      <div className="nav-links">
        <span className="nav-item">🏠</span>
        <span className="nav-item">🎬</span>
        <span className="nav-item active">📺</span>
        <span className="nav-item">🔖</span>
      </div>
      <div className="avatar">
        <img src="https://avatar.iran.liara.run/public/boy" alt="Avatar" />
      </div>
    </nav>
  );
};