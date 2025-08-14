import React from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '@components/ProductCard/ProductCard'
import { getFeaturedProducts } from '@data/products'
import './FeaturedProducts.css'

const FeaturedProducts = () => {
  const featuredProducts = getFeaturedProducts()

  return (
    <section className="featured-products section">
      <div className="container">
        <div className="section-header">
          <h2>Featured Products</h2>
          <p>Handpicked jewelry pieces that showcase our finest craftsmanship</p>
        </div>
        
        <div className="products-grid">
          {featuredProducts.map((product, index) => (
            <ProductCard 
              key={product.id} 
              product={product}
              index={index}
            />
          ))}
        </div>
        
        <div className="section-footer">
          <Link to="/products" className="btn btn-primary">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  )
}

export default FeaturedProducts
