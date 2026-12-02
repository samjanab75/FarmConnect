
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <a href="/" className="navbar-logo">
          <span className="logo-icon">🌱</span>
          <span>Farm<span className="logo-green">Connect</span></span>
        </a>

        {/* Navigation Links */}
        <div className="navbar-links">
          <a href="/">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Login Button */}
        <button className="login-btn">
          Login
        </button>

      </div>
    </nav>
  )
}

export default Navbar
