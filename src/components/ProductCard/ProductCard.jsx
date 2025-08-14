import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaHeart, FaShoppingCart, FaStar, FaEye } from 'react-icons/fa'
import { useCart } from '../../contexts/CartContext'
import ProductZoomViewer from '../ProductZoomViewer/ProductZoomViewer'
import './ProductCard.css'

const ProductCard = ({ product, viewMode = 'grid', index }) => {
  const { addToCart, addToWishlist, isInCart, isInWishlist } = useCart()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [imageError, setImageError] = useState(false)
  const [isZoomViewerOpen, setIsZoomViewerOpen] = useState(false)

  // Auto-rotate images when hovered
  useEffect(() => {
    let interval
    if (isHovered && product.images && product.images.length > 1) {
      interval = setInterval(() => {
        setCurrentImageIndex((prev) => 
          (prev + 1) % product.images.length
        )
      }, 1500)
    } else {
      setCurrentImageIndex(0)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isHovered, product.images])

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product)
    
    const button = e.target.closest('.cart-btn')
    if (button) {
      const originalText = button.textContent
      button.textContent = 'Added!'
      button.style.background = '#27ae60'
      setTimeout(() => {
        button.textContent = originalText
        button.style.background = ''
      }, 1500)
    }
  }

  const handleAddToWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToWishlist(product)
  }

  // Handle image click to open zoom viewer
  const handleImageClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsZoomViewerOpen(true)
  }

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <FaStar 
        key={i} 
        className={i < Math.floor(rating) ? 'star filled' : 'star'} 
      />
    ))
  }

  const getCurrentImage = () => {
    if (product.images && product.images.length > 0) {
      return product.images[currentImageIndex]
    }
    return product.image || 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop'
  }

  const handleImageError = () => {
    setImageError(true)
  }

  const getFallbackImage = () => {
    return 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop'
  }

  return (
    <>
      <div className={`product-card grid-view ${index % 2 === 0 ? 'even' : 'odd'}`}>
        <div className="product-content">
          <div 
            className="product-image-wrapper zoom-trigger"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handleImageClick}
          >
            <img 
              src={imageError ? getFallbackImage() : getCurrentImage()} 
              alt={product.name}
              onError={handleImageError}
              className={`product-image ${isHovered ? 'rotating' : ''}`}
            />
            
            {product.discount && (
              <span className="discount-badge">-{product.discount}%</span>
            )}
            {product.isNew && <span className="new-badge">New</span>}
            
            {product.images && product.images.length > 1 && (
              <div className="image-indicators">
                {product.images.map((_, idx) => (
                  <span 
                    key={idx} 
                    className={`indicator ${idx === currentImageIndex ? 'active' : ''}`}
                  />
                ))}
              </div>
            )}
            
            <div className="product-overlay">
              <button 
                className={`overlay-btn wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`}
                onClick={handleAddToWishlist}
                title="Add to Wishlist"
              >
                <FaHeart />
              </button>
              
              <button 
                className="overlay-btn view-btn" 
                onClick={handleImageClick}
                title="Zoom & View Details"
              >
                <FaEye />
              </button>
            </div>
            
            {isHovered && product.images && product.images.length > 1 && (
              <div className="rotation-hint">
                <span>Image {currentImageIndex + 1} of {product.images.length}</span>
              </div>
            )}
            
            <div className="click-hint">
              <span>Click for zoom view</span>
            </div>
          </div>
          
          <div className="product-info">
            <Link to={`/product/${product.id}`} className="product-title-link">
              <h3 className="product-title">{product.name}</h3>
            </Link>
            
            <div className="product-rating">
              <div className="stars">
                {renderStars(product.rating)}
              </div>
              <span className="rating-count">({product.reviewCount})</span>
            </div>
            
            <div className="product-price">
              <span className="current-price">₹{product.price?.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="original-price">₹{product.originalPrice.toLocaleString()}</span>
              )}
            </div>
            
            <button 
              className={`cart-btn ${isInCart(product.id) ? 'in-cart' : ''}`}
              onClick={handleAddToCart}
            >
              <FaShoppingCart />
              {isInCart(product.id) ? 'In Cart' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>

      {/* Product Zoom Viewer */}
      <ProductZoomViewer 
        product={product}
        isOpen={isZoomViewerOpen}
        onClose={() => setIsZoomViewerOpen(false)}
      />
    </>
  )
}

export default ProductCard
