import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  FaHeart, 
  FaShoppingCart, 
  FaShare, 
  FaStar, 
  FaStarHalfAlt,
  FaRegStar,
  FaChevronLeft,
  FaChevronRight,
  FaSearchPlus,
  FaExpand,
  FaTruck,
  FaShieldAlt,
  FaUndo,
  FaGift
} from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import ProductZoomViewer from '../../components/ProductZoomViewer/ProductZoomViewer';
import { products } from '../../data/products'; // Import products array directly
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { addToCart, addToWishlist, isInCart, isInWishlist, getCartItemQuantity } = useCart();

  // State management
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isZoomModalOpen, setIsZoomModalOpen] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [showAllImages, setShowAllImages] = useState(false);

  // Load product data
  useEffect(() => {
    const loadProduct = () => {
      setLoading(true);
      setError(null);

      try {
        // Find product by ID using the products array
        const productId = parseInt(id);
        const foundProduct = products.find(p => p.id === productId);

        if (!foundProduct) {
          setError('Product not found');
          setProduct(null);
          return;
        }

        setProduct(foundProduct);

        // Set default size if product has sizes
        if (foundProduct.sizes && foundProduct.sizes.length > 0) {
          setSelectedSize(foundProduct.sizes[0]);
        }

        // Load related products (same category, excluding current product)
        const related = products
          .filter(p => p.category === foundProduct.category && p.id !== foundProduct.id)
          .slice(0, 4);
        setRelatedProducts(related);

        // Generate mock reviews (in a real app, fetch from API)
        const mockReviews = generateMockReviews(foundProduct);
        setReviews(mockReviews);

      } catch (err) {
        console.error('Error loading product:', err);
        setError('Failed to load product details');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadProduct();
    }
  }, [id]);

  // Generate mock reviews
  const generateMockReviews = (product) => {
    const reviewTemplates = [
      { rating: 5, text: "Absolutely beautiful piece! The craftsmanship is exceptional and it looks even better in person.", author: "Priya S." },
      { rating: 4, text: "Lovely jewelry, good quality. Fast delivery and secure packaging.", author: "Ananya R." },
      { rating: 5, text: "Perfect for special occasions. The design is elegant and timeless.", author: "Meera K." },
      { rating: 4, text: "Great value for money. The material feels premium and the finish is excellent.", author: "Kavya M." }
    ];
    
    return reviewTemplates.slice(0, Math.min(reviewTemplates.length, product.reviewCount || 3));
  };

  // Handle add to cart
  const handleAddToCart = () => {
    if (!currentUser) {
      navigate('/login', { state: { from: `/product/${id}` } });
      return;
    }

    const productToAdd = {
      ...product,
      selectedSize,
      quantity
    };

    addToCart(productToAdd);
    
    // Show success feedback
    const button = document.querySelector('.add-to-cart-btn');
    if (button) {
      const originalText = button.textContent;
      button.textContent = 'Added to Cart!';
      button.style.background = '#27ae60';
      setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
      }, 2000);
    }
  };

  // Handle add to wishlist
  const handleAddToWishlist = () => {
    if (!currentUser) {
      navigate('/login', { state: { from: `/product/${id}` } });
      return;
    }

    addToWishlist(product);
  };

  // Handle image navigation
  const nextImage = () => {
    if (product?.images && product.images.length > 1) {
      setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
    }
  };

  const prevImage = () => {
    if (product?.images && product.images.length > 1) {
      setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
    }
  };

  // Render star rating
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} className="star filled" />);
    }

    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className="star half" />);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaRegStar key={`empty-${i}`} className="star empty" />);
    }

    return stars;
  };

  // Handle share
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `Check out this beautiful jewelry from LumiBella`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Product link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="product-detail-loading">
        <div className="loading-spinner"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-detail-error">
        <h2>Product Not Found</h2>
        <p>The product you're looking for doesn't exist or has been removed.</p>
        <Link to="/products" className="btn-primary">
          Browse All Products
        </Link>
      </div>
    );
  }

  const currentImages = product.images || [product.image];
  const currentImage = currentImages[currentImageIndex];
  const isInCartAlready = isInCart(product.id);
  const isInWishlistAlready = isInWishlist(product.id);
  const cartQuantity = getCartItemQuantity(product.id);

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/products">Products</Link>
          <span>/</span>
          <Link to={`/products/${product.category}`}>{product.category}</Link>
          <span>/</span>
          <span className="current">{product.name}</span>
        </nav>

        {/* Product Detail Content */}
        <div className="product-detail-content">
          {/* Product Images */}
          <div className="product-images">
            <div className="main-image-container">
              <img 
                src={currentImage} 
                alt={product.name}
                className="main-image"
                onClick={() => setIsZoomModalOpen(true)}
              />
              
              {product.discount && (
                <span className="discount-badge">-{product.discount}% OFF</span>
              )}

              {currentImages.length > 1 && (
                <>
                  <button className="image-nav prev" onClick={prevImage}>
                    <FaChevronLeft />
                  </button>
                  <button className="image-nav next" onClick={nextImage}>
                    <FaChevronRight />
                  </button>
                </>
              )}

              <div className="image-actions">
                <button 
                  className="zoom-btn"
                  onClick={() => setIsZoomModalOpen(true)}
                  title="Zoom Image"
                >
                  <FaSearchPlus />
                </button>
                <button 
                  className="fullscreen-btn"
                  onClick={() => setIsZoomModalOpen(true)}
                  title="View Full Screen"
                >
                  <FaExpand />
                </button>
              </div>
            </div>

            {/* Thumbnail Images */}
            {currentImages.length > 1 && (
              <div className="thumbnail-images">
                {currentImages.slice(0, showAllImages ? undefined : 4).map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                    onClick={() => setCurrentImageIndex(index)}
                  />
                ))}
                {currentImages.length > 4 && !showAllImages && (
                  <button 
                    className="show-more-images"
                    onClick={() => setShowAllImages(true)}
                  >
                    +{currentImages.length - 4} more
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="product-info">
            <div className="product-header">
              <h1 className="product-title">{product.name}</h1>
              <button className="share-btn" onClick={handleShare}>
                <FaShare />
              </button>
            </div>

            {/* Rating */}
            <div className="product-rating">
              <div className="stars">
                {renderStars(product.rating || 4.5)}
              </div>
              <span className="rating-text">
                {product.rating || 4.5} ({product.reviewCount || reviews.length} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="product-price">
              <span className="current-price">₹{product.price?.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="original-price">₹{product.originalPrice.toLocaleString()}</span>
              )}
              {product.discount && (
                <span className="savings">You save ₹{(product.originalPrice - product.price).toLocaleString()}</span>
              )}
            </div>

            {/* Product Details */}
            <div className="product-details">
              <div className="detail-item">
                <span className="label">Material:</span>
                <span className="value">{product.material}</span>
              </div>
              <div className="detail-item">
                <span className="label">Occasion:</span>
                <span className="value">{product.occasion}</span>
              </div>
              {product.color && (
                <div className="detail-item">
                  <span className="label">Color:</span>
                  <span className="value">{product.color}</span>
                </div>
              )}
            </div>

            {/* Size Selection */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="size-selection">
                <label>Size:</label>
                <div className="size-options">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="quantity-selection">
              <label>Quantity:</label>
              <div className="quantity-controls">
                <button 
                  className="qty-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="quantity-display">{quantity}</span>
                <button 
                  className="qty-btn"
                  onClick={() => setQuantity(quantity + 1)}
                  disabled={quantity >= 10}
                >
                  +
                </button>
              </div>
              {cartQuantity > 0 && (
                <span className="cart-quantity">({cartQuantity} in cart)</span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button 
                className={`add-to-cart-btn ${isInCartAlready ? 'in-cart' : ''}`}
                onClick={handleAddToCart}
              >
                <FaShoppingCart />
                {isInCartAlready ? 'Update Cart' : 'Add to Cart'}
              </button>
              
              <button 
                className={`wishlist-btn ${isInWishlistAlready ? 'in-wishlist' : ''}`}
                onClick={handleAddToWishlist}
              >
                <FaHeart />
                {isInWishlistAlready ? 'In Wishlist' : 'Add to Wishlist'}
              </button>
            </div>

            {/* Product Features */}
            <div className="product-features">
              <div className="feature">
                <FaTruck className="feature-icon" />
                <div>
                  <h4>Free Shipping</h4>
                  <p>On orders above ₹2,000</p>
                </div>
              </div>
              
              <div className="feature">
                <FaShieldAlt className="feature-icon" />
                <div>
                  <h4>Certified Quality</h4>
                  <p>100% authentic jewelry</p>
                </div>
              </div>
              
              <div className="feature">
                <FaUndo className="feature-icon" />
                <div>
                  <h4>Easy Returns</h4>
                  <p>30-day return policy</p>
                </div>
              </div>
              
              <div className="feature">
                <FaGift className="feature-icon" />
                <div>
                  <h4>Gift Wrapping</h4>
                  <p>Complimentary packaging</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="product-tabs">
          <div className="tab-headers">
            <button 
              className={`tab-header ${activeTab === 'description' ? 'active' : ''}`}
              onClick={() => setActiveTab('description')}
            >
              Description
            </button>
            <button 
              className={`tab-header ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews ({reviews.length})
            </button>
            <button 
              className={`tab-header ${activeTab === 'care' ? 'active' : ''}`}
              onClick={() => setActiveTab('care')}
            >
              Care Instructions
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'description' && (
              <div className="description-content">
                <p>{product.description}</p>
                <h4>Product Highlights:</h4>
                <ul>
                  <li>Premium {product.material} construction</li>
                  <li>Perfect for {product.occasion} occasions</li>
                  <li>Handcrafted with attention to detail</li>
                  <li>Comes with authenticity certificate</li>
                  <li>Gift-ready packaging included</li>
                </ul>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="reviews-content">
                {reviews.length > 0 ? (
                  reviews.map((review, index) => (
                    <div key={index} className="review-item">
                      <div className="review-header">
                        <div className="stars">
                          {renderStars(review.rating)}
                        </div>
                        <span className="reviewer-name">{review.author}</span>
                      </div>
                      <p className="review-text">{review.text}</p>
                    </div>
                  ))
                ) : (
                  <p>No reviews yet. Be the first to review this product!</p>
                )}
              </div>
            )}

            {activeTab === 'care' && (
              <div className="care-content">
                <h4>Jewelry Care Instructions:</h4>
                <ul>
                  <li>Store in a clean, dry place away from sunlight</li>
                  <li>Avoid contact with perfumes, lotions, and chemicals</li>
                  <li>Clean gently with a soft cloth after each use</li>
                  <li>Keep pieces separate to prevent scratching</li>
                  <li>Professional cleaning recommended annually</li>
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="related-products">
            <h2>You May Also Like</h2>
            <div className="related-products-grid">
              {relatedProducts.map(relatedProduct => (
                <Link 
                  key={relatedProduct.id} 
                  to={`/product/${relatedProduct.id}`}
                  className="related-product-card"
                >
                  <img src={relatedProduct.image} alt={relatedProduct.name} />
                  <h4>{relatedProduct.name}</h4>
                  <span className="price">₹{relatedProduct.price?.toLocaleString()}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Zoom Modal */}
      <ProductZoomViewer 
        product={product}
        isOpen={isZoomModalOpen}
        onClose={() => setIsZoomModalOpen(false)}
      />
    </div>
  );
};

export default ProductDetail;
