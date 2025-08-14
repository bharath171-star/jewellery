import React from 'react'
import { FaSortAmountDown } from 'react-icons/fa'
import './ProductSort.css'

const ProductSort = ({ sortBy, onSortChange, totalProducts, options }) => {
  return (
    <div className="product-sort">
      <div className="sort-info">
        <FaSortAmountDown className="sort-icon" />
        <span className="products-count">{totalProducts} Products</span>
      </div>
      
      <div className="sort-controls">
        <label htmlFor="sort-select">Sort by:</label>
        <select 
          id="sort-select"
          value={sortBy} 
          onChange={(e) => onSortChange(e.target.value)}
          className="sort-select"
        >
          {options.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default ProductSort
