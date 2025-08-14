import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaHeart, FaUser } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import './Header.css';

const Header = () => {
  const { getCartItemsCount, getWishlistCount } = useCart();
  const { currentUser, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo on Left */}
          <div className="header-logo">
            <Link to="/" className="logo-link">
              <h1 className="logo-text">LumiBella</h1>
              <span className="logo-tagline">Fashion</span>
            </Link>
          </div>

          {/* Navigation Menu (Center) */}
          <nav className="desktop-navigation">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/products" className="nav-link">Products</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
          </nav>

          {/* Actions on Right */}
          <div className="header-actions">
            {/* Wishlist */}
            <Link to="/wishlist" className="action-btn" title="Wishlist">
              <FaHeart className="action-icon" />
              <span className="badge">{getWishlistCount()}</span>
            </Link>

            {/* Cart */}
            <Link to="/cart" className="action-btn" title="Shopping Cart">
              <FaShoppingCart className="action-icon" />
              <span className="badge">{getCartItemsCount()}</span>
            </Link>

            {/* User Account */}
            <div className="user-account">
              {currentUser ? (
                <div className="user-dropdown">
                  <button className="action-btn user-btn" title="Account">
                    <FaUser className="action-icon" />
                  </button>
                  <div className="dropdown-menu">
                    <div className="user-info">
                      <span>Welcome!</span>
                      <small>{currentUser.email}</small>
                    </div>
                    <Link to="/profile" className="dropdown-link">My Profile</Link>
                    <Link to="/orders" className="dropdown-link">My Orders</Link>
                    <button onClick={handleLogout} className="dropdown-link logout-btn">
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                <Link to="/login" className="action-btn" title="Login">
                  <FaUser className="action-icon" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
