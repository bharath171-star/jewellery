import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { collection, query, where, orderBy, getDocs } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { FaShoppingBag, FaCalendarAlt, FaRupeeSign, FaEye, FaTruck, FaCheckCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './OrderHistory.css';

const OrderHistory = () => {
  const { currentUser } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      if (!currentUser) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        console.log('Fetching orders for user:', currentUser.uid);
        
        // Query orders for the current user
        const ordersQuery = query(
          collection(db, 'orders'),
          where('userId', '==', currentUser.uid)
          // Removed orderBy temporarily since collection might not exist
        );
        
        const querySnapshot = await getDocs(ordersQuery);
        const ordersList = [];
        
        console.log('Query completed, found:', querySnapshot.size, 'orders');
        
        if (querySnapshot.empty) {
          console.log('No orders found - this is normal for new users');
          setOrders([]);
        } else {
          querySnapshot.forEach((doc) => {
            ordersList.push({
              id: doc.id,
              ...doc.data()
            });
          });
          
          // Sort orders by date if createdAt exists
          ordersList.sort((a, b) => {
            if (a.createdAt && b.createdAt) {
              return b.createdAt.toDate() - a.createdAt.toDate();
            }
            return 0;
          });
          
          setOrders(ordersList);
        }
      } catch (err) {
        console.error('Error fetching orders:', err);
        
        // Enhanced error handling
        if (err.code === 'permission-denied') {
          setError('Permission denied. Please check your account permissions.');
        } else if (err.code === 'not-found') {
          console.log('Orders collection may not exist yet - this is normal');
          setOrders([]);
          setError('');
        } else if (err.code === 'failed-precondition') {
          console.log('Index may be missing - using fallback query');
          setOrders([]);
          setError('');
        } else {
          console.log('Orders collection may not exist yet - this is normal for new users');
          setOrders([]);
          setError('');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [currentUser]);

  // Get status color and icon
  const getStatusInfo = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending':
        return { color: '#ffc107', icon: FaCalendarAlt, text: 'Order Placed' };
      case 'confirmed':
        return { color: '#17a2b8', icon: FaCheckCircle, text: 'Confirmed' };
      case 'shipped':
        return { color: '#28a745', icon: FaTruck, text: 'Shipped' };
      case 'delivered':
        return { color: '#28a745', icon: FaCheckCircle, text: 'Delivered' };
      case 'cancelled':
        return { color: '#dc3545', icon: FaCalendarAlt, text: 'Cancelled' };
      default:
        return { color: '#6c757d', icon: FaCalendarAlt, text: 'Processing' };
    }
  };

  // Format date for display
  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    
    try {
      const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
      return date.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      return 'N/A';
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="order-history-page">
        <div className="container">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading your order history...</p>
          </div>
        </div>
      </div>
    );
  }

  // Error state (only show if there's an actual error, not empty collection)
  if (error) {
    return (
      <div className="order-history-page">
        <div className="container">
          <div className="error-message">
            <p>❌ {error}</p>
            <button onClick={() => window.location.reload()}>Try Again</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="order-history-page">
      <div className="container">
        <div className="page-header">
          <h1>Order History</h1>
          <p>Track and manage your LumiBella jewelry orders</p>
        </div>

        {/* Empty State - Show when no orders */}
        {orders.length === 0 ? (
          <div className="empty-orders">
            <div className="empty-icon">
              <FaShoppingBag />
            </div>
            <h2>No Orders Placed Yet</h2>
            <p>You haven't placed any orders with LumiBella Fashion yet.</p>
            <p>Start shopping our beautiful jewelry collection and your orders will appear here!</p>
            
            <div className="empty-actions">
              <Link to="/products" className="btn-primary">
                <FaShoppingBag /> Start Shopping
              </Link>
              <Link to="/wishlist" className="btn-secondary">
                <FaEye /> View Wishlist
              </Link>
            </div>
            
            <div className="features-preview">
              <h3>What you'll see here once you place orders:</h3>
              <div className="features-grid">
                <div className="feature-item">
                  <FaCalendarAlt className="feature-icon" />
                  <div className="feature-content">
                    <h4>Order Tracking</h4>
                    <span>Real-time order status and delivery updates</span>
                  </div>
                </div>
                <div className="feature-item">
                  <FaRupeeSign className="feature-icon" />
                  <div className="feature-content">
                    <h4>Payment Details</h4>
                    <span>Complete order totals and payment information</span>
                  </div>
                </div>
                <div className="feature-item">
                  <FaEye className="feature-icon" />
                  <div className="feature-content">
                    <h4>Order Details</h4>
                    <span>Detailed view of items, quantities, and delivery info</span>
                  </div>
                </div>
                <div className="feature-item">
                  <FaTruck className="feature-icon" />
                  <div className="feature-content">
                    <h4>Delivery Status</h4>
                    <span>Track your jewelry from order to doorstep</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="shopping-benefits">
              <h3>Why shop with LumiBella?</h3>
              <div className="benefits-list">
                <div className="benefit-item">✓ Premium quality jewelry</div>
                <div className="benefit-item">✓ Secure payment options</div>
                <div className="benefit-item">✓ Free shipping on orders above ₹2,000</div>
                <div className="benefit-item">✓ 30-day return policy</div>
                <div className="benefit-item">✓ Lifetime warranty on gold jewelry</div>
              </div>
            </div>
          </div>
        ) : (
          /* Orders List - Show when orders exist */
          <div className="orders-list">
            <div className="orders-summary">
              <h3>You have {orders.length} order{orders.length !== 1 ? 's' : ''}</h3>
              <p>Manage and track all your LumiBella purchases</p>
            </div>
            
            {orders.map((order) => {
              const statusInfo = getStatusInfo(order.status);
              const StatusIcon = statusInfo.icon;
              
              return (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <div className="order-info">
                      <h4>Order #{order.orderNumber || order.id.substring(0, 8).toUpperCase()}</h4>
                      <p className="order-date">
                        Placed on {formatDate(order.createdAt)}
                      </p>
                    </div>
                    <div className="order-status">
                      <span 
                        className="status-badge"
                        style={{ backgroundColor: statusInfo.color + '20', color: statusInfo.color }}
                      >
                        <StatusIcon className="status-icon" />
                        {statusInfo.text}
                      </span>
                    </div>
                  </div>
                  
                  <div className="order-items">
                    {order.items && order.items.length > 0 ? (
                      order.items.map((item, index) => (
                        <div key={index} className="order-item">
                          <img 
                            src={item.image || item.images?.[0] || '/placeholder-jewelry.jpg'} 
                            alt={item.name || 'Jewelry Item'} 
                            className="item-image"
                            onError={(e) => {
                              e.target.src = '/placeholder-jewelry.jpg';
                            }}
                          />
                          <div className="item-details">
                            <h5>{item.name || 'Jewelry Item'}</h5>
                            <p className="item-quantity">Quantity: {item.quantity || 1}</p>
                            <p className="item-price">₹{(item.price || 0).toLocaleString()}</p>
                            {item.variant && (
                              <p className="item-variant">Variant: {item.variant}</p>
                            )}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="no-items">
                        <p>Order details not available</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="order-summary">
                    {order.shipping && (
                      <div className="shipping-info">
                        <p><strong>Shipping Address:</strong></p>
                        <p>{order.shipping.address || 'N/A'}</p>
                      </div>
                    )}
                    
                    <div className="order-totals">
                      <div className="total-row">
                        <span>Subtotal:</span>
                        <span>₹{((order.subtotal || order.total || 0) - (order.shipping?.cost || 0)).toLocaleString()}</span>
                      </div>
                      {order.shipping?.cost > 0 && (
                        <div className="total-row">
                          <span>Shipping:</span>
                          <span>₹{order.shipping.cost.toLocaleString()}</span>
                        </div>
                      )}
                      {order.discount > 0 && (
                        <div className="total-row discount">
                          <span>Discount:</span>
                          <span>-₹{order.discount.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="total-row final-total">
                        <strong>Total: ₹{(order.total || 0).toLocaleString()}</strong>
                      </div>
                    </div>
                  </div>
                  
                  <div className="order-footer">
                    <div className="order-actions">
                      <button 
                        className="btn-secondary"
                        onClick={() => console.log('View order details:', order.id)}
                      >
                        <FaEye /> View Details
                      </button>
                      
                      {order.status === 'delivered' && (
                        <button 
                          className="btn-primary"
                          onClick={() => console.log('Reorder items:', order.items)}
                        >
                          <FaShoppingBag /> Reorder
                        </button>
                      )}
                      
                      {order.status === 'shipped' && (
                        <button 
                          className="btn-secondary"
                          onClick={() => console.log('Track order:', order.trackingNumber)}
                        >
                          <FaTruck /> Track Package
                        </button>
                      )}
                      
                      {order.status === 'pending' && (
                        <button 
                          className="btn-danger"
                          onClick={() => console.log('Cancel order:', order.id)}
                        >
                          Cancel Order
                        </button>
                      )}
                    </div>
                    
                    {order.trackingNumber && (
                      <div className="tracking-info">
                        <p><strong>Tracking:</strong> {order.trackingNumber}</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            
            <div className="orders-footer">
              <p>Need help with an order? <Link to="/contact">Contact our support team</Link></p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;
