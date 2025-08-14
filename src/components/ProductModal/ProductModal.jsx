import React, { useState, useEffect, useRef } from 'react'
import { 
  FaTimes, 
  FaChevronLeft, 
  FaChevronRight, 
  FaSearchPlus, 
  FaSearchMinus, 
  FaExpand, 
  FaCompress, 
  FaRedo, 
  FaUndo,
  FaHeart, 
  FaShoppingCart,
  FaPlay,
  FaPause 
} from 'react-icons/fa'
import { useCart } from '../../context/CartContext'
import './ProductModal.css'

const ProductModal = ({ product, isOpen, onClose }) => {
  // Debug: Log when component receives props
  console.log('ProductModal rendered with:', { product: product?.name, isOpen })

  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [zoomLevel, setZoomLevel] = useState(1)
  const [rotation, setRotation] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [autoRotate, setAutoRotate] = useState(false)
  const [autoSlide, setAutoSlide] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const imageRef = useRef(null)
  const containerRef = useRef(null)
  const { addToCart, addToWishlist, isInCart, isInWishlist } = useCart()

  const images = product?.images || [product?.image] || []

  // Debug: Log images array
  console.log('Images for modal:', images)

  // Auto-rotate images slideshow
  useEffect(() => {
    let interval
    if (autoSlide && images.length > 1) {
      interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length)
        resetTransforms()
      }, 3000)
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [autoSlide, images.length])

  // Auto-rotate the current image
  useEffect(() => {
    let interval
    if (autoRotate) {
      interval = setInterval(() => {
        setRotation((prev) => prev + 15)
      }, 200)
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [autoRotate])

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return
      
      console.log('Key pressed:', e.key) // Debug log
      
      switch (e.key) {
        case 'Escape':
          onClose()
          break
        case 'ArrowLeft':
          prevImage()
          break
        case 'ArrowRight':
          nextImage()
          break
        case '+':
        case '=':
          zoomIn()
          break
        case '-':
          zoomOut()
          break
        case 'r':
        case 'R':
          rotateClockwise()
          break
        case 'f':
        case 'F':
          toggleFullscreen()
          break
        case ' ':
          e.preventDefault()
          toggleAutoSlide()
          break
        default:
          break
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
      console.log('Modal opened, event listeners added') // Debug log
    } else {
      document.body.style.overflow = 'unset'
      console.log('Modal closed, event listeners removed') // Debug log
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  // Early return with debug
  if (!isOpen || !product) {
    console.log('Modal not rendering:', { isOpen, hasProduct: !!product })
    return null
  }

  console.log('Modal is rendering!') // Debug log

  const nextImage = () => {
    console.log('Next image clicked')
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
    resetTransforms()
  }

  const prevImage = () => {
    console.log('Previous image clicked')
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
    resetTransforms()
  }

  const zoomIn = () => {
    console.log('Zoom in clicked')
    setZoomLevel(prev => Math.min(prev * 1.5, 8))
  }

  const zoomOut = () => {
    console.log('Zoom out clicked')
    setZoomLevel(prev => Math.max(prev / 1.5, 0.5))
  }

  const rotateClockwise = () => {
    console.log('Rotate clockwise clicked')
    setRotation(prev => prev + 90)
  }

  const rotateCounterClockwise = () => {
    console.log('Rotate counter-clockwise clicked')
    setRotation(prev => prev - 90)
  }

  const resetTransforms = () => {
    console.log('Reset transforms clicked')
    setZoomLevel(1)
    setRotation(0)
    setImagePosition({ x: 0, y: 0 })
    setImageLoaded(false)
  }

  const resetAll = () => {
    resetTransforms()
    setCurrentImageIndex(0)
    setAutoRotate(false)
    setAutoSlide(false)
  }

  const toggleFullscreen = () => {
    console.log('Toggle fullscreen clicked')
    setIsFullscreen(!isFullscreen)
    resetTransforms()
  }

  const toggleAutoSlide = () => {
    console.log('Toggle auto slide clicked')
    setAutoSlide(!autoSlide)
  }

  const handleMouseDown = (e) => {
    if (zoomLevel > 1) {
      setIsDragging(true)
      setDragStart({
        x: e.clientX - imagePosition.x,
        y: e.clientY - imagePosition.y
      })
      e.preventDefault()
    }
  }

  const handleMouseMove = (e) => {
    if (isDragging && zoomLevel > 1) {
      setImagePosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleWheel = (e) => {
    e.preventDefault()
    if (e.deltaY < 0) {
      zoomIn()
    } else {
      zoomOut()
    }
  }

  const handleImageLoad = () => {
    console.log('Image loaded successfully')
    setImageLoaded(true)
  }

  const handleAddToCart = () => {
    console.log('Add to cart clicked from modal')
    addToCart(product)
  }

  const handleAddToWishlist = () => {
    console.log('Add to wishlist clicked from modal')
    addToWishlist(product)
  }

  return (
    <div 
      className={`product-modal-overlay ${isFullscreen ? 'fullscreen' : ''}`} 
      onClick={(e) => {
        console.log('Overlay clicked')
        onClose()
      }}
    >
      <div 
        className={`product-modal ${isFullscreen ? 'fullscreen-modal' : ''}`} 
        onClick={(e) => {
          console.log('Modal content clicked - preventing close')
          e.stopPropagation()
        }}
      >
        
        {/* Modal Header */}
        <div className="modal-header">
          <div className="header-left">
            <h2 className="modal-title">{product.name}</h2>
            <div className="image-counter">
              {images.length > 1 && `${currentImageIndex + 1} / ${images.length}`}
            </div>
          </div>
          <button 
            className="close-modal" 
            onClick={() => {
              console.log('Close button clicked')
              onClose()
            }}
          >
            <FaTimes />
          </button>
        </div>

        {/* Image Viewer Section */}
        <div 
          className="image-viewer"
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        >
          <div className="image-container">
            
            {!imageLoaded && (
              <div className="image-loading">
                <div className="loading-spinner"></div>
                <p>Loading image...</p>
              </div>
            )}

            <img 
              ref={imageRef}
              src={images[currentImageIndex]}
              alt={product.name}
              className={`main-image ${isDragging ? 'dragging' : ''}`}
              style={{
                transform: `
                  scale(${zoomLevel}) 
                  rotate(${rotation}deg) 
                  translate(${imagePosition.x / zoomLevel}px, ${imagePosition.y / zoomLevel}px)
                `,
                cursor: zoomLevel > 1 ? (isDragging ? 'grabbing' : 'grab') : 'zoom-in',
                opacity: imageLoaded ? 1 : 0,
                transition: isDragging ? 'none' : 'transform 0.3s ease, opacity 0.3s ease'
              }}
              onMouseDown={handleMouseDown}
              onLoad={handleImageLoad}
              onDoubleClick={() => {
                console.log('Image double-clicked')
                zoomLevel === 1 ? zoomIn() : resetTransforms()
              }}
              onError={(e) => {
                console.error('Image failed to load:', e)
                // Set fallback image
                e.target.src = 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop'
              }}
            />

            {/* Navigation Arrows */}
            {images.length > 1 && (
              <>
                <button className="nav-arrow prev-arrow" onClick={prevImage}>
                  <FaChevronLeft />
                </button>
                <button className="nav-arrow next-arrow" onClick={nextImage}>
                  <FaChevronRight />
                </button>
              </>
            )}

            {/* Advanced Controls */}
            <div className="image-controls">
              <div className="control-group zoom-controls">
                <button 
                  className="control-btn"
                  onClick={zoomOut}
                  disabled={zoomLevel <= 0.5}
                  title="Zoom Out (-)"
                >
                  <FaSearchMinus />
                </button>
                
                <span className="zoom-level">{Math.round(zoomLevel * 100)}%</span>
                
                <button 
                  className="control-btn"
                  onClick={zoomIn}
                  disabled={zoomLevel >= 8}
                  title="Zoom In (+)"
                >
                  <FaSearchPlus />
                </button>
              </div>

              <div className="control-group rotation-controls">
                <button 
                  className="control-btn"
                  onClick={rotateCounterClockwise}
                  title="Rotate Left"
                >
                  <FaUndo />
                </button>
                
                <span className="rotation-degree">{rotation % 360}°</span>
                
                <button 
                  className="control-btn"
                  onClick={rotateClockwise}
                  title="Rotate Right (R)"
                >
                  <FaRedo />
                </button>
              </div>

              <div className="control-group auto-controls">
                <button 
                  className={`control-btn ${autoSlide ? 'active' : ''}`}
                  onClick={toggleAutoSlide}
                  title="Auto Slideshow (Space)"
                >
                  {autoSlide ? <FaPause /> : <FaPlay />}
                </button>
                
                <button 
                  className={`control-btn ${autoRotate ? 'active' : ''}`}
                  onClick={() => {
                    console.log('Auto rotate toggled')
                    setAutoRotate(!autoRotate)
                  }}
                  title="Auto Rotate"
                >
                  🔄
                </button>
              </div>

              <div className="control-group action-controls">
                <button 
                  className="control-btn"
                  onClick={resetTransforms}
                  title="Reset View"
                >
                  ⚡
                </button>
                
                <button 
                  className="control-btn"
                  onClick={toggleFullscreen}
                  title="Fullscreen (F)"
                >
                  {isFullscreen ? <FaCompress /> : <FaExpand />}
                </button>
              </div>
            </div>

            {/* Image Indicators */}
            {images.length > 1 && (
              <div className="image-indicators">
                {images.map((_, index) => (
                  <button
                    key={index}
                    className={`indicator ${index === currentImageIndex ? 'active' : ''}`}
                    onClick={() => {
                      console.log('Indicator clicked:', index)
                      setCurrentImageIndex(index)
                      resetTransforms()
                    }}
                  />
                ))}
              </div>
            )}

            {/* Keyboard Shortcuts Help */}
            <div className="keyboard-shortcuts">
              <div className="shortcut">←→ Navigate</div>
              <div className="shortcut">+/- Zoom</div>
              <div className="shortcut">R Rotate</div>
              <div className="shortcut">F Fullscreen</div>
              <div className="shortcut">Space Slideshow</div>
            </div>
          </div>

          {/* Thumbnails */}
          {images.length > 1 && !isFullscreen && (
            <div className="thumbnails">
              {images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                  onClick={() => {
                    console.log('Thumbnail clicked:', index)
                    setCurrentImageIndex(index)
                    resetTransforms()
                  }}
                  onError={(e) => {
                    console.error('Thumbnail failed to load:', e)
                    e.target.src = 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=80&h=80&fit=crop'
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        {!isFullscreen && (
          <div className="product-details">
            <div className="product-info">
              <p className="product-description">{product.description}</p>
              
              <div className="price-section">
                <span className="current-price">₹{product.price?.toLocaleString()}</span>
                {product.originalPrice && (
                  <span className="original-price">₹{product.originalPrice.toLocaleString()}</span>
                )}
                {product.discount && (
                  <span className="discount-badge">-{product.discount}% OFF</span>
                )}
              </div>

              <div className="product-meta">
                <span className="material">Material: {product.material}</span>
                <span className="occasion">Occasion: {product.occasion}</span>
                {product.rating && (
                  <span className="rating">Rating: ⭐ {product.rating}/5 ({product.reviewCount} reviews)</span>
                )}
              </div>
            </div>

            <div className="modal-actions">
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
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductModal
