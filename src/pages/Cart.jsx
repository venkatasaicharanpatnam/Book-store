import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import './Cart.css'

export default function Cart() {
  const { items, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart()

  if (items.length === 0) {
    return (
      <div>
        <div className="page-hero">
          <div className="container">
            <h1>Shopping Cart</h1>
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span>›</span>
              <span>Cart</span>
            </div>
          </div>
        </div>
        <div className="container empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any books yet. Explore our collection!</p>
          <Link to="/books" className="btn btn-primary">Browse Books</Link>
        </div>
      </div>
    )
  }

  const shipping = totalPrice >= 50 ? 0 : 4.99
  const tax = totalPrice * 0.08
  const orderTotal = totalPrice + shipping + tax

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>Shopping Cart</h1>
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>Cart ({totalItems} items)</span>
          </div>
        </div>
      </div>

      <div className="container cart-layout">
        {/* Cart Items */}
        <div className="cart-items">
          <div className="cart-header-row">
            <span>Product</span>
            <span>Price</span>
            <span>Quantity</span>
            <span>Total</span>
            <span></span>
          </div>

          {items.map(item => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-product">
                <Link to={`/books/${item.id}`}>
                  <img src={item.image} alt={item.title} className="cart-item-img" />
                </Link>
                <div className="cart-item-details">
                  <Link to={`/books/${item.id}`}>
                    <h3>{item.title}</h3>
                  </Link>
                  <p>by {item.author}</p>
                  <span className="cart-item-category">{item.category}</span>
                </div>
              </div>

              <div className="cart-item-price">${item.price.toFixed(2)}</div>

              <div className="cart-item-qty">
                <div className="qty-control">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
              </div>

              <div className="cart-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </div>

              <button className="cart-remove-btn" onClick={() => removeFromCart(item.id)} title="Remove">
                ✕
              </button>
            </div>
          ))}

          <div className="cart-actions">
            <Link to="/books" className="btn btn-outline">← Continue Shopping</Link>
          </div>
        </div>

        {/* Order Summary */}
        <div className="cart-summary">
          <h3>Order Summary</h3>

          <div className="summary-lines">
            <div className="summary-line">
              <span>Subtotal ({totalItems} items)</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Shipping</span>
              <span className={shipping === 0 ? 'free-shipping' : ''}>
                {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            {shipping > 0 && (
              <p className="free-shipping-hint">Add ${(50 - totalPrice).toFixed(2)} more for free shipping!</p>
            )}
            <div className="summary-line">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
          </div>

          <div className="summary-total">
            <span>Order Total</span>
            <span>${orderTotal.toFixed(2)}</span>
          </div>

          <div className="coupon-section">
            <input type="text" placeholder="Coupon code (try BOOKLE25)" className="coupon-input" />
            <button className="btn btn-outline coupon-btn">Apply</button>
          </div>

          <Link to="/checkout" className="btn btn-primary checkout-btn">
            Proceed to Checkout →
          </Link>

          <div className="payment-icons">
            <span className="payment-icon">💳</span>
            <span className="payment-icon">🏦</span>
            <span className="payment-icon">📱</span>
            <span className="trust-note">🔒 Secure Checkout</span>
          </div>
        </div>
      </div>
    </div>
  )
}
