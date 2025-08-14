import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaStar } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  // Updated trending jewelry data with 6 items
  const trendingJewelry = [
    {
      id: 1,
      name: "Diamond Solitaire Ring",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop",
      price: "₹85,000",
      originalPrice: "₹95,000",
      rating: 4.8,
      isNew: true
    },
    {
      id: 2,
      name: "Pearl Drop Earrings", 
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop",
      price: "₹12,000",
      originalPrice: "₹15,000",
      rating: 4.6,
      isNew: false
    },
    {
      id: 3,
      name: "Gold Chain Necklace",
      image: "https://images.unsplash.com/photo-1588444650700-6c3cbded4f86?w=400&h=400&fit=crop",
      price: "₹45,000",
      rating: 4.7,
      isNew: true
    },
    {
      id: 4,
      name: "Silver Bangles Set",
      image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400&h=400&fit=crop",
      price: "₹8,500",
      originalPrice: "₹10,000",
      rating: 4.4,
      isNew: false
    },
    {
      id: 5,
      name: "Diamond Stud Earrings",
      image: "https://images.unsplash.com/photo-1544376664-80b17f09d399?w=400&h=400&fit=crop",
      price: "₹35,000",
      originalPrice: "₹40,000",
      rating: 4.9,
      isNew: true
    },
    {
      id: 6,
      name: "Rose Gold Pendant",
      image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=400&h=400&fit=crop",
      price: "₹18,000",
      originalPrice: "₹22,000",
      rating: 4.5,
      isNew: true
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Discover Exquisite Jewelry</h1>
          <p>Handcrafted pieces that celebrate your unique style</p>
          <Link to="/products" className="cta-button">
            Explore Collection <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* Trending Jewelry Section with 6 Items */}
      <section className="trending-section">
        <div className="container">
          <div className="section-header">
            <h2>Trending Jewelry</h2>
            <p>Discover our most popular pieces</p>
          </div>
          
          <div className="jewelry-grid">
            {trendingJewelry.map((item) => (
              <div key={item.id} className="jewelry-card">
                {/* Clickable Image that navigates to products page */}
                <Link to="/products" className="card-image-link">
                  <div className="image-container">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      onError={(e) => {
                        e.target.src = "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop";
                      }}
                    />
                    {item.isNew && <span className="new-badge">New</span>}
                    <div className="image-overlay">
                      <span className="view-details">View Details</span>
                    </div>
                  </div>
                </Link>
                
                <div className="card-content">
                  <Link to="/products" className="card-title-link">
                    <h3 className="jewelry-name">{item.name}</h3>
                  </Link>
                  
                  <div className="rating">
                    <div className="stars">
                      {[...Array(5)].map((_, i) => (
                        <FaStar 
                          key={i} 
                          className={i < Math.floor(item.rating) ? 'star filled' : 'star'} 
                        />
                      ))}
                    </div>
                    <span className="rating-text">({item.rating})</span>
                  </div>
                  
                  <div className="price-section">
                    <span className="current-price">{item.price}</span>
                    {item.originalPrice && (
                      <span className="original-price">{item.originalPrice}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="view-all-container">
            <Link to="/products" className="view-all-button">
              View All Products <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <h3>Premium Quality</h3>
              <p>Crafted with finest materials and attention to detail</p>
            </div>
            <div className="feature-card">
              <h3>Free Shipping</h3>
              <p>Complimentary shipping on all orders above ₹25,000</p>
            </div>
            <div className="feature-card">
              <h3>Lifetime Warranty</h3>
              <p>Quality guarantee and lifetime maintenance service</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
