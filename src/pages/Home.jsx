import { Link } from 'react-router-dom'
import { books, categories } from '../data/books.js'
import BookCard from '../components/BookCard.jsx'
import './Home.css'

export default function Home() {
  const featuredBooks = books.filter(b => b.badge === 'featured' || b.badge === 'bestseller').slice(0, 4)
  const bestSellers = books.filter(b => b.badge === 'bestseller').slice(0, 4)
  const newArrivals = books.filter(b => b.badge === 'new').slice(0, 4)
  const topBooks = books.slice(0, 6)

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="container hero-content">
          <div className="hero-text">
            <p className="hero-eyebrow">Featured Books</p>
            <h1>Expand Your Mind<br />Reading a Book</h1>
            <p className="hero-desc">Discover thousands of books across every genre. From timeless classics to the latest bestsellers, find your next great read today.</p>
            <div className="hero-cta">
              <Link to="/books" className="btn btn-primary">Shop Now</Link>
              <Link to="/books?category=bestseller" className="btn btn-outline hero-btn-outline">Best Sellers</Link>
            </div>
          </div>
          <div className="hero-books">
            {books.slice(0, 3).map(book => (
              <Link key={book.id} to={`/books/${book.id}`} className="hero-book-card">
                <img src={book.image} alt={book.title} />
                <div className="hero-book-info">
                  <p>{book.category}</p>
                  <h3>{book.title}</h3>
                  <strong>${book.price}</strong>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="trust-bar">
        <div className="container trust-inner">
          <div className="trust-item">
            <span className="trust-icon">↩</span>
            <div>
              <strong>Returns &amp; Refund</strong>
              <p>30-day free returns</p>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-icon">🔒</span>
            <div>
              <strong>Secure Payment</strong>
              <p>100% secure checkout</p>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-icon">🎧</span>
            <div>
              <strong>Quality Support</strong>
              <p>24/7 customer service</p>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-icon">🏷️</span>
            <div>
              <strong>Only Offers</strong>
              <p>Exclusive deals daily</p>
            </div>
          </div>
        </div>
      </section>

      {/* Top Category Books */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Top Category Books</h2>
              <p className="section-subtitle">Browse books by your favorite genre</p>
            </div>
            <Link to="/books" className="btn btn-outline">View All</Link>
          </div>
          <div className="categories-grid">
            {categories.map(cat => (
              <Link key={cat.id} to={`/books?category=${encodeURIComponent(cat.name)}`} className="category-card">
                <span className="cat-icon">{cat.icon}</span>
                <span className="cat-name">{cat.name}</span>
                <span className="cat-count">{cat.count} books</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Featured Books</h2>
              <p className="section-subtitle">Handpicked titles our readers love</p>
            </div>
            <Link to="/books" className="btn btn-outline">View All</Link>
          </div>
          <div className="books-grid">
            {featuredBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Best Sellers</h2>
              <p className="section-subtitle">The books everyone is talking about</p>
            </div>
            <Link to="/books" className="btn btn-outline">View All</Link>
          </div>
          <div className="books-grid">
            {bestSellers.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="promo-banner">
        <div className="container promo-inner">
          <div className="promo-text">
            <h2>Get 25% discount in all<br />kind of super Selling</h2>
            <p>Limited time offer on selected titles. Use code <strong>BOOKLE25</strong> at checkout.</p>
            <Link to="/books" className="btn btn-secondary">Shop Now</Link>
          </div>
          <div className="promo-image">
            <img src="https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400&h=300&fit=crop" alt="Special Offer" />
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">New Arrivals</h2>
              <p className="section-subtitle">Fresh titles just added to our collection</p>
            </div>
            <Link to="/books" className="btn btn-outline">View All</Link>
          </div>
          <div className="books-grid">
            {newArrivals.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* Top Books Tabs */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Bookle Top Books</h2>
          <p className="section-subtitle">All-time favorites from our readers</p>
          <div className="books-grid books-grid-6">
            {topBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* Author Section */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">Discover Your Favorite Author Books</h2>
          <p className="section-subtitle">Explore books from our most beloved authors</p>
          <div className="authors-strip">
            {books.map(book => (
              <Link key={book.id} to={`/books?author=${encodeURIComponent(book.author)}`} className="author-chip">
                <img src={book.image} alt={book.author} />
                <span>{book.author}</span>
              </Link>
            )).slice(0, 8)}
          </div>
        </div>
      </section>
    </div>
  )
}
