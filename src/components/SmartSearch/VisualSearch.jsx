import React, { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { FaCamera, FaUpload, FaSpinner, FaTimes, FaSearchPlus } from 'react-icons/fa'

const VisualSearch = ({ onSearchComplete, onImageUpload }) => {
  const [uploadedImage, setUploadedImage] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [searchResults, setSearchResults] = useState([])

  // Handle image upload
  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0]
    if (file) {
      setUploadedImage(file)
      onImageUpload(file)
      await processVisualSearch(file)
    }
  }, [onImageUpload])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxSize: 5 * 1024 * 1024, // 5MB
    multiple: false
  })

  // Process visual search using AI
  const processVisualSearch = async (imageFile) => {
    setIsProcessing(true)
    
    try {
      const formData = new FormData()
      formData.append('image', imageFile)
      formData.append('searchType', 'jewelry')
      formData.append('categories', JSON.stringify(['earrings', 'necklaces', 'rings', 'bracelets']))

      // AI Visual Search API call
      const response = await fetch('/api/visual-search', {
        method: 'POST',
        body: formData
      })

      if (!response.ok) {
        throw new Error('Visual search failed')
      }

      const results = await response.json()
      setSearchResults(results)
      onSearchComplete(results)
      
    } catch (error) {
      console.error('Visual search error:', error)
      // Fallback to basic image processing
      await fallbackImageSearch(imageFile)
    } finally {
      setIsProcessing(false)
    }
  }

  // Fallback image search using basic image analysis
  const fallbackImageSearch = async (imageFile) => {
    // Basic image analysis for color, shape detection
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()
    
    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height
      ctx.drawImage(img, 0, 0)
      
      // Basic color analysis
      const dominantColor = getDominantColor(ctx, img.width, img.height)
      
      // Search based on color
      performColorBasedSearch(dominantColor)
    }
    
    img.src = URL.createObjectURL(imageFile)
  }

  // Extract dominant color from image
  const getDominantColor = (ctx, width, height) => {
    const imageData = ctx.getImageData(0, 0, width, height)
    const data = imageData.data
    const colorCounts = {}
    
    for (let i = 0; i < data.length; i += 16) { // Sample every 4th pixel
      const r = data[i]
      const g = data[i + 1]
      const b = data[i + 2]
      const rgb = `${r},${g},${b}`
      
      colorCounts[rgb] = (colorCounts[rgb] || 0) + 1
    }
    
    // Find most frequent color
    let dominantColor = '0,0,0'
    let maxCount = 0
    
    for (const [color, count] of Object.entries(colorCounts)) {
      if (count > maxCount) {
        maxCount = count
        dominantColor = color
      }
    }
    
    return dominantColor
  }

  // Search products by color
  const performColorBasedSearch = async (dominantColor) => {
    try {
      const response = await fetch('/api/search-by-color', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ color: dominantColor })
      })
      
      const results = await response.json()
      setSearchResults(results)
      onSearchComplete(results)
    } catch (error) {
      console.error('Color-based search failed:', error)
    }
  }

  // Handle camera capture
  const handleCameraCapture = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      // Implement camera capture UI
      // This would open a camera modal for capturing photos
      console.log('Camera access granted')
    } catch (error) {
      console.error('Camera access denied:', error)
      alert('Camera access is required for photo capture')
    }
  }

  return (
    <div className="visual-search-container">
      <div className="upload-methods">
        {/* Image Upload Area */}
        <div
          {...getRootProps()}
          className={`image-dropzone ${isDragActive ? 'drag-active' : ''}`}
        >
          <input {...getInputProps()} />
          
          <div className="dropzone-content">
            <FaUpload className="upload-icon" />
            <h3>Upload an Image</h3>
            <p>
              {isDragActive
                ? 'Drop your image here...'
                : 'Drag & drop an image or click to browse'
              }
            </p>
            <div className="supported-formats">
              <small>Supports: JPEG, PNG, WebP (Max 5MB)</small>
            </div>
          </div>
        </div>

        {/* Camera Capture */}
        <div className="camera-capture">
          <button
            onClick={handleCameraCapture}
            className="camera-btn"
          >
            <FaCamera />
            Take Photo
          </button>
        </div>
      </div>

      {/* Uploaded Image Preview */}
      {uploadedImage && (
        <div className="image-preview">
          <div className="preview-header">
            <h4>Searching for similar jewelry...</h4>
            <button
              onClick={() => {
                setUploadedImage(null)
                setSearchResults([])
              }}
              className="remove-image-btn"
            >
              <FaTimes />
            </button>
          </div>
          
          <div className="preview-image">
            <img
              src={URL.createObjectURL(uploadedImage)}
              alt="Uploaded jewelry"
              className="uploaded-image"
            />
            
            {isProcessing && (
              <div className="processing-overlay">
                <FaSpinner className="spinning" />
                <span>Analyzing image with AI...</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Visual Search Tips */}
      <div className="visual-search-tips">
        <h5>📷 Visual Search Tips:</h5>
        <ul>
          <li>Use clear, well-lit images</li>
          <li>Focus on a single jewelry piece</li>
          <li>Avoid cluttered backgrounds</li>
          <li>Higher resolution images work better</li>
        </ul>
      </div>

      {/* Example Images */}
      <div className="example-searches">
        <h5>Try These Examples:</h5>
        <div className="example-grid">
          {[
            '/images/examples/gold-necklace.jpg',
            '/images/examples/diamond-earrings.jpg',
            '/images/examples/silver-bracelet.jpg'
          ].map((src, index) => (
            <button
              key={index}
              className="example-image"
              onClick={() => {
                // Convert example image to file and process
                fetch(src)
                  .then(res => res.blob())
                  .then(blob => {
                    const file = new File([blob], `example-${index}.jpg`, { type: 'image/jpeg' })
                    setUploadedImage(file)
                    processVisualSearch(file)
                  })
              }}
            >
              <img src={src} alt={`Example ${index + 1}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default VisualSearch
