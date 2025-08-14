import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>LumiBella Fashion</h3>
            <p>Your trusted partner for exquisite jewelry collection.</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>📞 +91 98765 43210</p>
            <p>✉️ info@lumibellafashion.com</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 LumiBella Fashion. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
