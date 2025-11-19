import React from "react";
import "./Header.css";
import { FiBell, FiSettings } from "react-icons/fi";
export default function Header() {
  return (
    <header className="header">
      <div className="head-right">
        <div className="header-icon">
          <FiBell size={20} />
        </div>
        <div className="header-icon">
          <FiSettings size={20} />
        </div>
        <div className="profile-img">
          <img src="https://i.pravatar.cc/60" alt="profile" />
        </div>
      </div>
      <div className="header-line"></div>
    </header>
  );
}
