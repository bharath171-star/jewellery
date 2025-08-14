import React, { useState, useEffect, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ProductCard from '../../components/ProductCard/ProductCard'
import ProductFilters from '../../components/ProductFilters/ProductFilters'
import ProductSort from '../../components/ProductSort/ProductSort'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import Pagination from '../../components/Pagination/Pagination'
import { 
  products, 
  categories, 
  filterProducts, 
  sortProducts,
  getProductsByCategory,
  priceRanges,
  occasions,
  materials,
  colors,
  sortOptions
} from '../../data/products'
import { 
  FaFilter, 
  FaTh, 
  FaList, 
  FaSearch, 
  FaTimes, 
  FaFire, 
  FaPercent, 
  FaGem,
  FaEye,
  FaHeart
} from 'react-icons/fa'
import './Products.css'

const Products = () => {
  const { category } = useParams()
  const navigate = useNavigate()

  // State management
  const [loading, setLoading] = useState(false)
  const [viewMode, setViewMode] = useState(localStorage.getItem('viewMode') || 'grid')
  const [showFilters, setShowFilters] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [productsPerPage] = useState(12)

  // Filter states
  const [filters, setFilters] = useState({
    category: category || '',
    subcategory: '',
    searchQuery: '',
    priceRange: [],
    materials: [],
    occasions: [],
    colors: [],
    inStockOnly: false,
    minRating: 0,
    onSale: false
  })

  const [sortBy, setSortBy] = useState('featured')

  // Get current category info
  const currentCategory = categories.find(cat => cat.slug === category)

  // Enhanced stats calculation with working buttons
  const { processedProducts, totalCount, saleCount, newCount } = useMemo(() => {
    let productsList = category ? getProductsByCategory(category) : products
    
    // Filter out products with IDs 1, 2, 3 as requested
    productsList = productsList.filter(product => ![1, 2, 3].includes(product.id))
    
    const filtered = filterProducts(productsList, filters)
    const sorted = sortProducts(filtered, sortBy)
    
    // Calculate working stats
    const saleProducts = productsList.filter(product => product.onSale || product.discount).length
    const newProducts = productsList.filter(product => product.isNew).length
    
    return { 
      processedProducts: sorted, 
      totalCount: filtered.length,
      saleCount: saleProducts,
      newCount: newProducts
    }
  }, [category, filters, sortBy])

  // Pagination calculations
  const indexOfLastProduct = currentPage * productsPerPage
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage
  const currentProducts = processedProducts.slice(indexOfFirstProduct, indexOfLastProduct)
  const totalPages = Math.ceil(processedProducts.length / productsPerPage)

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [filters, sortBy, category])

  // Reset filters when category changes
  useEffect(() => {
    setFilters(prev => ({
      ...prev,
      category: category || '',
      subcategory: ''
    }))
  }, [category])

  // Working button handlers for stats cards
  const handleStatsClick = (type) => {
    console.log(`${type} stat clicked`) // Debug log
    
    switch (type) {
      case 'products':
        // Show all products
        setFilters(prev => ({
          ...prev,
          onSale: false,
          searchQuery: ''
        }))
        setSortBy('featured')
        navigate('/products')
        break
        
      case 'sales':
        // Show only sale products
        setFilters(prev => ({
          ...prev,
          onSale: true,
          searchQuery: ''
        }))
        setSortBy('discount')
        console.log('Filtering for sale products')
        break
        
      case 'new':
        // Show only new arrivals
        setFilters(prev => ({
          ...prev,
          onSale: false,
          searchQuery: ''
        }))
        setSortBy('newest')
        console.log('Filtering for new products')
        break
        
      default:
        break
    }
    
    setCurrentPage(1)
  }

  // Filter change handler
  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
    setCurrentPage(1)
  }

  // Sort change handler
  const handleSortChange = (newSort) => {
    setSortBy(newSort)
    setCurrentPage(1)
  }

  // Page change handler
  const handlePageChange = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // View mode change handler
  const handleViewModeChange = (mode) => {
    setViewMode(mode)
    localStorage.setItem('viewMode', mode)
  }

  // Clear all filters
  const clearAllFilters = () => {
    setFilters({
      category: category || '',
      subcategory: '',
      searchQuery: '',
      priceRange: [],
      materials: [],
      occasions: [],
      colors: [],
      inStockOnly: false,
      minRating: 0,
      onSale: false
    })
    setSortBy('featured')
    setCurrentPage(1)
  }

  // Check if filters are active
  const hasActiveFilters = () => {
    return filters.searchQuery || 
           filters.subcategory ||
           filters.priceRange.length > 0 ||
           filters.materials.length > 0 ||
           filters.occasions.length > 0 ||
           filters.colors.length > 0 ||
           filters.inStockOnly ||
           filters.minRating > 0 ||
           filters.onSale
  }

  return (
    <div className="products-page">
      <div className="container">
        {/* Clean, Simple Breadcrumb - No Extra Elements */}
        <Breadcrumb category={currentCategory} subcategory={filters.subcategory} />

        {/* Cleaned Hero Section with Working Stats */}
        <div className="products-hero-clean">
          <div className="hero-content-clean">
            <h1 className="hero-title-clean">
              {currentCategory ? currentCategory.name : 'Exquisite Jewelry Collection'}
              {filters.searchQuery && <span className="search-highlight"> - "{filters.searchQuery}"</span>}
            </h1>
            <p className="hero-subtitle-clean">
              Discover handcrafted pieces that celebrate your unique style
            </p>
            
            {/* Working Stats Cards with Click Handlers */}
            <div className="stats-cards-clean">
              <div 
                className="stat-card-clean clickable" 
                onClick={() => handleStatsClick('products')}
                title="View All Products"
              >
                <FaGem className="stat-icon" />
                <div className="stat-info">
                  <span className="stat-number">{totalCount}</span>
                  <span className="stat-label">Products</span>
                </div>
              </div>
              
              <div 
                className={`stat-card-clean sale-card clickable ${filters.onSale ? 'active' : ''}`}
                onClick={() => handleStatsClick('sales')}
                title="View Sale Items"
              >
                <FaPercent className="stat-icon" />
                <div className="stat-info">
                  <span className="stat-number">{saleCount}</span>
                  <span className="stat-label">On Sale</span>
                </div>
              </div>
              
              <div 
                className={`stat-card-clean new-card clickable ${sortBy === 'newest' ? 'active' : ''}`}
                onClick={() => handleStatsClick('new')}
                title="View New Arrivals"
              >
                <FaFire className="stat-icon" />
                <div className="stat-info">
                  <span className="stat-number">{newCount}</span>
                  <span className="stat-label">New Arrivals</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modern Controls Section */}
        <div className="products-controls">
          <div className="controls-left">
            <div className="search-section">
              <div className="search-input-wrapper">
                <FaSearch className="search-icon" />
                <input
                  type="text"
                  placeholder="Search jewelry..."
                  value={filters.searchQuery}
                  onChange={(e) => handleFilterChange({ searchQuery: e.target.value })}
                  className="search-input"
                />
                {filters.searchQuery && (
                  <button 
                    className="clear-search"
                    onClick={() => handleFilterChange({ searchQuery: '' })}
                  >
                    <FaTimes />
                  </button>
                )}
              </div>
            </div>

            {/* Quick Filters */}
            <div className="quick-filters">
              <button 
                className={`quick-filter ${filters.onSale ? 'active' : ''}`}
                onClick={() => handleFilterChange({ onSale: !filters.onSale })}
              >
                <FaPercent />
                On Sale
              </button>
              
              <button 
                className={`quick-filter ${filters.inStockOnly ? 'active' : ''}`}
                onClick={() => handleFilterChange({ inStockOnly: !filters.inStockOnly })}
              >
                <FaEye />
                In Stock
              </button>
              
              <button 
                className={`quick-filter ${filters.minRating >= 4 ? 'active' : ''}`}
                onClick={() => handleFilterChange({ minRating: filters.minRating >= 4 ? 0 : 4 })}
              >
                ⭐
                Top Rated
              </button>
            </div>
          </div>

          <div className="controls-right">
            {/* View Mode Toggle */}
            <div className="view-toggle-group">
              <button 
                className={`view-toggle ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => handleViewModeChange('grid')}
                title="Grid View"
              >
                <FaTh />
              </button>
              <button 
                className={`view-toggle ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => handleViewModeChange('list')}
                title="List View"
              >
                <FaList />
              </button>
            </div>
            
            {/* Mobile Filter Toggle */}
            <button 
              className="filter-toggle mobile-only"
              onClick={() => setShowFilters(!showFilters)}
            >
              <FaFilter />
              Filters
              {hasActiveFilters() && <span className="filter-count">{Object.values(filters).filter(Boolean).length}</span>}
            </button>
          </div>
        </div>

        {/* Active Filters Display */}
        {hasActiveFilters() && (
          <div className="active-filters">
            <span className="filters-label">Active Filters:</span>
            <div className="filter-tags">
              {filters.searchQuery && (
                <span className="filter-tag">
                  Search: "{filters.searchQuery}"
                  <button onClick={() => handleFilterChange({ searchQuery: '' })}>
                    <FaTimes />
                  </button>
                </span>
              )}
              
              {filters.onSale && (
                <span className="filter-tag sale-tag">
                  On Sale
                  <button onClick={() => handleFilterChange({ onSale: false })}>
                    <FaTimes />
                  </button>
                </span>
              )}
              
              {filters.materials.map(material => (
                <span key={material} className="filter-tag">
                  {material}
                  <button onClick={() => handleFilterChange({ 
                    materials: filters.materials.filter(m => m !== material) 
                  })}>
                    <FaTimes />
                  </button>
                </span>
              ))}
              
              <button className="clear-all-btn" onClick={clearAllFilters}>
                Clear All
              </button>
            </div>
          </div>
        )}

        {/* Sort Bar */}
        <div className="sort-bar">
          <ProductSort 
            sortBy={sortBy} 
            onSortChange={handleSortChange}
            totalProducts={totalCount}
            options={sortOptions}
          />
        </div>

        {/* Main Content */}
        <div className="products-content">
          {/* Enhanced Sidebar Filters */}
          <aside className={`filters-sidebar ${showFilters ? 'show' : ''}`}>
            <div className="filters-header">
              <h3>
                <FaFilter />
                Refine Your Search
              </h3>
              <button 
                className="close-filters mobile-only"
                onClick={() => setShowFilters(false)}
              >
                <FaTimes />
              </button>
            </div>
            <ProductFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={clearAllFilters}
              category={currentCategory}
              totalProducts={totalCount}
              priceRanges={priceRanges}
              occasions={occasions}
              materials={materials}
              colors={colors}
            />
          </aside>

          {/* Products Grid/List */}
          <main className="products-main">
            {loading ? (
              <div className="loading-spinner">
                <div className="spinner"></div>
                <p>Finding perfect pieces for you...</p>
              </div>
            ) : currentProducts.length === 0 ? (
              <div className="no-products">
                <div className="no-products-content">
                  <FaHeart className="no-products-icon" />
                  <h3>No jewelry found</h3>
                  <p>
                    {hasActiveFilters() 
                      ? "Try adjusting your filters to discover more beautiful pieces" 
                      : "We're curating new collections. Check back soon for stunning jewelry!"}
                  </p>
                  {hasActiveFilters() && (
                    <button className="btn btn-primary" onClick={clearAllFilters}>
                      <FaSearch />
                      Explore All Jewelry
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <>
                <div className={`products-grid ${viewMode}`}>
                  {currentProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={index}
                      viewMode={viewMode}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                    totalProducts={totalCount}
                    productsPerPage={productsPerPage}
                    startIndex={indexOfFirstProduct + 1}
                    endIndex={Math.min(indexOfLastProduct, totalCount)}
                  />
                )}
              </>
            )}
          </main>
        </div>
      </div>
      
      {/* Mobile Filters Overlay */}
      {showFilters && (
        <div 
          className="filters-overlay mobile-only"
          onClick={() => setShowFilters(false)}
        />
      )}
    </div>
  )
}

export default Products
