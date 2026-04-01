import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import StarRating from './StarRating.jsx'
import './BookCard.css'

export default function BookCard({ book }) {
  const { addToCart, items } = useCart()
  const inCart = items.some(item => item.id === book.id)

  const discount = book.originalPrice
    ? Math.round((1 - book.price / book.originalPrice) * 100)
    : 0

  return (
    <div className="book-card">
      <Link to={`/books/${book.id}`} className="book-card-image-wrap">
        {discount > 0 && <span className="discount-tag">-{discount}%</span>}
        {book.badge && (
          <span className={`badge badge-${book.badge} book-badge`}>
            {book.badge === 'bestseller' ? 'Best Seller' : book.badge === 'new' ? 'New' : 'Featured'}
          </span>
        )}
        <img src={book.image} alt={book.title} className="book-cover" />
        <div className="book-overlay">
          <Link to={`/books/${book.id}`} className="quick-view-btn">Quick View</Link>
        </div>
      </Link>

      <div className="book-card-body">
        <p className="book-category">{book.category}</p>
        <Link to={`/books/${book.id}`}>
          <h3 className="book-title">{book.title}</h3>
        </Link>
        <p className="book-author">by {book.author}</p>
        <StarRating rating={book.rating} reviews={book.reviews} />

        <div className="book-price-row">
          <div className="book-prices">
            <span className="price-current">${book.price.toFixed(2)}</span>
            {book.originalPrice && (
              <span className="price-original">${book.originalPrice.toFixed(2)}</span>
            )}
          </div>
          <button
            className={`add-cart-btn ${inCart ? 'in-cart' : ''}`}
            onClick={() => addToCart(book)}
          >
            {inCart ? '✓ Added' : '+ Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}
