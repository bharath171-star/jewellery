import React, { useState, useRef, useEffect } from 'react'
import { FaTimes, FaSearchMinus, FaSearchPlus, FaHeart, FaShoppingCart } from 'react-icons/fa'
import { useCart } from '../../contexts/CartContext'
import './ProductZoomViewer.css'

const ProductZoomViewer = ({ product, isOpen, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [zoomLevel, setZoomLevel] = useState(1)
  const [isZooming, setIsZooming] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [imageOffset, setImageOffset] = useState({ x: 0, y: 0 })
  
  const imageRef = useRef(null)
  const containerRef = useRef(null)
  const { addToCart, addToWishlist, isInCart, isInWishlist } = useCart()

  const images = product?.images || [product?.image] || []

  // Reset zoom when image changes
  useEffect(() => {
    setZoomLevel(1)
    setIsZooming(false)
    setImageOffset({ x: 0, y: 0 })
  }, [currentImageIndex, isOpen])

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen || !product) return null

  const handleMouseMove = (e) => {
    if (!imageRef.current || !containerRef.current) return

    const container = containerRef.current.getBoundingClientRect()
    const image = imageRef.current.getBoundingClientRect()

    // Calculate mouse position relative to container
    const x = e.clientX - container.left
    const y = e.clientY - container.top

    setMousePosition({ x, y })

    if (zoomLevel > 1) {
      // Calculate how much the image should move based on mouse position
      const xPercent = (x / container.width) * 100
      const yPercent = (y / container.height) * 100

      // Calculate offset to center zoomed area around mouse
      const offsetX = -((zoomLevel - 1) * (xPercent / 100) * 100)
      const offsetY = -((zoomLevel - 1) * (yPercent / 100) * 100)

      setImageOffset({ x: offsetX, y: offsetY })
    }
  }

  const handleMouseEnter = () => {
    setIsZooming(true)
    if (zoomLevel === 1) setZoomLevel(2) // Auto zoom on hover
  }

  const handleMouseLeave = () => {
    setIsZooming(false)
    setZoomLevel(1)
    setImageOffset({ x: 0, y: 0 })
  }

  const handleWheel = (e) => {
    e.preventDefault()
    const delta = e.deltaY
    if (delta < 0) {
      // Zoom in
      setZoomLevel(prev => Math.min(prev + 0.5, 5))
    } else {
      // Zoom out
      setZoomLevel(prev => Math.max(prev - 0.5, 1))
      if (zoomLevel <= 1.5) {
        setImageOffset({ x: 0, y: 0 })
      }
    }
  }

  const zoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.5, 5))
  }

  const zoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.5, 1))
    if (zoomLevel <= 1.5) {
      setImageOffset({ x: 0, y: 0 })
    }
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const handleAddToCart = () => {
    addToCart(product)
  }

  const handleAddToWishlist = () => {
    addToWishlist(product)
  }

  return (
    <div className="product-zoom-viewer-overlay" onClick={onClose}>
      <div className="product-zoom-viewer" onClick={(e) => e.stopPropagation()}>
        
        {/* Close Button */}
        <button className="close-zoom-viewer" onClick={onClose}>
          <FaTimes />
        </button>

        <div className="zoom-viewer-content">
          {/* Image Section */}
          <div className="image-section">
            <div 
              className="zoom-image-container"
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onWheel={handleWheel}
              style={{
                cursor: zoomLevel > 1 ? 'zoom-out' : 'zoom-in'
              }}
            >
              <img
                ref={imageRef}
                src={images[currentImageIndex]}
                alt={product.name}
                className="zoom-image"
                style={{
                  transform: `scale(${zoomLevel}) translate(${imageOffset.x}%, ${imageOffset.y}%)`,
                  transition: isZooming ? 'none' : 'transform 0.3s ease',
                  transformOrigin: 'top left'
                }}
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop'
                }}
              />

              {/* Zoom Level Indicator */}
              {zoomLevel > 1 && (
                <div className="zoom-indicator">
                  {Math.round(zoomLevel * 100)}%
                </div>
              )}

              {/* Mouse Position Indicator */}
              {isZooming && (
                <div 
                  className="mouse-indicator"
                  style={{
                    left: mousePosition.x - 10,
                    top: mousePosition.y - 10
                  }}
                />
              )}
            </div>

            {/* Image Controls */}
            <div className="zoom-controls">
              <button 
                onClick={zoomOut} 
                disabled={zoomLevel <= 1}
                className="zoom-btn"
                title="Zoom Out"
              >
                <FaSearchMinus />
              </button>
              
              <span className="zoom-level-text">
                {Math.round(zoomLevel * 100)}%
              </span>
              
              <button 
                onClick={zoomIn} 
                disabled={zoomLevel >= 5}
                className="zoom-btn"
                title="Zoom In"
              >
                <FaSearchPlus />
              </button>
            </div>

            {/* Navigation Arrows */}
            {images.length > 1 && (
              <>
                <button className="nav-arrow prev" onClick={prevImage}>
                  ←
                </button>
                <button className="nav-arrow next" onClick={nextImage}>
                  →
                </button>
              </>
            )}

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="thumbnails-container">
                {images.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    className={`thumbnail ${idx === currentImageIndex ? 'active' : ''}`}
                    onClick={() => setCurrentImageIndex(idx)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Product Details Section */}
          <div className="product-details-section">
            <div className="product-header">
              <h2 className="product-title">{product.name}</h2>
              <div className="product-rating">
                {'⭐'.repeat(Math.floor(product.rating || 4))} 
                <span>({product.reviewCount || 0} reviews)</span>
              </div>
            </div>

            <div className="product-description">
              <p>{product.description}</p>
            </div>

            <div className="product-price">
              <span className="current-price">₹{product.price?.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="original-price">₹{product.originalPrice.toLocaleString()}</span>
              )}
              {product.discount && (
                <span className="discount">-{product.discount}% OFF</span>
              )}
            </div>

            <div className="product-meta">
              <div className="meta-item">
                <strong>Material:</strong> {product.material}
              </div>
              <div className="meta-item">
                <strong>Occasion:</strong> {product.occasion}
              </div>
              <div className="meta-item">
                <strong>Color:</strong> {product.color}
              </div>
            </div>

            <div className="product-actions">
              <button 
                className={`action-btn wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`}
                onClick={handleAddToWishlist}
              >
                <FaHeart />
                {isInWishlist(product.id) ? 'In Wishlist' : 'Add to Wishlist'}
              </button>
              
              <button 
                className={`action-btn cart-btn ${isInCart(product.id) ? 'in-cart' : ''}`}
                onClick={handleAddToCart}
              >
                <FaShoppingCart />
                {isInCart(product.id) ? 'In Cart' : 'Add to Cart'}
              </button>
            </div>

            {/* Zoom Instructions */}
            <div className="zoom-instructions">
              <h4>How to use zoom:</h4>
              <ul>
                <li>Hover over image to auto-zoom</li>
                <li>Move mouse to explore different areas</li>
                <li>Use mouse wheel to adjust zoom level</li>
                <li>Click + / - buttons to zoom manually</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductZoomViewer
