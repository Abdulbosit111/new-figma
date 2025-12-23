import React from 'react'
import "./Footer.css"

const Footer = () => {
  return (
<>
<div className="contact-form-container">
      <h2 className="form-title">CONTACT ME</h2>
      <p className="form-subtitle">
        Bibendum amet at molestie mattis.
      </p>

      <form className="contact-form">
        <div className="form-group">
          <label htmlFor="name" className="form-label">Label Name</label>
          <input
            type="text"
            id="name"
            placeholder="Placeholder"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">Label Name</label>
          <input
            type="email"
            id="email"
            placeholder="Placeholder"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="subject" className="form-label">Label Name</label>
          <select id="subject" className="form-select">
            <option value="">Placeholder</option>
            <option value="1">Option 1</option>
            <option value="2">Option 2</option>
            <option value="3">Option 3</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="message" className="form-label">Label Name</label>
          <textarea
            id="message"
            placeholder="Placeholder"
            rows={5}
            className="form-textarea"
          />
        </div>

        <button type="submit" className="submit-button">
          Send Message
        </button>
      </form>
    </div>
    <footer className="footer">
      <div className="footer-top">
        <div className="logo-section">
          <div className="logo">
            <span className="logo-text">ETA HAVERICKS</span>
          </div>
        </div>

        <div className="newsletter">
          <input
            type="email"
            placeholder="Enter your email to get the latest news..."
            className="newsletter-input"
          />
          <button className="subscribe-btn">Subscribe</button>
        </div>
      </div>

      <div className="footer-columns">
        <div className="column">
          <h3 className="column-title">Column One</h3>
          <ul>
            <li>Twenty One</li>
            <li>Twenty Five</li>
            <li>Thirty Two</li>
            <li>Fourty Three</li>
            <li>Fifty Four</li>
          </ul>
        </div>

        <div className="column">
          <h3 className="column-title">Column Two</h3>
          <ul>
            <li>Sixty Two</li>
            <li>Seventy Seven</li>
            <li>Sixty Six</li>
            <li>Eighty Eight</li>
            <li>Ninety Eight</li>
          </ul>
        </div>

        <div className="column">
          <h3 className="column-title">Column Three</h3>
          <ul>
            <li>One Two</li>
            <li>Three Four</li>
            <li>Five Six</li>
            <li>Seven Eight</li>
          </ul>
        </div>

        <div className="column social-column">
          <h3 className="column-title">Join Us</h3>
          <div className="social-icons">
            <a href="#" aria-label="YouTube">▶</a>
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="LinkedIn">in</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="copyright">
          CompanyName © 2025. All rights reserved.
        </p>

        <div className="bottom-links">
          <span>Eleven</span>
          <span>Twelve</span>
          <span>Thirteen</span>
        </div>
      </div>
    </footer>

</>
  )
}

export default Footer