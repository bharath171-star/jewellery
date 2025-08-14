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
  FaPause,
  FaPen,
  FaEraser,
  FaDownload,
  FaShare,
  FaSave
} from 'react-icons/fa'
import { useCart } from '../../context/CartContext'
import './ProductImageModal.css'

const ProductImageModal = ({ product, isOpen, onClose }) => {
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
  
  // Sketching/annotation features
  const [isDrawing, setIsDrawing] = useState(false)
  const [isSketchMode, setIsSketchMode] = useState(false)
  const [drawings, setDrawings] = useState([])
  const [currentPath, setCurrentPath] = useState([])
  const [brushSize, setBrushSize] = useState(3)
  const [brushColor, setBrushColor] = useState('#d4af37')

  const imageRef = useRef(null)
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const { addToCart, addToWishlist, isInCart, isInWishlist } = useCart()

  const images = product?.images || [product?.image] || []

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
        setRotation((prev) => prev + 10)
      }, 100)
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [autoRotate])

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return
      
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
        case 'd':
        case 'D':
          toggleSketchMode()
          break
        default:
          break
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen || !product) return null

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
    resetTransforms()
    clearDrawings()
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
    resetTransforms()
    clearDrawings()
  }

  const zoomIn = () => {
    setZoomLevel(prev => Math.min(prev * 1.5, 10))
  }

  const zoomOut = () => {
    setZoomLevel(prev => Math.max(prev / 1.5, 0.1))
  }

  const rotateClockwise = () => {
    setRotation(prev => prev + 90)
  }

  const rotateCounterClockwise = () => {
    setRotation(prev => prev - 90)
  }

  const resetTransforms = () => {
    setZoomLevel(1)
    setRotation(0)
    setImagePosition({ x: 0, y: 0 })
    setImageLoaded(false)
  }

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
    resetTransforms()
  }

  const toggleAutoSlide = () => {
    setAutoSlide(!autoSlide)
  }

  const toggleSketchMode = () => {
    setIsSketchMode(!isSketchMode)
  }

  const clearDrawings = () => {
    setDrawings([])
    setCurrentPath([])
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d')
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)
    }
  }

  const handleMouseDown = (e) => {
    if (isSketchMode) {
      setIsDrawing(true)
      const rect = canvasRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      setCurrentPath([{ x, y }])
    } else if (zoomLevel > 1) {
      setIsDragging(true)
      setDragStart({
        x: e.clientX - imagePosition.x,
        y: e.clientY - imagePosition.y
      })
      e.preventDefault()
    }
  }

  const handleMouseMove = (e) => {
    if (isSketchMode && isDrawing) {
      const rect = canvasRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      setCurrentPath(prev => [...prev, { x, y }])
      
      // Draw on canvas
      const ctx = canvasRef.current.getContext('2d')
      ctx.strokeStyle = brushColor
      ctx.lineWidth = brushSize
      ctx.lineCap = 'round'
      
      if (currentPath.length > 1) {
        const prevPoint = currentPath[currentPath.length - 2]
        ctx.beginPath()
        ctx.moveTo(prevPoint.x, prevPoint.y)
        ctx.lineTo(x, y)
        ctx.stroke()
      }
    } else if (isDragging && zoomLevel > 1) {
      setImagePosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      })
    }
  }

  const handleMouseUp = () => {
    if (isSketchMode && isDrawing) {
      setIsDrawing(false)
      setDrawings(prev => [...prev, { path: currentPath, color: brushColor, size: brushSize }])
      setCurrentPath([])
    }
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
    setImageLoaded(true)
    // Initialize canvas size
    if (canvasRef.current && imageRef.current) {
      const rect = imageRef.current.getBoundingClientRect()
      canvasRef.current.width = rect.width
      canvasRef.current.height = rect.height
    }
  }

  const handleDownload = () => {
    // Create a canvas with image and drawings combined
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()
    
    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height
      
      // Draw image
      ctx.drawImage(img, 0, 0)
      
      // Draw annotations
      drawings.forEach(drawing => {
        ctx.strokeStyle = drawing.color
        ctx.lineWidth = drawing.size
        ctx.lineCap = 'round'
        ctx.beginPath()
        drawing.path.forEach((point, index) => {
          if (index === 0) {
            ctx.moveTo(point.x, point.y)
          } else {
            ctx.lineTo(point.x, point.y)
          }
        })
        ctx.stroke()
      })
      
      // Download
      const link = document.createElement('a')
      link.download = `${product.name}-annotated.jpg`
      link.href = canvas.toDataURL()
      link.click()
    }
    
    img.src = images[currentImageIndex]
  }

  const handleAddToCart = () => {
    addToCart(product)
  }

  const handleAddToWishlist = () => {
    addToWishlist(product)
  }

  return (
    <div 
      className={`product-image-modal-overlay ${isFullscreen ? 'fullscreen' : ''}`} 
      onClick={onClose}
    >
      <div 
        className={`product-image-modal ${isFullscreen ? 'fullscreen-modal' : ''}`} 
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Header */}
        <div className="modal-header">
          <div className="header-left">
            <h2 className="modal-title">{product.name}</h2>
            <div className="image-counter">
              {images.length > 1 && `${currentImageIndex + 1} / ${images.length}`}
            </div>
          </div>
          <button className="close-modal" onClick={onClose}>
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
                cursor: isSketchMode ? 'crosshair' : (zoomLevel > 1 ? (isDragging ? 'grabbing' : 'grab') : 'zoom-in'),
                opacity: imageLoaded ? 1 : 0,
                transition: isDragging ? 'none' : 'transform 0.3s ease, opacity 0.3s ease'
              }}
              onMouseDown={handleMouseDown}
              onLoad={handleImageLoad}
              onDoubleClick={() => zoomLevel === 1 ? zoomIn() : resetTransforms()}
            />

            {/* Sketch Canvas */}
            {isSketchMode && (
              <canvas
                ref={canvasRef}
                className="sketch-canvas"
                onMouseDown={handleMouseDown}
              />
            )}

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
              {/* Zoom Controls */}
              <div className="control-group zoom-controls">
                <button onClick={zoomOut} disabled={zoomLevel <= 0.1} title="Zoom Out">
                  <FaSearchMinus />
                </button>
                <span className="zoom-level">{Math.round(zoomLevel * 100)}%</span>
                <button onClick={zoomIn} disabled={zoomLevel >= 10} title="Zoom In">
                  <FaSearchPlus />
                </button>
              </div>

              {/* Rotation Controls */}
              <div className="control-group rotation-controls">
                <button onClick={rotateCounterClockwise} title="Rotate Left">
                  <FaUndo />
                </button>
                <span className="rotation-degree">{rotation % 360}°</span>
                <button onClick={rotateClockwise} title="Rotate Right">
                  <FaRedo />
                </button>
              </div>

              {/* Sketch Controls */}
              <div className="control-group sketch-controls">
                <button 
                  className={`control-btn ${isSketchMode ? 'active' : ''}`}
                  onClick={toggleSketchMode} 
                  title="Sketch Mode (D)"
                >
                  <FaPen />
                </button>
                
                {isSketchMode && (
                  <>
                    <input
                      type="range"
                      min="1"
                      max="20"
                      value={brushSize}
                      onChange={(e) => setBrushSize(Number(e.target.value))}
                      className="brush-size-slider"
                      title="Brush Size"
                    />
                    
                    <input
                      type="color"
                      value={brushColor}
                      onChange={(e) => setBrushColor(e.target.value)}
                      className="color-picker"
                      title="Brush Color"
                    />
                    
                    <button onClick={clearDrawings} title="Clear Drawings">
                      <FaEraser />
                    </button>
                  </>
                )}
              </div>

              {/* Auto Controls */}
              <div className="control-group auto-controls">
                <button 
                  className={`control-btn ${autoSlide ? 'active' : ''}`}
                  onClick={toggleAutoSlide}
                  title="Auto Slideshow"
                >
                  {autoSlide ? <FaPause /> : <FaPlay />}
                </button>
                
                <button 
                  className={`control-btn ${autoRotate ? 'active' : ''}`}
                  onClick={() => setAutoRotate(!autoRotate)}
                  title="Auto Rotate"
                >
                  🔄
                </button>
              </div>

              {/* Action Controls */}
              <div className="control-group action-controls">
                <button onClick={resetTransforms} title="Reset View">
                  ⚡
                </button>
                
                <button onClick={toggleFullscreen} title="Fullscreen">
                  {isFullscreen ? <FaCompress /> : <FaExpand />}
                </button>
                
                <button onClick={handleDownload} title="Download with Annotations">
                  <FaDownload />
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
                      setCurrentImageIndex(index)
                      resetTransforms()
                      clearDrawings()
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
              <div className="shortcut">D Sketch</div>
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
                    setCurrentImageIndex(index)
                    resetTransforms()
                    clearDrawings()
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

export default ProductImageModal
