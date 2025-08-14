import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaPlay } from 'react-icons/fa'
import './Hero.css'

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const slides = [
    {
      id: 1,
      title: "Regal Indian Jewellery",
      subtitle: "Timeless Elegance",
      description: "Discover our exquisite collection of traditional and contemporary jewelry crafted with love and precision",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=800&fit=crop&crop=center",
      cta: "Explore Collection",
      link: "/products"
    },
    {
      id: 2,
      title: "Bridal Collection",
      subtitle: "Your Special Day",
      description: "Make your wedding day unforgettable with our stunning bridal jewelry collection",
      image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&h=800&fit=crop&crop=center",
      cta: "Shop Bridal",
      link: "/products/kundan-jewellery"
    },
    {
      id: 3,
      title: "Temple Jewellery",
      subtitle: "Sacred Traditions",
      description: "Connect with your heritage through our authentic temple jewelry designs",
      image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&h=800&fit=crop&crop=center",
      cta: "Discover Temple",
      link: "/products/temple-jewellery"
    }
  ]

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    
    return () => clearInterval(interval)
  }, [slides.length])

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="hero">
      <div className="hero-container">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
          >
            <div className="hero-background">
              <img src={slide.image} alt={slide.title} />
              <div className="hero-overlay"></div>
            </div>
            
            <div className="container">
              <div className="hero-content">
                <div className="hero-text">
                  <span className="hero-subtitle">{slide.subtitle}</span>
                  <h1 className="hero-title">{slide.title}</h1>
                  <p className="hero-description">{slide.description}</p>
                  
                  <div className="hero-stats">
                    <div className="stat-item">
                      <h3>10k+</h3>
                      <span>Happy Customers</span>
                    </div>
                    <div className="stat-item">
                      <h3>500+</h3>
                      <span>Unique Designs</span>
                    </div>
                    <div className="stat-item">
                      <h3>10+</h3>
                      <span>Years Experience</span>
                    </div>
                  </div>
                  
                  <div className="hero-buttons">
                    <Link to={slide.link} className="btn btn-primary hero-cta">
                      {slide.cta}
                      <FaArrowRight />
                    </Link>
                    <button className="btn btn-secondary play-btn">
                      <FaPlay />
                      Watch Story
                    </button>
                  </div>
                </div>
                
                <div className="hero-image">
                  <div className="image-container">
                    <img src={slide.image} alt={slide.title} />
                    <div className="floating-elements">
                      <div className="floating-item item-1">✨</div>
                      <div className="floating-item item-2">💎</div>
                      <div className="floating-item item-3">👑</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Navigation Dots */}
        <div className="hero-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
        
        {/* Navigation Arrows */}
        <button className="hero-arrow prev" onClick={prevSlide} aria-label="Previous slide">
          ‹
        </button>
        <button className="hero-arrow next" onClick={nextSlide} aria-label="Next slide">
          ›
        </button>
      </div>
    </section>
  )
}

export default Hero
