import { Link } from "react-router-dom"
import "./Footer.css"

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Branding */}
        <div className="footer-section">
          <div className="footer-logo">
            <img src="/hat-logo.png" alt="Recipy Logo" className="footer-logo-img" />
         
          <h2 className="footer-title">Recipy</h2>
          </div>
          <p className="footer-text">Inspiration zum Kochen & Genießen – jeden Tag neu.</p>
        </div>

        {/* Navigation */}
        <div className="footer-section">
          <h3 className="footer-subtitle">Navigation</h3>
          <ul className="footer-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/recipes">Explore</Link>
            </li>
            <li>
              <Link to="/favorites">Favoriten</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3 className="footer-subtitle">Contact</h3>
          <p className="footer-text">Questions or Feedback?</p>
          <a href="mailto:contact@mail.app" className="footer-link">
            contact@mail.app
          </a>
        </div>

        {/* Social */}
        <div className="footer-section">
          <h3 className="footer-subtitle">Folge uns</h3>
          <div className="social-icons">
            <a href="github.com" aria-label="Instagram">
              <i className="social-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </i>
            </a>
            <a href="github.com" aria-label="Twitter">
              <i className="social-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4l11.733 16h4.267l-11.733 -16z"></path>
                  <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path>
                </svg>
              </i>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} <strong>Recipy</strong>. Made with ❤️ for Foodies.
        </span>
      </div>
    </footer>
  )
}

export default Footer
