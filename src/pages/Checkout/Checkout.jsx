import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { 
  FaCreditCard, 
  FaTruck, 
  FaLock, 
  FaEdit,
  FaCheck,
  FaTimes,
  FaSpinner
} from 'react-icons/fa';
import './Checkout.css';

const Checkout = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { 
    cartItems, 
    getCartTotal, 
    getShippingCost, 
    getTaxAmount, 
    getFinalTotal,
    clearCart 
  } = useCart();

  // Form states
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India'
  });

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardInfo, setCardInfo] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState('');

  // Redirect if cart is empty
  useEffect(() => {
    if (cartItems.length === 0 && !orderComplete) {
      navigate('/cart');
    }
  }, [cartItems, navigate, orderComplete]);

  // Load user info if available
  useEffect(() => {
    if (currentUser) {
      setShippingInfo(prev => ({
        ...prev,
        email: currentUser.email || ''
      }));
    }
  }, [currentUser]);

  // Handle input changes
  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    // Format card number
    if (name === 'cardNumber') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ').slice(0, 19);
    }
    
    // Format expiry date
    if (name === 'expiryDate') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{2})(?=\d)/, '$1/').slice(0, 5);
    }
    
    // Format CVV
    if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 3);
    }

    setCardInfo(prev => ({
      ...prev,
      [name]: formattedValue
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validation
  const validateForm = () => {
    const newErrors = {};

    // Shipping validation
    if (!shippingInfo.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!shippingInfo.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!shippingInfo.email.trim()) newErrors.email = 'Email is required';
    if (!shippingInfo.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!shippingInfo.address.trim()) newErrors.address = 'Address is required';
    if (!shippingInfo.city.trim()) newErrors.city = 'City is required';
    if (!shippingInfo.state.trim()) newErrors.state = 'State is required';
    if (!shippingInfo.pincode.trim()) newErrors.pincode = 'Pincode is required';

    // Phone validation
    if (shippingInfo.phone && !/^[6-9]\d{9}$/.test(shippingInfo.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    // Email validation
    if (shippingInfo.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shippingInfo.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Pincode validation
    if (shippingInfo.pincode && !/^\d{6}$/.test(shippingInfo.pincode)) {
      newErrors.pincode = 'Please enter a valid 6-digit pincode';
    }

    // Payment validation
    if (paymentMethod === 'card') {
      if (!cardInfo.cardNumber.trim()) newErrors.cardNumber = 'Card number is required';
      if (!cardInfo.expiryDate.trim()) newErrors.expiryDate = 'Expiry date is required';
      if (!cardInfo.cvv.trim()) newErrors.cvv = 'CVV is required';
      if (!cardInfo.cardName.trim()) newErrors.cardName = 'Cardholder name is required';

      // Card number validation (basic)
      if (cardInfo.cardNumber && cardInfo.cardNumber.replace(/\s/g, '').length < 16) {
        newErrors.cardNumber = 'Please enter a valid card number';
      }

      // CVV validation
      if (cardInfo.cvv && cardInfo.cvv.length < 3) {
        newErrors.cvv = 'Please enter a valid CVV';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle order submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Simulate order processing
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Generate order ID
      const newOrderId = 'LB' + Date.now().toString().slice(-6);
      setOrderId(newOrderId);

      // Clear cart and show success
      clearCart();
      setOrderComplete(true);

      // In a real app, you would:
      // 1. Process payment
      // 2. Save order to database
      // 3. Send confirmation email
      // 4. Update inventory

    } catch (error) {
      console.error('Order processing error:', error);
      setErrors({ general: 'Failed to process order. Please try again.' });
    }

    setLoading(false);
  };

  // Order success screen
  if (orderComplete) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="order-success">
            <div className="success-icon">
              <FaCheck />
            </div>
            <h1>Order Confirmed!</h1>
            <p>Thank you for your purchase from LumiBella</p>
            <div className="order-details">
              <h3>Order #{orderId}</h3>
              <p>A confirmation email has been sent to {shippingInfo.email}</p>
              <p>Your jewelry will be delivered to:</p>
              <div className="delivery-address">
                <p>{shippingInfo.firstName} {shippingInfo.lastName}</p>
                <p>{shippingInfo.address}</p>
                <p>{shippingInfo.city}, {shippingInfo.state} - {shippingInfo.pincode}</p>
              </div>
            </div>
            <div className="success-actions">
              <button 
                onClick={() => navigate('/order-history')} 
                className="btn-primary"
              >
                View Orders
              </button>
              <button 
                onClick={() => navigate('/products')} 
                className="btn-secondary"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <div className="checkout-header">
          <h1>Checkout</h1>
          <div className="checkout-steps">
            <div className="step active">
              <span>1</span>
              <p>Shipping</p>
            </div>
            <div className="step active">
              <span>2</span>
              <p>Payment</p>
            </div>
            <div className="step">
              <span>3</span>
              <p>Confirmation</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="checkout-form">
          <div className="checkout-content">
            {/* Left Column - Forms */}
            <div className="checkout-forms">
              {/* Shipping Information */}
              <div className="form-section">
                <div className="section-header">
                  <h2>
                    <FaTruck />
                    Shipping Information
                  </h2>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={shippingInfo.firstName}
                      onChange={handleShippingChange}
                      className={`form-control ${errors.firstName ? 'error' : ''}`}
                      disabled={loading}
                    />
                    {errors.firstName && <span className="error-text">{errors.firstName}</span>}
                  </div>
                  <div className="form-group">
                    <label>Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={shippingInfo.lastName}
                      onChange={handleShippingChange}
                      className={`form-control ${errors.lastName ? 'error' : ''}`}
                      disabled={loading}
                    />
                    {errors.lastName && <span className="error-text">{errors.lastName}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={shippingInfo.email}
                      onChange={handleShippingChange}
                      className={`form-control ${errors.email ? 'error' : ''}`}
                      disabled={loading}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={shippingInfo.phone}
                      onChange={handleShippingChange}
                      className={`form-control ${errors.phone ? 'error' : ''}`}
                      placeholder="9876543210"
                      maxLength="10"
                      disabled={loading}
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label>Address *</label>
                  <textarea
                    name="address"
                    value={shippingInfo.address}
                    onChange={handleShippingChange}
                    className={`form-control ${errors.address ? 'error' : ''}`}
                    rows="3"
                    disabled={loading}
                  />
                  {errors.address && <span className="error-text">{errors.address}</span>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>City *</label>
                    <input
                      type="text"
                      name="city"
                      value={shippingInfo.city}
                      onChange={handleShippingChange}
                      className={`form-control ${errors.city ? 'error' : ''}`}
                      disabled={loading}
                    />
                    {errors.city && <span className="error-text">{errors.city}</span>}
                  </div>
                  <div className="form-group">
                    <label>State *</label>
                    <input
                      type="text"
                      name="state"
                      value={shippingInfo.state}
                      onChange={handleShippingChange}
                      className={`form-control ${errors.state ? 'error' : ''}`}
                      disabled={loading}
                    />
                    {errors.state && <span className="error-text">{errors.state}</span>}
                  </div>
                  <div className="form-group">
                    <label>Pincode *</label>
                    <input
                      type="text"
                      name="pincode"
                      value={shippingInfo.pincode}
                      onChange={handleShippingChange}
                      className={`form-control ${errors.pincode ? 'error' : ''}`}
                      maxLength="6"
                      disabled={loading}
                    />
                    {errors.pincode && <span className="error-text">{errors.pincode}</span>}
                  </div>
                </div>
              </div>

              {/* Payment Information */}
              <div className="form-section">
                <div className="section-header">
                  <h2>
                    <FaCreditCard />
                    Payment Information
                  </h2>
                  <FaLock className="secure-icon" />
                </div>

                <div className="payment-methods">
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      disabled={loading}
                    />
                    <span>Credit/Debit Card</span>
                  </label>
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={paymentMethod === 'upi'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      disabled={loading}
                    />
                    <span>UPI</span>
                  </label>
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      disabled={loading}
                    />
                    <span>Cash on Delivery</span>
                  </label>
                </div>

                {paymentMethod === 'card' && (
                  <div className="card-details">
                    <div className="form-group">
                      <label>Card Number *</label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={cardInfo.cardNumber}
                        onChange={handleCardChange}
                        className={`form-control ${errors.cardNumber ? 'error' : ''}`}
                        placeholder="1234 5678 9012 3456"
                        disabled={loading}
                      />
                      {errors.cardNumber && <span className="error-text">{errors.cardNumber}</span>}
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Expiry Date *</label>
                        <input
                          type="text"
                          name="expiryDate"
                          value={cardInfo.expiryDate}
                          onChange={handleCardChange}
                          className={`form-control ${errors.expiryDate ? 'error' : ''}`}
                          placeholder="MM/YY"
                          disabled={loading}
                        />
                        {errors.expiryDate && <span className="error-text">{errors.expiryDate}</span>}
                      </div>
                      <div className="form-group">
                        <label>CVV *</label>
                        <input
                          type="text"
                          name="cvv"
                          value={cardInfo.cvv}
                          onChange={handleCardChange}
                          className={`form-control ${errors.cvv ? 'error' : ''}`}
                          placeholder="123"
                          disabled={loading}
                        />
                        {errors.cvv && <span className="error-text">{errors.cvv}</span>}
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Cardholder Name *</label>
                      <input
                        type="text"
                        name="cardName"
                        value={cardInfo.cardName}
                        onChange={handleCardChange}
                        className={`form-control ${errors.cardName ? 'error' : ''}`}
                        placeholder="John Doe"
                        disabled={loading}
                      />
                      {errors.cardName && <span className="error-text">{errors.cardName}</span>}
                    </div>
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <div className="upi-details">
                    <p>You will be redirected to your UPI app to complete the payment.</p>
                  </div>
                )}

                {paymentMethod === 'cod' && (
                  <div className="cod-details">
                    <p>Pay cash when your order is delivered to your doorstep.</p>
                    <p><strong>Note:</strong> COD charges may apply for orders below ₹2000.</p>
                  </div>
                )}
              </div>

              {errors.general && (
                <div className="error-message">
                  <FaTimes />
                  {errors.general}
                </div>
              )}
            </div>

            {/* Right Column - Order Summary */}
            <div className="order-summary">
              <h3>Order Summary</h3>
              
              <div className="order-items">
                {cartItems.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}`} className="order-item">
                    <img src={item.image} alt={item.name} className="item-image" />
                    <div className="item-details">
                      <h4>{item.name}</h4>
                      {item.selectedSize && <p>Size: {item.selectedSize}</p>}
                      <p>Qty: {item.quantity}</p>
                    </div>
                    <div className="item-price">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-totals">
                <div className="total-row">
                  <span>Subtotal:</span>
                  <span>₹{getCartTotal().toLocaleString()}</span>
                </div>
                <div className="total-row">
                  <span>Shipping:</span>
                  <span>{getShippingCost() === 0 ? 'Free' : `₹${getShippingCost()}`}</span>
                </div>
                <div className="total-row">
                  <span>Tax (GST):</span>
                  <span>₹{getTaxAmount().toLocaleString()}</span>
                </div>
                <div className="total-row final-total">
                  <span>Total:</span>
                  <span>₹{getFinalTotal().toLocaleString()}</span>
                </div>
              </div>

              <button 
                type="submit" 
                className="place-order-btn"
                disabled={loading || cartItems.length === 0}
              >
                {loading ? (
                  <>
                    <FaSpinner className="spinner" />
                    Processing...
                  </>
                ) : (
                  <>
                    <FaLock />
                    Place Order
                  </>
                )}
              </button>

              <div className="security-note">
                <FaLock />
                <p>Your payment information is secure and encrypted</p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
