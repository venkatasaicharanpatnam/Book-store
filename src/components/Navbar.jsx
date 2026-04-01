import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import './Navbar.css'

export default function Navbar() {
  const { totalItems } = useCart()
  const [searchQuery, setSearchQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/books?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
  }

  return (
    <header className="navbar-wrapper">
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-left">
            <span>📞 +200-555-012</span>
            <span>✉️ bookle@email.com</span>
            <span>🕐 Sunday - Friday: 9AM - 6PM</span>
          </div>
          <div className="topbar-right">
            <Link to="/books">Shop</Link>
            <Link to="/books">Blog</Link>
            <Link to="/books">Pages</Link>
            <Link to="/">Contact Us</Link>
          </div>
        </div>
      </div>

      <nav className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="logo">
            <div className="logo-icon">📚</div>
            <span>Bookle</span>
          </Link>

          <form onSubmit={handleSearch} className="search-bar">
            <input
              type="text"
              placeholder="Search for books, authors..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="search-btn">
              🔍
            </button>
          </form>

          <div className="nav-actions">
            <button className="icon-btn" title="Wishlist">
              🤍
            </button>
            <Link to="/cart" className="cart-btn icon-btn">
              🛒
              {totalItems > 0 && (
                <span className="cart-badge">{totalItems}</span>
              )}
            </Link>
          </div>

          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <div className="container nav-links-inner">
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/books" onClick={() => setMenuOpen(false)}>Shop</Link>
            <Link to="/books?category=Fantasy" onClick={() => setMenuOpen(false)}>Fantasy</Link>
            <Link to="/books?category=Romance" onClick={() => setMenuOpen(false)}>Romance</Link>
            <Link to="/books?category=Crime Fiction" onClick={() => setMenuOpen(false)}>Crime Fiction</Link>
            <Link to="/books?category=Self Help" onClick={() => setMenuOpen(false)}>Self Help</Link>
            <Link to="/cart" onClick={() => setMenuOpen(false)}>Cart</Link>
            <Link to="/checkout" onClick={() => setMenuOpen(false)}>Checkout</Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
