import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  FaUsers, 
  FaBox, 
  FaShoppingCart, 
  FaRupeeSign,
  FaChartLine,
  FaEye,
  FaCog,
  FaCalendarAlt,
  FaExclamationTriangle
} from 'react-icons/fa';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  
  const [dashboardData, setDashboardData] = useState({
    stats: {
      totalUsers: 0,
      totalProducts: 0,
      totalOrders: 0,
      totalRevenue: 0
    },
    recentOrders: [],
    lowStockProducts: [],
    salesChart: [],
    loading: true
  });

  // Mock admin check (replace with real admin validation)
  const isAdmin = currentUser?.email === 'admin@lumibella.com' || currentUser?.role === 'admin';

  // Mock dashboard data (replace with real API calls)
  const mockDashboardData = {
    stats: {
      totalUsers: 1247,
      totalProducts: 156,
      totalOrders: 89,
      totalRevenue: 345670
    },
    recentOrders: [
      {
        id: 'LB001240',
        customer: 'Priya Sharma',
        amount: 15750,
        status: 'processing',
        date: '2024-01-25'
      },
      {
        id: 'LB001239',
        customer: 'Rahul Patel',
        amount: 8900,
        status: 'shipped',
        date: '2024-01-25'
      },
      {
        id: 'LB001238',
        customer: 'Anita Gupta',
        amount: 22100,
        status: 'delivered',
        date: '2024-01-24'
      },
      {
        id: 'LB001237',
        customer: 'Vikram Singh',
        amount: 12300,
        status: 'processing',
        date: '2024-01-24'
      }
    ],
    lowStockProducts: [
      {
        id: 1,
        name: 'Diamond Solitaire Ring',
        stock: 2,
        image: '/api/placeholder/60/60'
      },
      {
        id: 2,
        name: 'Gold Chain Necklace',
        stock: 1,
        image: '/api/placeholder/60/60'
      },
      {
        id: 3,
        name: 'Emerald Pendant Set',
        stock: 3,
        image: '/api/placeholder/60/60'
      }
    ],
    salesChart: [
      { month: 'Jan', sales: 45000 },
      { month: 'Feb', sales: 52000 },
      { month: 'Mar', sales: 48000 },
      { month: 'Apr', sales: 61000 },
      { month: 'May', sales: 55000 },
      { month: 'Jun', sales: 67000 }
    ]
  };

  // Load dashboard data
  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // In production, replace with actual API calls:
        // const response = await fetch('/api/admin/dashboard');
        // const data = await response.json();
        
        setDashboardData({
          ...mockDashboardData,
          loading: false
        });
      } catch (error) {
        console.error('Error loading dashboard data:', error);
        setDashboardData(prev => ({ ...prev, loading: false }));
      }
    };

    if (isAdmin) {
      loadDashboardData();
    }
  }, [isAdmin]);

  // Redirect if not admin
  if (!currentUser) {
    return (
      <div className="admin-dashboard">
        <div className="container">
          <div className="auth-required">
            <h2>Please Sign In</h2>
            <p>You need to be signed in to access the admin dashboard.</p>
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
      <div className="admin-dashboard">
        <div className="container">
          <div className="access-denied">
            <FaExclamationTriangle className="warning-icon" />
            <h2>Access Denied</h2>
            <p>You don't have permission to access the admin dashboard.</p>
            <button onClick={() => navigate('/')} className="btn-primary">
              Go Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const { stats, recentOrders, lowStockProducts, salesChart, loading } = dashboardData;

  // Get status info for orders
  const getStatusInfo = (status) => {
    switch (status) {
      case 'processing':
        return { color: '#f39c12', text: 'Processing' };
      case 'shipped':
        return { color: '#3498db', text: 'Shipped' };
      case 'delivered':
        return { color: '#27ae60', text: 'Delivered' };
      case 'cancelled':
        return { color: '#e74c3c', text: 'Cancelled' };
      default:
        return { color: '#95a5a6', text: 'Unknown' };
    }
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="admin-dashboard">
        <div className="container">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="container">
        {/* Dashboard Header */}
        <div className="dashboard-header">
          <div className="header-content">
            <h1>Admin Dashboard</h1>
            <p>Welcome back, {currentUser.displayName || currentUser.email}</p>
          </div>
          <div className="header-actions">
            <button 
              onClick={() => navigate('/admin/products')}
              className="btn-secondary"
            >
              <FaBox />
              Manage Products
            </button>
            <button 
              onClick={() => navigate('/admin/orders')}
              className="btn-primary"
            >
              <FaShoppingCart />
              View Orders
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card users">
            <div className="stat-icon">
              <FaUsers />
            </div>
            <div className="stat-content">
              <h3>{stats.totalUsers.toLocaleString()}</h3>
              <p>Total Users</p>
              <div className="stat-trend positive">
                <FaTrendingUp />
                <span>+12% this month</span>
              </div>
            </div>
          </div>

          <div className="stat-card products">
            <div className="stat-icon">
              <FaBox />
            </div>
            <div className="stat-content">
              <h3>{stats.totalProducts}</h3>
              <p>Total Products</p>
              <div className="stat-trend positive">
                <FaTrendingUp />
                <span>+5 new items</span>
              </div>
            </div>
          </div>

          <div className="stat-card orders">
            <div className="stat-icon">
              <FaShoppingCart />
            </div>
            <div className="stat-content">
              <h3>{stats.totalOrders}</h3>
              <p>Total Orders</p>
              <div className="stat-trend negative">
                <FaTrendingDown />
                <span>-3% this week</span>
              </div>
            </div>
          </div>

          <div className="stat-card revenue">
            <div className="stat-icon">
              <FaRupeeSign />
            </div>
            <div className="stat-content">
              <h3>{formatCurrency(stats.totalRevenue)}</h3>
              <p>Total Revenue</p>
              <div className="stat-trend positive">
                <FaTrendingUp />
                <span>+18% this month</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="dashboard-grid">
          {/* Recent Orders */}
          <div className="dashboard-card recent-orders">
            <div className="card-header">
              <h2>
                <FaShoppingCart />
                Recent Orders
              </h2>
              <button 
                onClick={() => navigate('/admin/orders')}
                className="view-all-btn"
              >
                <FaEye />
                View All
              </button>
            </div>
            <div className="card-content">
              {recentOrders.length === 0 ? (
                <div className="empty-state">
                  <p>No recent orders</p>
                </div>
              ) : (
                <div className="orders-list">
                  {recentOrders.map(order => {
                    const statusInfo = getStatusInfo(order.status);
                    return (
                      <div key={order.id} className="order-item">
                        <div className="order-info">
                          <h4>#{order.id}</h4>
                          <p>{order.customer}</p>
                          <span className="order-date">
                            <FaCalendarAlt />
                            {new Date(order.date).toLocaleDateString('en-IN')}
                          </span>
                        </div>
                        <div className="order-details">
                          <span className="order-amount">
                            {formatCurrency(order.amount)}
                          </span>
                          <span 
                            className={`order-status ${order.status}`}
                            style={{ color: statusInfo.color }}
                          >
                            {statusInfo.text}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Sales Chart */}
          <div className="dashboard-card sales-chart">
            <div className="card-header">
              <h2>
                <FaChartLine />
                Sales Overview
              </h2>
              <div className="chart-period">
                <span>Last 6 Months</span>
              </div>
            </div>
            <div className="card-content">
              <div className="chart-container">
                <div className="chart-bars">
                  {salesChart.map((data, index) => {
                    const maxSales = Math.max(...salesChart.map(item => item.sales));
                    const height = (data.sales / maxSales) * 100;
                    return (
                      <div key={index} className="chart-bar-container">
                        <div 
                          className="chart-bar"
                          style={{ height: `${height}%` }}
                          title={`${data.month}: ${formatCurrency(data.sales)}`}
                        ></div>
                        <span className="chart-label">{data.month}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="chart-summary">
                <div className="summary-item">
                  <span>Average Monthly Sales</span>
                  <strong>{formatCurrency(salesChart.reduce((sum, item) => sum + item.sales, 0) / salesChart.length)}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Low Stock Products */}
          <div className="dashboard-card low-stock">
            <div className="card-header">
              <h2>
                <FaExclamationTriangle />
                Low Stock Alert
              </h2>
              <button 
                onClick={() => navigate('/admin/products')}
                className="view-all-btn"
              >
                <FaCog />
                Manage
              </button>
            </div>
            <div className="card-content">
              {lowStockProducts.length === 0 ? (
                <div className="empty-state">
                  <p>All products are well stocked</p>
                </div>
              ) : (
                <div className="stock-list">
                  {lowStockProducts.map(product => (
                    <div key={product.id} className="stock-item">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="stock-image"
                        onError={(e) => {
                          e.target.src = '/api/placeholder/60/60';
                        }}
                      />
                      <div className="stock-info">
                        <h4>{product.name}</h4>
                        <span className={`stock-count ${product.stock <= 2 ? 'critical' : 'low'}`}>
                          {product.stock} in stock
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="dashboard-card quick-actions">
            <div className="card-header">
              <h2>
                <FaCog />
                Quick Actions
              </h2>
            </div>
            <div className="card-content">
              <div className="actions-grid">
                <button 
                  onClick={() => navigate('/admin/products')}
                  className="action-btn"
                >
                  <FaBox />
                  <span>Add Product</span>
                </button>
                <button 
                  onClick={() => navigate('/admin/orders')}
                  className="action-btn"
                >
                  <FaShoppingCart />
                  <span>Process Orders</span>
                </button>
                <button 
                  onClick={() => navigate('/admin/users')}
                  className="action-btn"
                >
                  <FaUsers />
                  <span>Manage Users</span>
                </button>
                <button 
                  onClick={() => navigate('/admin/settings')}
                  className="action-btn"
                >
                  <FaCog />
                  <span>Settings</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
