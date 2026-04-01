import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { books } from '../data/books.js'
import { useCart } from '../context/CartContext.jsx'
import StarRating from '../components/StarRating.jsx'
import BookCard from '../components/BookCard.jsx'
import './BookDetails.css'

const TABS = ['Description', 'Additional Information', 'Reviews (3)']

export default function BookDetails() {
  const { id } = useParams()
  const book = books.find(b => b.id === Number(id))
  const { addToCart, items } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('Description')
  const [addedMsg, setAddedMsg] = useState(false)

  const inCart = items.some(item => item.id === book?.id)
  const related = books.filter(b => b.category === book?.category && b.id !== book?.id).slice(0, 4)

  if (!book) {
    return (
      <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
        <h2>Book not found</h2>
        <Link to="/books" className="btn btn-primary" style={{ marginTop: 16 }}>Back to Shop</Link>
      </div>
    )
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addToCart(book)
    setAddedMsg(true)
    setTimeout(() => setAddedMsg(false), 2000)
  }

  const discount = book.originalPrice
    ? Math.round((1 - book.price / book.originalPrice) * 100)
    : 0

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>Shop Details</h1>
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <Link to="/books">Shop</Link>
            <span>›</span>
            <span>{book.title}</span>
          </div>
        </div>
      </div>

      <div className="container details-layout">
        {/* Images */}
        <div className="details-gallery">
          <div className="main-image-wrap">
            {discount > 0 && <span className="discount-tag">-{discount}%</span>}
            <img src={book.image} alt={book.title} className="main-image" />
          </div>
          <div className="thumbnail-strip">
            {[0, 1, 2, 3].map(i => (
              <div key={i} className="thumb active-thumb">
                <img src={book.image} alt={book.title} />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="details-info">
          <p className="details-category">{book.category}</p>
          <h1 className="details-title">{book.title}</h1>
          <p className="details-author">By <strong>{book.author}</strong></p>

          <div className="details-rating">
            <StarRating rating={book.rating} reviews={book.reviews} size="md" />
          </div>

          <div className="details-price">
            <span className="price-big">${book.price.toFixed(2)}</span>
            {book.originalPrice && (
              <span className="price-old">${book.originalPrice.toFixed(2)}</span>
            )}
            {discount > 0 && <span className="price-save">Save {discount}%</span>}
          </div>

          <p className="details-desc">{book.description}</p>

          <div className="details-meta">
            <div className="meta-row">
              <span>Publisher:</span>
              <strong>{book.publisher}</strong>
            </div>
            <div className="meta-row">
              <span>Language:</span>
              <strong>{book.language}</strong>
            </div>
            <div className="meta-row">
              <span>Pages:</span>
              <strong>{book.pages}</strong>
            </div>
            <div className="meta-row">
              <span>ISBN:</span>
              <strong>{book.isbn}</strong>
            </div>
            <div className="meta-row">
              <span>Availability:</span>
              <strong className={book.stock > 0 ? 'in-stock' : 'out-stock'}>
                {book.stock > 0 ? `In Stock (${book.stock} left)` : 'Out of Stock'}
              </strong>
            </div>
          </div>

          <div className="add-to-cart-section">
            <div className="quantity-control">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(q => Math.min(book.stock, q + 1))}>+</button>
            </div>
            <button
              className={`btn btn-primary add-main-btn ${addedMsg ? 'added' : ''}`}
              onClick={handleAddToCart}
              disabled={book.stock === 0}
            >
              {addedMsg ? '✓ Added to Cart!' : inCart ? 'Add More' : 'Add to Cart'}
            </button>
            <Link to="/cart" className="btn btn-outline">View Cart</Link>
          </div>

          {addedMsg && <p className="add-feedback">Item added to your cart successfully!</p>}
        </div>
      </div>

      {/* Tabs */}
      <div className="container details-tabs-section">
        <div className="tabs-header">
          {TABS.map(tab => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="tab-content">
          {activeTab === 'Description' && (
            <div className="tab-pane">
              <h3>About This Book</h3>
              <p>{book.description}</p>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, nec aliquam nisl nisl sit amet nisl. Sed euismod, nisl vel ultricies lacinia.</p>
              <h3>What You'll Learn</h3>
              <ul>
                <li>Deep insights into {book.category} literature</li>
                <li>Engaging narrative from {book.author}</li>
                <li>Richly developed characters and storylines</li>
                <li>Thought-provoking themes and ideas</li>
              </ul>
            </div>
          )}
          {activeTab === 'Additional Information' && (
            <div className="tab-pane">
              <table className="info-table">
                <tbody>
                  <tr><td>Publisher</td><td>{book.publisher}</td></tr>
                  <tr><td>Author</td><td>{book.author}</td></tr>
                  <tr><td>Language</td><td>{book.language}</td></tr>
                  <tr><td>Pages</td><td>{book.pages}</td></tr>
                  <tr><td>ISBN</td><td>{book.isbn}</td></tr>
                  <tr><td>Category</td><td>{book.category}</td></tr>
                  <tr><td>Rating</td><td>{book.rating} / 5</td></tr>
                </tbody>
              </table>
            </div>
          )}
          {activeTab.startsWith('Reviews') && (
            <div className="tab-pane">
              {[
                { name: 'Alice M.', rating: 5, text: 'Absolutely loved this book! Couldn\'t put it down.' },
                { name: 'Bob K.', rating: 4, text: 'Great read, highly recommended for fans of the genre.' },
                { name: 'Carol T.', rating: 4, text: 'Well-written and engaging from start to finish.' }
              ].map((review, i) => (
                <div key={i} className="review-item">
                  <div className="review-header">
                    <div className="reviewer-avatar">{review.name[0]}</div>
                    <div>
                      <strong>{review.name}</strong>
                      <StarRating rating={review.rating} size="sm" />
                    </div>
                  </div>
                  <p>{review.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="container related-section">
          <h2 className="section-title">Related Products</h2>
          <p className="section-subtitle">More books you might enjoy</p>
          <div className="related-grid">
            {related.map(b => <BookCard key={b.id} book={b} />)}
          </div>
        </div>
      )}
    </div>
  )
}
