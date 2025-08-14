import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { 
  FaUser, 
  FaShoppingCart, 
  FaHeart, 
  FaBars, 
  FaTimes, 
  FaSearch,
  FaSignOutAlt,
  FaCog
} from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const { getCartItemsCount, wishlistItems } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus when location changes
  useEffect(() => {
    setIsMenuOpen(false);
    setIsUserMenuOpen(false);
  }, [location]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsUserMenuOpen(false);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
    setIsMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-text">LumiBella</span>
          <span className="logo-tagline">Jewelry</span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="navbar-menu">
          <Link 
            to="/" 
            className={`navbar-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Home
          </Link>
          <Link 
            to="/products" 
            className={`navbar-link ${location.pathname.includes('/products') ? 'active' : ''}`}
          >
            Products
          </Link>
          <Link 
            to="/about" 
            className={`navbar-link ${location.pathname === '/about' ? 'active' : ''}`}
          >
            About
          </Link>
          <Link 
            to="/contact" 
            className={`navbar-link ${location.pathname === '/contact' ? 'active' : ''}`}
          >
            Contact
          </Link>
        </div>

        {/* Search Bar */}
        <form className="navbar-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search jewelry..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">
            <FaSearch />
          </button>
        </form>

        {/* Right Section - Cart, Wishlist, User */}
        <div className="navbar-actions">
          {/* Wishlist */}
          <Link to="/wishlist" className="action-btn wishlist-btn">
            <FaHeart />
            {wishlistItems?.length > 0 && (
              <span className="badge">{wishlistItems.length}</span>
            )}
          </Link>

          {/* Cart */}
          <Link to="/cart" className="action-btn cart-btn">
            <FaShoppingCart />
            {getCartItemsCount() > 0 && (
              <span className="badge">{getCartItemsCount()}</span>
            )}
          </Link>

          {/* User Menu */}
          {currentUser ? (
            <div className="user-menu">
              <button 
                className="action-btn user-btn"
                onClick={toggleUserMenu}
              >
                <FaUser />
              </button>
              
              {isUserMenuOpen && (
                <div className="user-dropdown">
                  <div className="user-info">
                    <span className="user-name">
                      {currentUser.displayName || currentUser.email}
                    </span>
                  </div>
                  <Link to="/profile" className="dropdown-link">
                    <FaUser />
                    Profile
                  </Link>
                  <Link to="/order-history" className="dropdown-link">
                    <FaShoppingCart />
                    Orders
                  </Link>
                  <Link to="/account-settings" className="dropdown-link">
                    <FaCog />
                    Settings
                  </Link>
                  <button onClick={handleLogout} className="dropdown-link logout-btn">
                    <FaSignOutAlt />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="auth-btn login-btn">
                Login
              </Link>
              <Link to="/register" className="auth-btn register-btn">
                Register
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-menu-btn"
            onClick={toggleMenu}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <div className="mobile-menu-content">
            {/* Mobile Search */}
            <form className="mobile-search" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search jewelry..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="mobile-search-input"
              />
              <button type="submit" className="mobile-search-btn">
                <FaSearch />
              </button>
            </form>

            {/* Mobile Navigation Links */}
            <div className="mobile-nav-links">
              <Link to="/" className="mobile-nav-link">
                Home
              </Link>
              <Link to="/products" className="mobile-nav-link">
                Products
              </Link>
              <Link to="/about" className="mobile-nav-link">
                About
              </Link>
              <Link to="/contact" className="mobile-nav-link">
                Contact
              </Link>
            </div>

            {/* Mobile User Section */}
            {currentUser ? (
              <div className="mobile-user-section">
                <div className="mobile-user-info">
                  <span className="mobile-user-name">
                    {currentUser.displayName || currentUser.email}
                  </span>
                </div>
                <div className="mobile-user-links">
                  <Link to="/profile" className="mobile-user-link">
                    <FaUser />
                    Profile
                  </Link>
                  <Link to="/wishlist" className="mobile-user-link">
                    <FaHeart />
                    Wishlist ({wishlistItems?.length || 0})
                  </Link>
                  <Link to="/cart" className="mobile-user-link">
                    <FaShoppingCart />
                    Cart ({getCartItemsCount()})
                  </Link>
                  <Link to="/order-history" className="mobile-user-link">
                    <FaShoppingCart />
                    Orders
                  </Link>
                  <button onClick={handleLogout} className="mobile-user-link logout-btn">
                    <FaSignOutAlt />
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="mobile-auth-section">
                <Link to="/login" className="mobile-auth-btn login-btn">
                  Login
                </Link>
                <Link to="/register" className="mobile-auth-btn register-btn">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
