import React from 'react';
import Navbar from './Navbar';
import Layout from './Layout';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          © 2026 <span className="highlight">Cyber Security</span> · All rights reserved.
          <span className="footer-badge">⚡ Vaja Karan</span>
        </p>
        <div className="footer-social">
          <a href="" target="_blank"><i className="fab fa-linkedin-in"></i></a>
          <a href="" target="_blank"><i className="fab fa-github"></i></a>
          <a href="" target="_blank"><i className="fab fa-twitter"></i></a>
          <a href="https://wa.me/919724427396" target="_blank"><i className="fab fa-whatsapp"></i></a>
        </div>
      </div>
     </footer>
    );
};

export default Footer;