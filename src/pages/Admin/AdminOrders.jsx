import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  FaShoppingCart, 
  FaEye, 
  FaEdit,
  FaCheck, 
  FaTimes, 
  FaClock,
  FaTruck,
  FaSearch,
  FaFilter,
  FaCalendarAlt,
  FaRupeeSign,
  FaUser,
  FaBox,
  FaExclamationTriangle,
  FaSpinner
} from 'react-icons/fa';
import './AdminOrders.css';

const AdminOrders = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(null);

  // Mock admin check
  const isAdmin = currentUser?.email === 'admin@lumibella.com' || currentUser?.role === 'admin';

  // Mock orders data
  const mockOrders = [
    {
      id: 'LB001245',
      customerName: 'Priya Sharma',
      customerEmail: 'priya.sharma@email.com',
      customerPhone: '+919876543210',
      status: 'processing',
      orderDate: '2024-01-25',
      total: 15750,
      paymentMethod: 'Card',
      paymentStatus: 'paid',
      items: [
        {
          id: 1,
          name: 'Diamond Solitaire Ring',
          image: '/api/placeholder/80/80',
          price: 12500,
          quantity: 1,
          size: '16'
        },
        {
          id: 2,
          name: 'Gold Chain Necklace',
          image: '/api/placeholder/80/80',
          price: 3250,
          quantity: 1,
          size: '18 inch'
        }
      ],
      shippingAddress: {
        street: '123 Main Street, Apartment 4B',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001'
      },
      trackingNumber: null
    },
    {
      id: 'LB001244',
      customerName: 'Rahul Patel',
      customerEmail: 'rahul.patel@email.com',
      customerPhone: '+919876543211',
      status: 'shipped',
      orderDate: '2024-01-24',
      total: 8900,
      paymentMethod: 'UPI',
      paymentStatus: 'paid',
      items: [
        {
          id: 3,
          name: 'Pearl Earrings',
          image: '/api/placeholder/80/80',
          price: 4450,
          quantity: 2,
          size: 'Medium'
        }
      ],
      shippingAddress: {
        street: '456 Park Avenue',
        city: 'Delhi',
        state: 'Delhi',
        pincode: '110001'
      },
      trackingNumber: 'TRK123456789',
      estimatedDelivery: '2024-01-28'
    },
    {
      id: 'LB001243',
      customerName: 'Anita Gupta',
      customerEmail: 'anita.gupta@email.com',
      customerPhone: '+919876543212',
      status: 'delivered',
      orderDate: '2024-01-20',
      total: 22100,
      paymentMethod: 'COD',
      paymentStatus: 'paid',
      items: [
        {
          id: 4,
          name: 'Emerald Pendant Set',
          image: '/api/placeholder/80/80',
          price: 18500,
          quantity: 1,
          size: 'One Size'
        },
        {
          id: 5,
          name: 'Silver Bracelet',
          image: '/api/placeholder/80/80',
          price: 3600,
          quantity: 1,
          size: '7 inch'
        }
      ],
      shippingAddress: {
        street: '789 Garden Road',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560001'
      },
      trackingNumber: 'TRK987654321',
      deliveredDate: '2024-01-23'
    },
    {
      id: 'LB001242',
      customerName: 'Vikram Singh',
      customerEmail: 'vikram.singh@email.com',
      customerPhone: '+919876543213',
      status: 'cancelled',
      orderDate: '2024-01-22',
      total: 12300,
      paymentMethod: 'Card',
      paymentStatus: 'refunded',
      items: [
        {
          id: 6,
          name: 'Gold Ring Set',
          image: '/api/placeholder/80/80',
          price: 12300,
          quantity: 1,
          size: '18'
        }
      ],
      shippingAddress: {
        street: '321 Mall Road',
        city: 'Chennai',
        state: 'Tamil Nadu',
        pincode: '600001'
      },
      cancelReason: 'Customer requested cancellation'
    }
  ];

  // Load orders
  useEffect(() => {
    const loadOrders = async () => {
      setLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        setOrders(mockOrders);
        setFilteredOrders(mockOrders);
      } catch (error) {
        console.error('Error loading orders:', error);
      }
      setLoading(false);
    };

    if (isAdmin) {
      loadOrders();
    }
  }, [isAdmin]);

  // Filter orders
  useEffect(() => {
    let filtered = orders;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(order =>
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter);
    }

    // Date filter
    if (dateFilter !== 'all') {
      const today = new Date();
      const filterDate = new Date();
      
      switch (dateFilter) {
        case 'today':
          filterDate.setHours(0, 0, 0, 0);
          filtered = filtered.filter(order => 
            new Date(order.orderDate) >= filterDate
          );
          break;
        case 'week':
          filterDate.setDate(today.getDate() - 7);
          filtered = filtered.filter(order => 
            new Date(order.orderDate) >= filterDate
          );
          break;
        case 'month':
          filterDate.setMonth(today.getMonth() - 1);
          filtered = filtered.filter(order => 
            new Date(order.orderDate) >= filterDate
          );
          break;
      }
    }

    setFilteredOrders(filtered);
  }, [orders, searchTerm, statusFilter, dateFilter]);

  // Get status info
  const getStatusInfo = (status) => {
    switch (status) {
      case 'processing':
        return { icon: FaClock, color: '#f39c12', text: 'Processing', bgColor: 'rgba(243, 156, 18, 0.1)' };
      case 'shipped':
        return { icon: FaTruck, color: '#3498db', text: 'Shipped', bgColor: 'rgba(52, 152, 219, 0.1)' };
      case 'delivered':
        return { icon: FaCheck, color: '#27ae60', text: 'Delivered', bgColor: 'rgba(39, 174, 96, 0.1)' };
      case 'cancelled':
        return { icon: FaTimes, color: '#e74c3c', text: 'Cancelled', bgColor: 'rgba(231, 76, 60, 0.1)' };
      default:
        return { icon: FaClock, color: '#95a5a6', text: 'Unknown', bgColor: 'rgba(149, 165, 166, 0.1)' };
    }
  };

  // Update order status
  const updateOrderStatus = async (orderId, newStatus) => {
    setUpdatingStatus(orderId);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const updatedOrders = orders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      );
      setOrders(updatedOrders);
      
      // Add tracking number for shipped orders
      if (newStatus === 'shipped') {
        const trackingNumber = 'TRK' + Date.now().toString().slice(-6);
        const ordersWithTracking = updatedOrders.map(order =>
          order.id === orderId ? { ...order, trackingNumber } : order
        );
        setOrders(ordersWithTracking);
      }
    } catch (error) {
      console.error('Error updating order status:', error);
    }
    setUpdatingStatus(null);
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // View order details
  const viewOrderDetails = (order) => {
    setSelectedOrder(order);
    setShowOrderDetails(true);
  };

  const closeOrderDetails = () => {
    setSelectedOrder(null);
    setShowOrderDetails(false);
  };

  if (!currentUser) {
    return (
      <div className="admin-orders">
        <div className="container">
          <div className="auth-required">
            <h2>Please Sign In</h2>
            <p>You need to be signed in to access the admin orders page.</p>
            <button onClick={() => navigate('/login')} className="btn-primary">
              Sign In
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="admin-orders">
        <div className="container">
          <div className="access-denied">
            <FaExclamationTriangle className="warning-icon" />
            <h2>Access Denied</h2>
            <p>You don't have permission to access the admin orders page.</p>
            <button onClick={() => navigate('/')} className="btn-primary">
              Go Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-orders">
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <div className="header-content">
            <h1>
              <FaShoppingCart />
              Order Management
            </h1>
            <p>Manage and track customer orders</p>
          </div>
          <div className="header-stats">
            <div className="stat-item">
              <span className="stat-number">{orders.length}</span>
              <span className="stat-label">Total Orders</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">
                {formatCurrency(orders.reduce((sum, order) => sum + order.total, 0))}
              </span>
              <span className="stat-label">Total Revenue</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="filters-section">
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search by order ID, customer name, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-controls">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>

            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">Last Week</option>
              <option value="month">Last Month</option>
            </select>
          </div>
        </div>

        {/* Orders Table */}
        <div className="orders-section">
          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Loading orders...</p>
            </div>
          ) : (
            <div className="orders-table-container">
              <table className="orders-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Payment</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="no-orders">
                        No orders found
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map(order => {
                      const statusInfo = getStatusInfo(order.status);
                      const StatusIcon = statusInfo.icon;

                      return (
                        <tr key={order.id}>
                          <td>
                            <span className="order-id">#{order.id}</span>
                          </td>
                          <td>
                            <div className="customer-info">
                              <span className="customer-name">{order.customerName}</span>
                              <span className="customer-email">{order.customerEmail}</span>
                            </div>
                          </td>
                          <td>
                            <span className="order-date">
                              <FaCalendarAlt />
                              {formatDate(order.orderDate)}
                            </span>
                          </td>
                          <td>
                            <span className="items-count">
                              <FaBox />
                              {order.items.length} item{order.items.length > 1 ? 's' : ''}
                            </span>
                          </td>
                          <td>
                            <span className="order-total">
                              {formatCurrency(order.total)}
                            </span>
                          </td>
                          <td>
                            <div className="payment-info">
                              <span className="payment-method">{order.paymentMethod}</span>
                              <span className={`payment-status ${order.paymentStatus}`}>
                                {order.paymentStatus}
                              </span>
                            </div>
                          </td>
                          <td>
                            <div className="status-cell">
                              <span 
                                className="status-badge"
                                style={{ 
                                  color: statusInfo.color,
                                  backgroundColor: statusInfo.bgColor
                                }}
                              >
                                <StatusIcon />
                                {statusInfo.text}
                              </span>
                              {order.status === 'processing' && (
                                <select
                                  className="status-select"
                                  onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                  disabled={updatingStatus === order.id}
                                >
                                  <option value="">Update Status</option>
                                  <option value="shipped">Mark as Shipped</option>
                                  <option value="cancelled">Cancel Order</option>
                                </select>
                              )}
                              {order.status === 'shipped' && (
                                <select
                                  className="status-select"
                                  onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                  disabled={updatingStatus === order.id}
                                >
                                  <option value="">Update Status</option>
                                  <option value="delivered">Mark as Delivered</option>
                                </select>
                              )}
                              {updatingStatus === order.id && (
                                <FaSpinner className="status-updating" />
                              )}
                            </div>
                          </td>
                          <td>
                            <div className="action-buttons">
                              <button
                                onClick={() => viewOrderDetails(order)}
                                className="action-btn view-btn"
                                title="View Details"
                              >
                                <FaEye />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Order Details Modal */}
        {showOrderDetails && selectedOrder && (
          <div className="modal-overlay" onClick={closeOrderDetails}>
            <div className="order-details-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Order Details - #{selectedOrder.id}</h2>
                <button onClick={closeOrderDetails} className="close-btn">
                  ×
                </button>
              </div>

              <div className="modal-content">
                <div className="order-summary-grid">
                  {/* Customer Information */}
                  <div className="summary-section">
                    <h3>
                      <FaUser />
                      Customer Information
                    </h3>
                    <div className="info-grid">
                      <div className="info-item">
                        <span className="info-label">Name:</span>
                        <span className="info-value">{selectedOrder.customerName}</span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">Email:</span>
                        <span className="info-value">{selectedOrder.customerEmail}</span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">Phone:</span>
                        <span className="info-value">{selectedOrder.customerPhone}</span>
                      </div>
                    </div>
                  </div>

                  {/* Order Information */}
                  <div className="summary-section">
                    <h3>
                      <FaShoppingCart />
                      Order Information
                    </h3>
                    <div className="info-grid">
                      <div className="info-item">
                        <span className="info-label">Order Date:</span>
                        <span className="info-value">{formatDate(selectedOrder.orderDate)}</span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">Status:</span>
                        <span className={`info-value status-${selectedOrder.status}`}>
                          {getStatusInfo(selectedOrder.status).text}
                        </span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">Payment Method:</span>
                        <span className="info-value">{selectedOrder.paymentMethod}</span>
                      </div>
                      <div className="info-item">
                        <span className="info-label">Payment Status:</span>
                        <span className={`info-value payment-${selectedOrder.paymentStatus}`}>
                          {selectedOrder.paymentStatus}
                        </span>
                      </div>
                      {selectedOrder.trackingNumber && (
                        <div className="info-item">
                          <span className="info-label">Tracking Number:</span>
                          <span className="info-value">{selectedOrder.trackingNumber}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Shipping Address */}
                  <div className="summary-section">
                    <h3>
                      <FaTruck />
                      Shipping Address
                    </h3>
                    <div className="shipping-address">
                      <p>{selectedOrder.shippingAddress.street}</p>
                      <p>
                        {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} - {selectedOrder.shippingAddress.pincode}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="items-section">
                  <h3>
                    <FaBox />
                    Order Items
                  </h3>
                  <div className="modal-items">
                    {selectedOrder.items.map((item, index) => (
                      <div key={index} className="modal-item">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="modal-item-image"
                          onError={(e) => {
                            e.target.src = '/api/placeholder/80/80';
                          }}
                        />
                        <div className="modal-item-details">
                          <h4>{item.name}</h4>
                          <p>Size: {item.size}</p>
                          <p>Quantity: {item.quantity}</p>
                          <span className="modal-item-price">
                            {formatCurrency(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="order-total-section">
                    <div className="total-row">
                      <span>Total Amount:</span>
                      <span className="total-amount">
                        {formatCurrency(selectedOrder.total)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
