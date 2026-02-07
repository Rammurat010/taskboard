import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <Link to="/">
              <h1>Task Manager</h1>
            </Link>
          </div>
          <nav className="nav">
            <ul className="nav-list">
              <li className="nav-item">
                <Link to="/" className="nav-link">
                  <span className="nav-icon">📋</span>
                  All Tasks
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/add" className="nav-link">
                  <span className="nav-icon">➕</span>
                  Add Task
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
