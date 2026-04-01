import { Link } from 'react-router-dom'
import './OrderSuccess.css'

export default function OrderSuccess() {
  const orderId = `BKL-${Date.now().toString().slice(-6)}`

  return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-icon">✅</div>
        <h1>Order Placed Successfully!</h1>
        <p className="success-msg">Thank you for your purchase! Your books are on their way.</p>

        <div className="order-details">
          <div className="order-detail-row">
            <span>Order ID</span>
            <strong>{orderId}</strong>
          </div>
          <div className="order-detail-row">
            <span>Estimated Delivery</span>
            <strong>3-5 Business Days</strong>
          </div>
          <div className="order-detail-row">
            <span>Status</span>
            <strong className="status-confirmed">✓ Confirmed</strong>
          </div>
        </div>

        <div className="success-steps">
          <div className="success-step done">
            <div className="ss-icon">📦</div>
            <p>Order Placed</p>
          </div>
          <div className="ss-connector done"></div>
          <div className="success-step active">
            <div className="ss-icon">🏭</div>
            <p>Processing</p>
          </div>
          <div className="ss-connector"></div>
          <div className="success-step">
            <div className="ss-icon">🚚</div>
            <p>Shipped</p>
          </div>
          <div className="ss-connector"></div>
          <div className="success-step">
            <div className="ss-icon">🏠</div>
            <p>Delivered</p>
          </div>
        </div>

        <p className="success-note">
          A confirmation email has been sent to your email address. You can track your order using the order ID above.
        </p>

        <div className="success-actions">
          <Link to="/" className="btn btn-primary">Continue Shopping</Link>
          <Link to="/books" className="btn btn-outline">Browse More Books</Link>
        </div>
      </div>
    </div>
  )
}
