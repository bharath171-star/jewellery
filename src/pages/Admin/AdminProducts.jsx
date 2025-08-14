import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaEye,
  FaSearch,
  FaFilter,
  FaImage,
  FaRupeeSign,
  FaBox,
  FaExclamationTriangle,
  FaCheck,
  FaTimes
} from 'react-icons/fa';
import './AdminProducts.css';

const AdminProducts = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: '',
    image: ''
  });

  // Mock admin check
  const isAdmin = currentUser?.email === 'admin@lumibella.com' || currentUser?.role === 'admin';

  // Mock products data
  const mockProducts = [
    {
      id: 1,
      name: 'Diamond Solitaire Ring',
      description: 'Elegant diamond solitaire ring with 18k gold band',
      price: 12500,
      category: 'Rings',
      stock: 15,
      image: '/api/placeholder/150/150',
      status: 'active',
      createdAt: '2024-01-15'
    },
    {
      id: 2,
      name: 'Gold Chain Necklace',
      description: 'Classic gold chain necklace perfect for daily wear',
      price: 3250,
      category: 'Necklaces',
      stock: 8,
      image: '/api/placeholder/150/150',
      status: 'active',
      createdAt: '2024-01-10'
    },
    {
      id: 3,
      name: 'Pearl Earrings',
      description: 'Beautiful pearl earrings with silver setting',
      price: 4500,
      category: 'Earrings',
      stock: 2,
      image: '/api/placeholder/150/150',
      status: 'low_stock',
      createdAt: '2024-01-08'
    },
    {
      id: 4,
      name: 'Emerald Pendant Set',
      description: 'Stunning emerald pendant with matching earrings',
      price: 18500,
      category: 'Sets',
      stock: 5,
      image: '/api/placeholder/150/150',
      status: 'active',
      createdAt: '2024-01-05'
    },
    {
      id: 5,
      name: 'Silver Bracelet',
      description: 'Delicate silver bracelet with intricate design',
      price: 3600,
      category: 'Bracelets',
      stock: 0,
      image: '/api/placeholder/150/150',
      status: 'out_of_stock',
      createdAt: '2024-01-03'
    }
  ];

  const categories = ['Rings', 'Necklaces', 'Earrings', 'Sets', 'Bracelets'];

  // Load products
  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setProducts(mockProducts);
        setFilteredProducts(mockProducts);
      } catch (error) {
        console.error('Error loading products:', error);
      }
      setLoading(false);
    };

    if (isAdmin) {
      loadProducts();
    }
  }, [isAdmin]);

  // Filter products
  useEffect(() => {
    let filtered = products;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(product => product.category === categoryFilter);
    }

    // Stock filter
    if (stockFilter === 'in_stock') {
      filtered = filtered.filter(product => product.stock > 5);
    } else if (stockFilter === 'low_stock') {
      filtered = filtered.filter(product => product.stock > 0 && product.stock <= 5);
    } else if (stockFilter === 'out_of_stock') {
      filtered = filtered.filter(product => product.stock === 0);
    }

    setFilteredProducts(filtered);
  }, [products, searchTerm, categoryFilter, stockFilter]);

  // Handle add product
  const handleAddProduct = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const product = {
        ...newProduct,
        id: Date.now(),
        price: parseFloat(newProduct.price),
        stock: parseInt(newProduct.stock),
        status: parseInt(newProduct.stock) > 5 ? 'active' : parseInt(newProduct.stock) > 0 ? 'low_stock' : 'out_of_stock',
        createdAt: new Date().toISOString().split('T')[0]
      };

      setProducts([...products, product]);
      setNewProduct({ name: '', description: '', price: '', category: '', stock: '', image: '' });
      setShowAddModal(false);
    } catch (error) {
      console.error('Error adding product:', error);
    }
    setLoading(false);
  };

  // Handle edit product
  const handleEditProduct = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const updatedProducts = products.map(product =>
        product.id === selectedProduct.id
          ? {
              ...selectedProduct,
              price: parseFloat(selectedProduct.price),
              stock: parseInt(selectedProduct.stock),
              status: parseInt(selectedProduct.stock) > 5 ? 'active' : parseInt(selectedProduct.stock) > 0 ? 'low_stock' : 'out_of_stock'
            }
          : product
      );

      setProducts(updatedProducts);
      setSelectedProduct(null);
      setShowEditModal(false);
    } catch (error) {
      console.error('Error updating product:', error);
    }
    setLoading(false);
  };

  // Handle delete product
  const handleDeleteProduct = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));
        const updatedProducts = products.filter(product => product.id !== productId);
        setProducts(updatedProducts);
      } catch (error) {
        console.error('Error deleting product:', error);
      }
      setLoading(false);
    }
  };

  // Get status info
  const getStatusInfo = (status, stock) => {
    if (stock === 0) {
      return { color: '#e74c3c', text: 'Out of Stock', icon: FaTimes };
    } else if (stock <= 5) {
      return { color: '#f39c12', text: 'Low Stock', icon: FaExclamationTriangle };
    } else {
      return { color: '#27ae60', text: 'In Stock', icon: FaCheck };
    }
  };

  if (!currentUser) {
    return (
      <div className="admin-products">
        <div className="container">
          <div className="auth-required">
            <h2>Please Sign In</h2>
            <p>You need to be signed in to access the admin products page.</p>
            <button onClick={() => navigate('/login')} className="btn-primary">
              Sign In
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="admin-products">
        <div className="container">
          <div className="access-denied">
            <FaExclamationTriangle className="warning-icon" />
            <h2>Access Denied</h2>
            <p>You don't have permission to access the admin products page.</p>
            <button onClick={() => navigate('/')} className="btn-primary">
              Go Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-products">
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <div className="header-content">
            <h1>
              <FaBox />
              Product Management
            </h1>
            <p>Manage your jewelry products inventory</p>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="btn-primary add-btn"
          >
            <FaPlus />
            Add Product
          </button>
        </div>

        {/* Filters */}
        <div className="filters-section">
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-controls">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Stock Levels</option>
              <option value="in_stock">In Stock</option>
              <option value="low_stock">Low Stock</option>
              <option value="out_of_stock">Out of Stock</option>
            </select>
          </div>
        </div>

        {/* Products Table */}
        <div className="products-section">
          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Loading products...</p>
            </div>
          ) : (
            <div className="products-table-container">
              <table className="products-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="no-products">
                        No products found
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map(product => {
                      const statusInfo = getStatusInfo(product.status, product.stock);
                      const StatusIcon = statusInfo.icon;

                      return (
                        <tr key={product.id}>
                          <td>
                            <img 
                              src={product.image} 
                              alt={product.name}
                              className="product-image"
                              onError={(e) => {
                                e.target.src = '/api/placeholder/60/60';
                              }}
                            />
                          </td>
                          <td>
                            <div className="product-info">
                              <h4>{product.name}</h4>
                              <p>{product.description}</p>
                            </div>
                          </td>
                          <td>
                            <span className="category-badge">
                              {product.category}
                            </span>
                          </td>
                          <td>
                            <span className="price">
                              ₹{product.price.toLocaleString()}
                            </span>
                          </td>
                          <td>
                            <span className={`stock-count ${product.stock === 0 ? 'out' : product.stock <= 5 ? 'low' : 'good'}`}>
                              {product.stock}
                            </span>
                          </td>
                          <td>
                            <span 
                              className="status-badge"
                              style={{ color: statusInfo.color }}
                            >
                              <StatusIcon />
                              {statusInfo.text}
                            </span>
                          </td>
                          <td>
                            <div className="action-buttons">
                              <button
                                onClick={() => {
                                  setSelectedProduct(product);
                                  setShowEditModal(true);
                                }}
                                className="action-btn edit-btn"
                                title="Edit Product"
                              >
                                <FaEdit />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(product.id)}
                                className="action-btn delete-btn"
                                title="Delete Product"
                              >
                                <FaTrash />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Add Product Modal */}
        {showAddModal && (
          <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Add New Product</h2>
                <button onClick={() => setShowAddModal(false)} className="close-btn">
                  ×
                </button>
              </div>
              <form onSubmit={handleAddProduct} className="product-form">
                <div className="form-group">
                  <label>Product Name</label>
                  <input
                    type="text"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                    rows="3"
                    required
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Price (₹)</label>
                    <input
                      type="number"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Stock</label>
                    <input
                      type="number"
                      value={newProduct.stock}
                      onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Image URL</label>
                  <input
                    type="url"
                    value={newProduct.image}
                    onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
                <div className="modal-actions">
                  <button type="button" onClick={() => setShowAddModal(false)} className="btn-secondary">
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary" disabled={loading}>
                    {loading ? 'Adding...' : 'Add Product'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Edit Product Modal */}
        {showEditModal && selectedProduct && (
          <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Edit Product</h2>
                <button onClick={() => setShowEditModal(false)} className="close-btn">
                  ×
                </button>
              </div>
              <form onSubmit={handleEditProduct} className="product-form">
                <div className="form-group">
                  <label>Product Name</label>
                  <input
                    type="text"
                    value={selectedProduct.name}
                    onChange={(e) => setSelectedProduct({...selectedProduct, name: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={selectedProduct.description}
                    onChange={(e) => setSelectedProduct({...selectedProduct, description: e.target.value})}
                    rows="3"
                    required
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Price (₹)</label>
                    <input
                      type="number"
                      value={selectedProduct.price}
                      onChange={(e) => setSelectedProduct({...selectedProduct, price: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Stock</label>
                    <input
                      type="number"
                      value={selectedProduct.stock}
                      onChange={(e) => setSelectedProduct({...selectedProduct, stock: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={selectedProduct.category}
                    onChange={(e) => setSelectedProduct({...selectedProduct, category: e.target.value})}
                    required
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
                <div className="modal-actions">
                  <button type="button" onClick={() => setShowEditModal(false)} className="btn-secondary">
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary" disabled={loading}>
                    {loading ? 'Updating...' : 'Update Product'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminProducts;
