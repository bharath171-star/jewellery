import React from 'react'
import { FaTimes, FaCheck } from 'react-icons/fa'
import './ProductFilters.css'

const ProductFilters = ({ 
  filters, 
  onFilterChange, 
  onClearFilters, 
  category, 
  totalProducts,
  priceRanges,
  occasions,
  materials,
  colors 
}) => {

  const handlePriceRangeChange = (range) => {
    const isSelected = filters.priceRange.some(r => r.value === range.value)
    if (isSelected) {
      onFilterChange({
        priceRange: filters.priceRange.filter(r => r.value !== range.value)
      })
    } else {
      onFilterChange({
        priceRange: [...filters.priceRange, range]
      })
    }
  }

  const handleMaterialChange = (material) => {
    const isSelected = filters.materials.includes(material)
    if (isSelected) {
      onFilterChange({
        materials: filters.materials.filter(m => m !== material)
      })
    } else {
      onFilterChange({
        materials: [...filters.materials, material]
      })
    }
  }

  const handleOccasionChange = (occasion) => {
    const isSelected = filters.occasions.includes(occasion)
    if (isSelected) {
      onFilterChange({
        occasions: filters.occasions.filter(o => o !== occasion)
      })
    } else {
      onFilterChange({
        occasions: [...filters.occasions, occasion]
      })
    }
  }

  const handleColorChange = (color) => {
    const isSelected = filters.colors.includes(color)
    if (isSelected) {
      onFilterChange({
        colors: filters.colors.filter(c => c !== color)
      })
    } else {
      onFilterChange({
        colors: [...filters.colors, color]
      })
    }
  }

  return (
    <div className="product-filters">
      <div className="filter-header">
        <h3>Filters</h3>
        <button className="clear-filters-btn" onClick={onClearFilters}>
          Clear All
        </button>
      </div>

      {/* Price Range Filter */}
      <div className="filter-group">
        <h4 className="filter-title">Price Range</h4>
        <div className="filter-options">
          {priceRanges.map(range => (
            <label key={range.value} className="filter-option">
              <input
                type="checkbox"
                checked={filters.priceRange.some(r => r.value === range.value)}
                onChange={() => handlePriceRangeChange(range)}
              />
              <span className="checkbox-custom">
                <FaCheck className="check-icon" />
              </span>
              <span className="option-label">{range.label}</span>
              <span className="option-count">({range.count || 0})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Materials Filter */}
      <div className="filter-group">
        <h4 className="filter-title">Materials</h4>
        <div className="filter-options">
          {materials.map(material => (
            <label key={material.value} className="filter-option">
              <input
                type="checkbox"
                checked={filters.materials.includes(material.value)}
                onChange={() => handleMaterialChange(material.value)}
              />
              <span className="checkbox-custom">
                <FaCheck className="check-icon" />
              </span>
              <span className="option-label">{material.label}</span>
              <span className="option-count">({material.count || 0})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Occasions Filter */}
      <div className="filter-group">
        <h4 className="filter-title">Occasions</h4>
        <div className="filter-options">
          {occasions.map(occasion => (
            <label key={occasion.value} className="filter-option">
              <input
                type="checkbox"
                checked={filters.occasions.includes(occasion.value)}
                onChange={() => handleOccasionChange(occasion.value)}
              />
              <span className="checkbox-custom">
                <FaCheck className="check-icon" />
              </span>
              <span className="option-label">{occasion.label}</span>
              <span className="option-count">({occasion.count || 0})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Colors Filter */}
      <div className="filter-group">
        <h4 className="filter-title">Colors</h4>
        <div className="color-options">
          {colors.map(color => (
            <button
              key={color.value}
              className={`color-option ${filters.colors.includes(color.value) ? 'selected' : ''}`}
              style={{ backgroundColor: color.hex }}
              onClick={() => handleColorChange(color.value)}
              title={color.label}
            >
              {filters.colors.includes(color.value) && <FaCheck className="color-check" />}
            </button>
          ))}
        </div>
      </div>

      {/* Rating Filter */}
      <div className="filter-group">
        <h4 className="filter-title">Minimum Rating</h4>
        <div className="rating-options">
          {[4, 3, 2, 1].map(rating => (
            <label key={rating} className="filter-option rating-option">
              <input
                type="radio"
                name="minRating"
                checked={filters.minRating === rating}
                onChange={() => onFilterChange({ minRating: rating })}
              />
              <span className="radio-custom"></span>
              <span className="rating-stars">
                {'★'.repeat(rating)}{'☆'.repeat(5-rating)}
              </span>
              <span className="rating-text">& up</span>
            </label>
          ))}
        </div>
      </div>

      {/* Additional Filters */}
      <div className="filter-group">
        <h4 className="filter-title">Additional</h4>
        <div className="filter-options">
          <label className="filter-option">
            <input
              type="checkbox"
              checked={filters.inStockOnly}
              onChange={(e) => onFilterChange({ inStockOnly: e.target.checked })}
            />
            <span className="checkbox-custom">
              <FaCheck className="check-icon" />
            </span>
            <span className="option-label">In Stock Only</span>
          </label>
          
          <label className="filter-option">
            <input
              type="checkbox"
              checked={filters.onSale}
              onChange={(e) => onFilterChange({ onSale: e.target.checked })}
            />
            <span className="checkbox-custom">
              <FaCheck className="check-icon" />
            </span>
            <span className="option-label">On Sale</span>
          </label>
        </div>
      </div>
    </div>
  )
}

export default ProductFilters
