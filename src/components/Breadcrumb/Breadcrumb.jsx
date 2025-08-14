import React from 'react'
import { Link } from 'react-router-dom'
import { FaHome, FaChevronRight } from 'react-icons/fa'
import './Breadcrumb.css'

const Breadcrumb = ({ category, subcategory }) => {
  return (
    <nav className="breadcrumb-wrapper">
      <ol className="breadcrumb">
        <li className="breadcrumb-item">
          <Link to="/" className="breadcrumb-link">
            <FaHome />
            <span>Home</span>
          </Link>
          <FaChevronRight className="breadcrumb-separator" />
        </li>
        
        <li className="breadcrumb-item">
          <Link to="/products" className="breadcrumb-link">
            Products
          </Link>
          {(category || subcategory) && <FaChevronRight className="breadcrumb-separator" />}
        </li>
        
        {category && (
          <li className="breadcrumb-item">
            <Link to={`/products/${category.slug}`} className="breadcrumb-link">
              {category.name}
            </Link>
            {subcategory && <FaChevronRight className="breadcrumb-separator" />}
          </li>
        )}
        
        {subcategory && (
          <li className="breadcrumb-item">
            <span className="breadcrumb-current">{subcategory}</span>
          </li>
        )}
      </ol>
    </nav>
  )
}

export default Breadcrumb
