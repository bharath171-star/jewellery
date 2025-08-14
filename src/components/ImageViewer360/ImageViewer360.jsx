import React, { useState, useRef, useEffect } from 'react'
import { FaTimes, FaExpand, FaCompress, FaSearchPlus, FaSearchMinus, FaRedo } from 'react-icons/fa'
import './ImageViewer360.css'

const ImageViewer360 = ({ images, productName, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isRotating, setIsRotating] = useState(false)
  const [rotationAngle, setRotationAngle] = useState(0)
  const [scale, setScale] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 })

  const imageRef = useRef(null)
  const containerRef = useRef(null)
  const rotationIntervalRef = useRef(null)

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
      if (rotationIntervalRef.current) {
        clearInterval(rotationIntervalRef.current)
      }
    }
  }, [onClose])

  const startRotation = () => {
    if (isRotating) {
      clearInterval(rotationIntervalRef.current)
      setIsRotating(false)
    } else {
      setIsRotating(true)
      rotationIntervalRef.current = setInterval(() => {
        setRotationAngle(prev => (prev + 5) % 360)
      }, 50)
    }
  }

  const handleZoomIn = () => {
    setScale(prev => Math.min(prev + 0.2, 3))
  }

  const handleZoomOut = () => {
    setScale(prev => Math.max(prev - 0.2, 0.5))
  }

  const resetView = () => {
    setScale(1)
    setRotationAngle(0)
    setImagePosition({ x: 0, y: 0 })
    if (rotationIntervalRef.current) {
      clearInterval(rotationIntervalRef.current)
      setIsRotating(false)
    }
  }

  const handleMouseDown = (e) => {
    if (scale > 1) {
      setIsDragging(true)
      setDragStart({
        x: e.clientX - imagePosition.x,
        y: e.clientY - imagePosition.y
      })
    }
  }

  const handleMouseMove = (e) => {
    if (isDragging && scale > 1) {
      setImagePosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      containerRef.current?.requestFullscreen?.()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen?.()
      setIsFullscreen(false)
    }
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <div className="image-viewer-360" ref={containerRef}>
      <div className="viewer-overlay" onClick={onClose}></div>
      
      <div className="viewer-container">
        {/* Header */}
        <div className="viewer-header">
          <h3>{productName} - 360° View</h3>
          <div className="viewer-controls">
            <button 
              className={`control-btn ${isRotating ? 'active' : ''}`}
              onClick={startRotation}
              title="Auto Rotate"
            >
              <FaRedo />
            </button>
            
            <button 
              className="control-btn"
              onClick={handleZoomOut}
              title="Zoom Out"
            >
              <FaSearchMinus />
            </button>
            
            <span className="zoom-level">{Math.round(scale * 100)}%</span>
            
            <button 
              className="control-btn"
              onClick={handleZoomIn}
              title="Zoom In"
            >
              <FaSearchPlus />
            </button>
            
            <button 
              className="control-btn"
              onClick={toggleFullscreen}
              title="Fullscreen"
            >
              {isFullscreen ? <FaCompress /> : <FaExpand />}
            </button>
            
            <button 
              className="control-btn close-btn"
              onClick={onClose}
              title="Close"
            >
              <FaTimes />
            </button>
          </div>
        </div>

        {/* Image Container */}
        <div 
          className="image-container"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <img
            ref={imageRef}
            src={images[currentImageIndex]}
            alt={`${productName} view ${currentImageIndex + 1}`}
            className="viewer-image"
            style={{
              transform: `translate(${imagePosition.x}px, ${imagePosition.y}px) scale(${scale}) rotate(${rotationAngle}deg)`,
              cursor: scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default'
            }}
            draggable={false}
          />
        </div>

        {/* Navigation */}
        {images.length > 1 && (
          <>
            <button className="nav-btn prev-btn" onClick={prevImage}>
              ‹
            </button>
            <button className="nav-btn next-btn" onClick={nextImage}>
              ›
            </button>
            
            <div className="image-dots">
              {images.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${currentImageIndex === index ? 'active' : ''}`}
                  onClick={() => setCurrentImageIndex(index)}
                />
              ))}
            </div>
          </>
        )}

        {/* Footer */}
        <div className="viewer-footer">
          <div className="viewer-info">
            Image {currentImageIndex + 1} of {images.length}
          </div>
          
          <div className="viewer-actions">
            <button className="action-btn" onClick={resetView}>
              Reset View
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ImageViewer360
