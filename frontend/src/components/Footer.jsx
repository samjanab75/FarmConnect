
import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="farm-footer">

      {/* Decorative Background */}
      <div className="footer-decoration decoration-one">🌿</div>
      <div className="footer-decoration decoration-two">🌾</div>
      <div className="footer-decoration decoration-three">🌳</div>

      <div className="footer-container">

        <div className="footer-grid">

          {/* Brand */}
          <div className="footer-column">
            <h2 className="footer-logo">
              🌱 Farm<span>Connect</span>
            </h2>

            <p className="footer-description">
              Connecting farmers and families through
              traditional native produce, honest farming
              stories and trusted connections.
            </p>

            <p className="footer-tagline">
              Rooted in Tradition. Connected by Trust.
            </p>
          </div>

          {/* Explore */}
          <div className="footer-column">
            <h3>Explore</h3>

            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">Our Products</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="footer-column">
            <h3>Our Produce</h3>

            <ul>
              <li>நாட்டு காய்கறிகள்</li>
              <li>நாட்டு பழங்கள்</li>
              <li>பாரம்பரிய தானியங்கள்</li>
              <li>நாட்டு கீரைகள்</li>
            </ul>
          </div>

          {/* Farmer */}
          <div className="footer-column">
            <h3>For Farmers</h3>

            <p className="footer-description">
              Your hard work deserves a wider market.
              Share your harvest with FarmConnect.
            </p>

            <Link
              to="/farmer/add-product"
              className="footer-button"
            >
              + Share Your Harvest
            </Link>
          </div>

        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} FarmConnect.
            All rights reserved.
          </p>

          <p>From Our Soil to Your Home. 🌱</p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
