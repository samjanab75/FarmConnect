
import { useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'
import { CartContext } from '../context/CartContext'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)

  const { cartCount } = useContext(CartContext)

  const closeMenu = () => {
    setMenuOpen(false)
    setProductsOpen(false)
  }

  const categoryLinks = [
    { name: 'All Products', value: 'all' },
    { name: 'நாட்டு காய்கறிகள்', value: 'vegetables' },
    { name: 'நாட்டு பழங்கள்', value: 'fruits' },
    { name: 'பாரம்பரிய தானியங்கள்', value: 'grains' },
    { name: 'நாட்டு கீரைகள்', value: 'greens' },
  ]

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-icon">🌱</span>
          <span>
            Farm<span className="logo-green">Connect</span>
          </span>
        </Link>

        <div className={`navbar-links ${menuOpen ? 'active' : ''}`}>

          <Link to="/" onClick={closeMenu}>Home</Link>

          {/* Products Dropdown */}
          <div
            className={`products-nav-item ${productsOpen ? 'dropdown-active' : ''}`}
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              className="products-nav-button"
              onClick={() => setProductsOpen(!productsOpen)}
              aria-expanded={productsOpen}
            >
              Products
              <span className="dropdown-arrow">⌄</span>
            </button>

            <div className="products-dropdown">
              {categoryLinks.map((category) => (
                <Link
                  key={category.value}
                  to={
                    category.value === 'all'
                      ? '/products'
                      : `/products?category=${category.value}`
                  }
                  onClick={closeMenu}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          <Link
            to="/farmer/add-product"
            className="add-product-link"
            onClick={closeMenu}
          >
            + Add Product
          </Link>

          <Link to="/about" onClick={closeMenu}>About</Link>
          <Link to="/contact" onClick={closeMenu}>Contact</Link>

          <Link
            to="/login"
            className="mobile-login"
            onClick={closeMenu}
          >
            Login
          </Link>
        </div>

        <Link
          to="/cart"
          className="cart-link"
          aria-label={`Shopping cart, ${cartCount} items`}
          onClick={closeMenu}
        >
          <span className="cart-icon">🛒</span>
          <span className="cart-count">{cartCount}</span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

      </div>
    </nav>
  )
}

export default Navbar
