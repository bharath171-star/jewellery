import React from 'react'
import { FaGem, FaHeart, FaShippingFast, FaUsers } from 'react-icons/fa'
import './About.css'

const About = () => {
  return (
    <div className="about-page">
      <div className="container">
        {/* Hero Section */}
        <section className="about-hero">
          <div className="hero-content">
            <h1>About LumiBella Fashion</h1>
            <p className="hero-subtitle">
              Crafting timeless jewelry pieces that celebrate the beauty of Indian tradition
              while embracing contemporary elegance.
            </p>
          </div>
          <div className="hero-image">
            <img 
              src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=400&fit=crop&crop=center" 
              alt="About LumiBella"
            />
          </div>
        </section>

        {/* Our Story */}
        <section className="our-story">
          <h2>Our Story</h2>
          <div className="story-content">
            <p>
              Founded with a passion for preserving the rich heritage of Indian jewelry craftsmanship,
              LumiBella Fashion has been creating exquisite pieces that tell stories of tradition,
              culture, and timeless beauty.
            </p>
            <p>
              Our journey began with a simple belief: every woman deserves to feel beautiful and
              confident in jewelry that reflects her unique style and celebrates her heritage.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="our-values">
          <h2>Why Choose LumiBella</h2>
          <div className="values-grid">
            <div className="value-card">
              <FaGem className="value-icon" />
              <h3>Premium Quality</h3>
              <p>We use only the finest materials and traditional craftsmanship techniques.</p>
            </div>
            <div className="value-card">
              <FaHeart className="value-icon" />
              <h3>Handcrafted with Love</h3>
              <p>Each piece is carefully handcrafted by skilled artisans with attention to detail.</p>
            </div>
            <div className="value-card">
              <FaShippingFast className="value-icon" />
              <h3>Fast & Secure Delivery</h3>
              <p>Safe and quick delivery to your doorstep with proper packaging.</p>
            </div>
            <div className="value-card">
              <FaUsers className="value-icon" />
              <h3>Customer First</h3>
              <p>Your satisfaction is our priority with excellent customer support.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default About
