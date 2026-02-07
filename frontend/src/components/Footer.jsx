import React from "react";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p>© {currentYear} Task Manager. All rights reserved.</p>
          <p className="footer-subtitle">Stay organized, stay productive</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
