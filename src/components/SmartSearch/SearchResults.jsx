import React from 'react'
import { FaHeart, FaShoppingCart, FaRupeeSign } from 'react-icons/fa'

const SearchResults = ({ results, onProductSelect, searchQuery, uploadedImage }) => {
  if (!results || results.length === 0) {
    return (
      <div className="no-results">
        <h3>No products found</h3>
        <p>Try adjusting your search or using different keywords</p>
      </div>
    )
  }

  return (
    <div className="search-results-container">
      <div className="results-header">
        <h3>
          Found {results.length} products
          {searchQuery && <span> for "{searchQuery}"</span>}
          {uploadedImage && <span> matching your image</span>}
        </h3>
      </div>

      <div className="results-grid">
        {results.map((product, index) => (
          <div key={product.id} className="result-card">
            <div className="result-image">
              <img 
                src={product.image} 
                alt={product.name}
                onClick={() => onProductSelect(product)}
              />
              
              {product.discount > 0 && (
                <div className="discount-badge">
                  -{product.discount}%
                </div>
              )}
            </div>

            <div className="result-info">
              <h4 
                className="result-name"
                onClick={() => onProductSelect(product)}
              >
                {product.name}
              </h4>
              
              <div className="result-price">
                <span className="current-price">
                  <FaRupeeSign />
                  {product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="original-price">
                    <FaRupeeSign />
                    {product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>

              <div className="result-rating">
                {'⭐'.repeat(Math.floor(product.rating))} 
                <span>({product.reviewCount})</span>
              </div>

              {/* Match confidence for visual search */}
              {product.matchConfidence && (
                <div className="match-confidence">
                  {Math.round(product.matchConfidence * 100)}% match
                </div>
              )}

              <div className="result-actions">
                <button 
                  className="btn btn-primary"
                  onClick={() => onProductSelect(product)}
                >
                  <FaShoppingCart />
                  Quick Add
                </button>
                
                <button className="btn btn-secondary">
                  <FaHeart />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SearchResults
