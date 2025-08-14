import React from 'react'
import { FaChevronLeft, FaChevronRight, FaEllipsisH } from 'react-icons/fa'
import './Pagination.css'

const Pagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  totalProducts, 
  productsPerPage, 
  startIndex, 
  endIndex 
}) => {
  const getVisiblePages = () => {
    const delta = 2
    const range = []
    const rangeWithDots = []

    for (let i = Math.max(2, currentPage - delta); 
         i <= Math.min(totalPages - 1, currentPage + delta); 
         i++) {
      range.push(i)
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...')
    } else {
      rangeWithDots.push(1)
    }

    rangeWithDots.push(...range)

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages)
    } else {
      rangeWithDots.push(totalPages)
    }

    return rangeWithDots
  }

  if (totalPages <= 1) return null

  const visiblePages = getVisiblePages()

  return (
    <div className="pagination-wrapper">
      <div className="pagination-info">
        <span>Showing {startIndex} to {endIndex} of {totalProducts} products</span>
      </div>
      
      <nav className="pagination" role="navigation" aria-label="Pagination Navigation">
        <button
          className={`pagination-btn prev ${currentPage === 1 ? 'disabled' : ''}`}
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Go to previous page"
        >
          <FaChevronLeft />
          <span>Previous</span>
        </button>

        <ul className="pagination-list">
          {visiblePages.map((page, index) => (
            <li key={index} className="pagination-item">
              {page === '...' ? (
                <span className="pagination-ellipsis">
                  <FaEllipsisH />
                </span>
              ) : (
                <button
                  className={`pagination-number ${currentPage === page ? 'active' : ''}`}
                  onClick={() => onPageChange(page)}
                  aria-label={`Go to page ${page}`}
                  aria-current={currentPage === page ? 'page' : undefined}
                >
                  {page}
                </button>
              )}
            </li>
          ))}
        </ul>

        <button
          className={`pagination-btn next ${currentPage === totalPages ? 'disabled' : ''}`}
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Go to next page"
        >
          <span>Next</span>
          <FaChevronRight />
        </button>
      </nav>
    </div>
  )
}

export default Pagination
