import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { FaPlus, FaMinus, FaTimes, FaShoppingBag, FaArrowLeft, FaShippingFast, FaLock, FaRupeeSign } from 'react-icons/fa'
import './Cart.css'

const Cart = () => {
  const { 
    items, 
    wishlist,
    removeFromCart, 
    updateQuantity, 
    clearCart,
    getCartTotal,
    getCartCount,
    getShippingCost,
    getTaxAmount,
    getFinalTotal,
    getDiscountAmount
  } = useCart()

  const [isCheckingOut, setIsCheckingOut] = useState(false)

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId)
    } else {
      updateQuantity(productId, newQuantity)
    }
  }

  const handleCheckout = () => {
    setIsCheckingOut(true)
    // Implement checkout logic here
    setTimeout(() => {
      alert('Proceeding to secure checkout...')
      setIsCheckingOut(false)
    }, 2000)
  }

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <div className="empty-cart-content">
              <FaShoppingBag className="empty-cart-icon" />
              <h2>Your Cart is Empty</h2>
              <p>Looks like you haven't added any items to your cart yet.</p>
              <p>Start shopping to fill your cart with beautiful jewelry!</p>
              <div className="empty-cart-actions">
                <Link to="/products" className="btn btn-primary">
                  Start Shopping
                </Link>
                {wishlist.length > 0 && (
                  <Link to="/wishlist" className="btn btn-secondary">
                    View Wishlist ({wishlist.length})
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="container">
        {/* Cart Header */}
        <div className="cart-header">
          <div className="cart-title">
            <Link to="/products" className="back-link">
              <FaArrowLeft />
              Continue Shopping
            </Link>
            <h1>Shopping Cart ({getCartCount()} {getCartCount() === 1 ? 'item' : 'items'})</h1>
          </div>
          
          <button 
            className="clear-cart-btn"
            onClick={clearCart}
          >
            Clear Cart
          </button>
        </div>

        <div className="cart-content">
          {/* Cart Items */}
          <div className="cart-items">
            <div className="cart-items-header">
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Total</span>
              <span></span>
            </div>

            {items.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-product">
                  <Link to={`/product/${item.id}`} className="item-image">
                    <img src={item.image} alt={item.name} />
                  </Link>
                  <div className="item-details">
                    <Link to={`/product/${item.id}`} className="item-name">
                      {item.name}
                    </Link>
                    <div className="item-meta">
                      <span className="item-category">{item.category}</span>
                      <span className="item-sku">SKU: {item.sku}</span>
                    </div>
                    <div className="item-features">
                      {item.features?.slice(0, 2).map((feature, index) => (
                        <span key={index} className="feature-tag">
                          {feature}
                        </span>
                      ))}
                    </div>
                    {/* Mobile Price Display */}
                    <div className="mobile-price-display">
                      <div className="mobile-item-price">
                        <span className="price-label">Unit Price:</span>
                        <div className="price-group">
                          <span className="current-price">
                            <FaRupeeSign />
                            {item.price?.toLocaleString() || '0'}
                          </span>
                          {item.originalPrice && item.originalPrice > item.price && (
                            <span className="original-price">
                              <FaRupeeSign />
                              {item.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="mobile-total-price">
                        <span className="price-label">Total:</span>
                        <span className="total-amount">
                          <FaRupeeSign />
                          {((item.price || 0) * (item.quantity || 1)).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Desktop Price Display */}
                <div className="item-price desktop-only">
                  <span className="current-price">
                    <FaRupeeSign />
                    {item.price?.toLocaleString() || '0'}
                  </span>
                  {item.originalPrice && item.originalPrice > item.price && (
                    <span className="original-price">
                      <FaRupeeSign />
                      {item.originalPrice.toLocaleString()}
                    </span>
                  )}
                  {item.discount && (
                    <span className="discount-percent">({item.discount}% OFF)</span>
                  )}
                </div>

                <div className="item-quantity">
                  <div className="quantity-controls">
                    <button 
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(item.id, (item.quantity || 1) - 1)}
                      title="Decrease quantity"
                    >
                      <FaMinus />
                    </button>
                    <span className="quantity-value">{item.quantity || 1}</span>
                    <button 
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(item.id, (item.quantity || 1) + 1)}
                      title="Increase quantity"
                    >
                      <FaPlus />
                    </button>
                  </div>
                  <span className="stock-info">
                    {(item.stockQuantity || 0) > 10 ? 'In Stock' : `Only ${item.stockQuantity || 0} left`}
                  </span>
                </div>

                {/* Desktop Total Display */}
                <div className="item-total desktop-only">
                  <span className="total-price">
                    <FaRupeeSign />
                    {((item.price || 0) * (item.quantity || 1)).toLocaleString()}
                  </span>
                  {item.originalPrice && item.originalPrice > item.price && (
                    <span className="savings">
                      Save <FaRupeeSign />{((item.originalPrice - item.price) * item.quantity).toLocaleString()}
                    </span>
                  )}
                </div>

                <div className="item-actions">
                  <button 
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                    title="Remove from cart"
                  >
                    <FaTimes />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="cart-summary">
            <div className="summary-card">
              <h3>Order Summary</h3>
              
              {/* Detailed Breakdown */}
              <div className="price-breakdown">
                <div className="summary-line">
                  <span>Subtotal ({getCartCount()} {getCartCount() === 1 ? 'item' : 'items'})</span>
                  <span className="price-value">
                    <FaRupeeSign />
                    {getCartTotal().toLocaleString()}
                  </span>
                </div>

                {getDiscountAmount() > 0 && (
                  <div className="summary-line discount-line">
                    <span>
                      Discount
                      <span className="discount-badge">SAVINGS</span>
                    </span>
                    <span className="price-value discount-value">
                      -<FaRupeeSign />
                      {getDiscountAmount().toLocaleString()}
                    </span>
                  </div>
                )}
                
                <div className="summary-line">
                  <span>
                    Shipping
                    {getShippingCost() === 0 && (
                      <span className="free-shipping">
                        <FaShippingFast /> FREE
                      </span>
                    )}
                  </span>
                  <span className="price-value">
                    {getShippingCost() === 0 ? 'FREE' : `₹${getShippingCost().toLocaleString()}`}
                  </span>
                </div>
                
                <div className="summary-line">
                  <span>Tax (GST 18%)</span>
                  <span className="price-value">
                    <FaRupeeSign />
                    {getTaxAmount().toLocaleString()}
                  </span>
                </div>
                
                <div className="summary-divider"></div>
                
                <div className="summary-total">
                  <span>Total Amount</span>
                  <span className="total-value">
                    <FaRupeeSign />
                    {getFinalTotal().toLocaleString()}
                  </span>
                </div>

                {/* Savings Summary */}
                {getDiscountAmount() > 0 && (
                  <div className="total-savings">
                    <span>You Save: </span>
                    <span className="savings-amount">
                      <FaRupeeSign />
                      {getDiscountAmount().toLocaleString()}
                    </span>
                  </div>
                )}
              </div>

              {getCartTotal() < 2999 && (
                <div className="shipping-notice">
                  <FaShippingFast />
                  Add <FaRupeeSign />{(2999 - getCartTotal()).toLocaleString()} more for FREE shipping!
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ width: `${Math.min((getCartTotal() / 2999) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              )}

              <button 
                className={`checkout-btn ${isCheckingOut ? 'loading' : ''}`}
                onClick={handleCheckout}
                disabled={isCheckingOut}
              >
                {isCheckingOut ? (
                  <>
                    <div className="loading-spinner"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <FaLock />
                    Proceed to Checkout - <FaRupeeSign />{getFinalTotal().toLocaleString()}
                  </>
                )}
              </button>

              <div className="security-badges">
                <div className="security-item">
                  <FaLock />
                  <span>Secure Checkout</span>
                </div>
                <div className="security-item">
                  <FaShippingFast />
                  <span>Fast Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
