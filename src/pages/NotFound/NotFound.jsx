import React from 'react'
import { Link } from 'react-router-dom'
import { FaHome, FaSearch } from 'react-icons/fa'
import './NotFound.css'

const NotFound = () => {
  return (
    <div className="not-found-page">
      <div className="container">
        <div className="not-found-content">
          <div className="error-code">404</div>
          <h1>Page Not Found</h1>
          <p>
            Sorry, the page you are looking for doesn't exist or has been moved.
          </p>
          <div className="not-found-actions">
            <Link to="/" className="btn btn-primary">
              <FaHome />
              Go Home
            </Link>
            <Link to="/products" className="btn btn-secondary">
              <FaSearch />
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFound
