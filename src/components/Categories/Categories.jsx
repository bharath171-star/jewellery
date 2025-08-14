import React from 'react'
import { Link } from 'react-router-dom'
import { categories } from '@data/products'
import './Categories.css'

const Categories = () => {
  return (
    <section className="categories section">
      <div className="container">
        <div className="section-header">
          <h2>Shop by Category</h2>
          <p>Explore our diverse collection of traditional and contemporary jewelry</p>
        </div>
        
        <div className="categories-grid">
          {categories.map((category, index) => (
            <Link 
              key={category.id}
              to={`/products/${category.slug}`}
              className="category-card"
              style={{ '--delay': `${index * 0.1}s` }}
            >
              <div className="category-image">
                <img src={category.image} alt={category.name} />
                <div className="category-overlay">
                  <span className="category-count">{category.count} items</span>
                </div>
              </div>
              <div className="category-content">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories
