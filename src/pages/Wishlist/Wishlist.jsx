import React from 'react'
import { Link } from 'react-router-dom'
import { FaTrash, FaShoppingCart, FaHeart } from 'react-icons/fa'
import { useCart } from '../../contexts/CartContext'
import './Wishlist.css'

const Wishlist = () => {
  const { 
    wishlistItems, 
    removeFromWishlist, 
    clearWishlist, 
    addToCart,
    isInCart
  } = useCart()

  const handleAddToCart = (product) => {
    addToCart(product)
  }

  const handleRemoveFromWishlist = (productId) => {
    removeFromWishlist(productId)
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-page">
        <div className="container">
          <div className="empty-wishlist">
            <FaHeart className="empty-wishlist-icon" />
            <h2>Your Wishlist is Empty</h2>
            <p>Save your favorite jewelry pieces here and they will appear in this list.</p>
            <Link to="/products" className="continue-shopping-btn">
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="wishlist-header">
          <h1>My Wishlist</h1>
          <button onClick={clearWishlist} className="clear-wishlist-btn">
            Clear Wishlist
          </button>
        </div>

        <div className="wishlist-grid">
          {wishlistItems.map((item) => (
            <div key={item.id} className="wishlist-item">
              <div className="item-image">
                <img src={item.image || item.images?.[0]} alt={item.name} />
              </div>
              
              <div className="item-details">
                <Link to={`/product/${item.id}`} className="item-name">
                  {item.name}
                </Link>
                <p className="item-price">₹{item.price?.toLocaleString()}</p>
                
                <div className="item-actions">
                  <button 
                    onClick={() => handleAddToCart(item)}
                    className={`add-to-cart-btn ${isInCart(item.id) ? 'in-cart' : ''}`}
                  >
                    <FaShoppingCart />
                    {isInCart(item.id) ? 'In Cart' : 'Add to Cart'}
                  </button>
                  
                  <button 
                    onClick={() => handleRemoveFromWishlist(item.id)}
                    className="remove-btn"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Wishlist
