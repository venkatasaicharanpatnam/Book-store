import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <span>📚</span> Bookle
            </div>
            <p>Your favorite online bookstore. Discover thousands of books across every genre.</p>
            <div className="social-links">
              <a href="#" className="social-link">f</a>
              <a href="#" className="social-link">t</a>
              <a href="#" className="social-link">in</a>
              <a href="#" className="social-link">ig</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Customer Support</h4>
            <ul>
              <li><Link to="/">Help Center</Link></li>
              <li><Link to="/">Track Order</Link></li>
              <li><Link to="/">Return Policy</Link></li>
              <li><Link to="/">Privacy Policy</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li><Link to="/books">All Books</Link></li>
              <li><Link to="/books?category=New">New Arrivals</Link></li>
              <li><Link to="/books">Best Sellers</Link></li>
              <li><Link to="/books">Gift Cards</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Us</h4>
            <ul>
              <li>📞 +200-555-012</li>
              <li>✉️ bookle@email.com</li>
              <li>📍 123 Book Street, NY 10001</li>
              <li>🕐 Mon-Sat: 9AM - 6PM</li>
            </ul>
          </div>

          <div className="footer-newsletter">
            <h4>Newsletter</h4>
            <p>Get the latest book deals and updates in your inbox.</p>
            <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
              <input type="email" placeholder="Your email address" />
              <button type="submit" className="btn btn-primary">Subscribe</button>
            </form>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; 2024 Bookle. All rights reserved.</p>
          <div className="footer-badges">
            <span className="footer-badge">🔒 Secure Payment</span>
            <span className="footer-badge">↩ Returns &amp; Refund</span>
            <span className="footer-badge">🎧 Quality Support</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
