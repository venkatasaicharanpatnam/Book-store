import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import './Checkout.css'

const STEPS = ['Cart', 'Details', 'Payment', 'Complete']

export default function Checkout() {
  const { items, totalPrice, totalItems, clearCart } = useCart()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [errors, setErrors] = useState({})

  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '', country: 'US',
    cardName: '', cardNumber: '', expiry: '', cvv: '',
    paymentMethod: 'card'
  })

  const shipping = totalPrice >= 50 ? 0 : 4.99
  const tax = totalPrice * 0.08
  const orderTotal = totalPrice + shipping + tax

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(e => ({ ...e, [name]: '' }))
  }

  const validateStep1 = () => {
    const required = ['firstName', 'lastName', 'email', 'address', 'city', 'zip']
    const newErrors = {}
    required.forEach(f => { if (!form[f].trim()) newErrors[f] = 'This field is required' })
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Invalid email address'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateStep2 = () => {
    if (form.paymentMethod !== 'card') return true
    const required = ['cardName', 'cardNumber', 'expiry', 'cvv']
    const newErrors = {}
    required.forEach(f => { if (!form[f].trim()) newErrors[f] = 'This field is required' })
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (step === 1 && !validateStep1()) return
    if (step === 2 && !validateStep2()) return
    if (step === 2) {
      clearCart()
      navigate('/order-success')
      return
    }
    setStep(s => s + 1)
  }

  if (items.length === 0 && step < 3) {
    return (
      <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
        <h2>Your cart is empty</h2>
        <Link to="/books" className="btn btn-primary" style={{ marginTop: 16 }}>Browse Books</Link>
      </div>
    )
  }

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>Checkout</h1>
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <Link to="/cart">Cart</Link>
            <span>›</span>
            <span>Checkout</span>
          </div>
        </div>
      </div>

      <div className="container checkout-layout">
        <div className="checkout-form-area">
          {/* Steps */}
          <div className="checkout-steps">
            {STEPS.map((s, i) => (
              <div key={s} className={`step-item ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
                <div className="step-circle">{i < step ? '✓' : i + 1}</div>
                <span>{s}</span>
                {i < STEPS.length - 1 && <div className="step-line" />}
              </div>
            ))}
          </div>

          {/* Step 1: Shipping Info */}
          {step === 1 && (
            <div className="form-section">
              <h2>Shipping Information</h2>

              <div className="form-row two-col">
                <div className="form-group">
                  <label>First Name *</label>
                  <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="John" />
                  {errors.firstName && <span className="field-error">{errors.firstName}</span>}
                </div>
                <div className="form-group">
                  <label>Last Name *</label>
                  <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Doe" />
                  {errors.lastName && <span className="field-error">{errors.lastName}</span>}
                </div>
              </div>

              <div className="form-row two-col">
                <div className="form-group">
                  <label>Email Address *</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@example.com" />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" />
                </div>
              </div>

              <div className="form-group">
                <label>Street Address *</label>
                <input name="address" value={form.address} onChange={handleChange} placeholder="123 Main Street, Apt 4B" />
                {errors.address && <span className="field-error">{errors.address}</span>}
              </div>

              <div className="form-row three-col">
                <div className="form-group">
                  <label>City *</label>
                  <input name="city" value={form.city} onChange={handleChange} placeholder="New York" />
                  {errors.city && <span className="field-error">{errors.city}</span>}
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input name="state" value={form.state} onChange={handleChange} placeholder="NY" />
                </div>
                <div className="form-group">
                  <label>ZIP Code *</label>
                  <input name="zip" value={form.zip} onChange={handleChange} placeholder="10001" />
                  {errors.zip && <span className="field-error">{errors.zip}</span>}
                </div>
              </div>

              <div className="form-group">
                <label>Country</label>
                <select name="country" value={form.country} onChange={handleChange}>
                  <option value="US">United States</option>
                  <option value="UK">United Kingdom</option>
                  <option value="CA">Canada</option>
                  <option value="AU">Australia</option>
                  <option value="DE">Germany</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <div className="form-section">
              <h2>Payment Information</h2>

              <div className="payment-methods">
                {[
                  { id: 'card', label: 'Credit / Debit Card', icon: '💳' },
                  { id: 'paypal', label: 'PayPal', icon: '🅿️' },
                  { id: 'bank', label: 'Bank Transfer', icon: '🏦' }
                ].map(m => (
                  <label key={m.id} className={`payment-method-option ${form.paymentMethod === m.id ? 'selected' : ''}`}>
                    <input type="radio" name="paymentMethod" value={m.id} checked={form.paymentMethod === m.id} onChange={handleChange} />
                    <span>{m.icon}</span>
                    <span>{m.label}</span>
                  </label>
                ))}
              </div>

              {form.paymentMethod === 'card' && (
                <div className="card-fields">
                  <div className="form-group">
                    <label>Cardholder Name *</label>
                    <input name="cardName" value={form.cardName} onChange={handleChange} placeholder="John Doe" />
                    {errors.cardName && <span className="field-error">{errors.cardName}</span>}
                  </div>
                  <div className="form-group">
                    <label>Card Number *</label>
                    <input name="cardNumber" value={form.cardNumber} onChange={handleChange} placeholder="1234 5678 9012 3456" maxLength={19} />
                    {errors.cardNumber && <span className="field-error">{errors.cardNumber}</span>}
                  </div>
                  <div className="form-row two-col">
                    <div className="form-group">
                      <label>Expiry Date *</label>
                      <input name="expiry" value={form.expiry} onChange={handleChange} placeholder="MM/YY" maxLength={5} />
                      {errors.expiry && <span className="field-error">{errors.expiry}</span>}
                    </div>
                    <div className="form-group">
                      <label>CVV *</label>
                      <input name="cvv" value={form.cvv} onChange={handleChange} placeholder="123" maxLength={4} type="password" />
                      {errors.cvv && <span className="field-error">{errors.cvv}</span>}
                    </div>
                  </div>
                </div>
              )}

              {form.paymentMethod !== 'card' && (
                <div className="alt-payment-note">
                  <p>You will be redirected to complete payment via {form.paymentMethod === 'paypal' ? 'PayPal' : 'your bank'} after placing your order.</p>
                </div>
              )}

              <div className="shipping-summary">
                <h3>Shipping to</h3>
                <p>{form.firstName} {form.lastName}</p>
                <p>{form.address}</p>
                <p>{form.city}{form.state ? `, ${form.state}` : ''} {form.zip}</p>
                <p>{form.email}</p>
              </div>
            </div>
          )}

          <div className="checkout-nav">
            {step > 1 && (
              <button className="btn btn-outline" onClick={() => setStep(s => s - 1)}>
                ← Back
              </button>
            )}
            <button className="btn btn-primary" onClick={handleNext}>
              {step === 2 ? '🎉 Place Order' : 'Continue →'}
            </button>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="checkout-sidebar">
          <h3>Order Summary</h3>
          <div className="checkout-items">
            {items.map(item => (
              <div key={item.id} className="checkout-item">
                <img src={item.image} alt={item.title} />
                <div className="checkout-item-info">
                  <p className="ci-title">{item.title}</p>
                  <p className="ci-author">by {item.author}</p>
                  <p className="ci-qty">Qty: {item.quantity}</p>
                </div>
                <span className="ci-price">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="checkout-summary-lines">
            <div className="checkout-summary-line">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="checkout-summary-line">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="checkout-summary-line">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
          </div>

          <div className="checkout-total">
            <span>Total</span>
            <span>${orderTotal.toFixed(2)}</span>
          </div>

          <div className="checkout-trust">
            <span>🔒 Secure 256-bit SSL encryption</span>
            <span>↩ 30-day return policy</span>
          </div>
        </div>
      </div>
    </div>
  )
}
