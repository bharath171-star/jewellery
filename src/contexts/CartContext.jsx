import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

// Cart reducer for state management
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItem = state.items.find(item => 
        item.id === action.payload.id && 
        item.selectedSize === action.payload.selectedSize
      );
      
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id && item.selectedSize === action.payload.selectedSize
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          )
        };
      } else {
        return {
          ...state,
          items: [...state.items, { ...action.payload, addedAt: new Date() }]
        };
      }

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        items: state.items.filter(item => 
          !(item.id === action.payload.id && item.selectedSize === action.payload.selectedSize)
        )
      };

    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id && item.selectedSize === action.payload.selectedSize
            ? { ...item, quantity: Math.max(0, action.payload.quantity) }
            : item
        ).filter(item => item.quantity > 0)
      };

    case 'CLEAR_CART':
      return {
        ...state,
        items: []
      };

    case 'ADD_TO_WISHLIST':
      const existingWishlistItem = state.wishlist.find(item => item.id === action.payload.id);
      if (existingWishlistItem) {
        return state;
      }
      return {
        ...state,
        wishlist: [...state.wishlist, { ...action.payload, addedAt: new Date() }]
      };

    case 'REMOVE_FROM_WISHLIST':
      return {
        ...state,
        wishlist: state.wishlist.filter(item => item.id !== action.payload.id)
      };

    case 'LOAD_CART':
      return {
        ...state,
        items: action.payload.items || [],
        wishlist: action.payload.wishlist || []
      };

    default:
      return state;
  }
};

// Initial cart state
const initialCartState = {
  items: [],
  wishlist: []
};

export function CartProvider({ children }) {
  const [cartState, dispatch] = useReducer(cartReducer, initialCartState);
  const { currentUser } = useAuth();

  // Load cart from localStorage on component mount
  useEffect(() => {
    const savedCart = localStorage.getItem('lumibella_cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        dispatch({ type: 'LOAD_CART', payload: parsedCart });
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
        localStorage.removeItem('lumibella_cart');
      }
    }
  }, []);

  // Save cart to localStorage whenever cart state changes
  useEffect(() => {
    try {
      localStorage.setItem('lumibella_cart', JSON.stringify(cartState));
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
    }
  }, [cartState]);

  // Cart helper functions
  const addToCart = (product) => {
    dispatch({ 
      type: 'ADD_TO_CART', 
      payload: { 
        ...product, 
        quantity: product.quantity || 1,
        selectedSize: product.selectedSize || ''
      } 
    });
  };

  const removeFromCart = (productId, selectedSize = '') => {
    dispatch({ 
      type: 'REMOVE_FROM_CART', 
      payload: { id: productId, selectedSize } 
    });
  };

  const updateQuantity = (productId, quantity, selectedSize = '') => {
    dispatch({ 
      type: 'UPDATE_QUANTITY', 
      payload: { id: productId, quantity, selectedSize } 
    });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const addToWishlist = (product) => {
    dispatch({ type: 'ADD_TO_WISHLIST', payload: product });
  };

  const removeFromWishlist = (productId) => {
    dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: { id: productId } });
  };

  // Cart calculation functions
  const getCartTotal = () => {
    return cartState.items.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  };

  const getCartItemsCount = () => {
    return cartState.items.reduce((count, item) => count + item.quantity, 0);
  };

  const getCartItemQuantity = (productId, selectedSize = '') => {
    const item = cartState.items.find(item => 
      item.id === productId && item.selectedSize === selectedSize
    );
    return item ? item.quantity : 0;
  };

  const isInCart = (productId, selectedSize = '') => {
    return cartState.items.some(item => 
      item.id === productId && item.selectedSize === selectedSize
    );
  };

  const isInWishlist = (productId) => {
    return cartState.wishlist.some(item => item.id === productId);
  };

  const getShippingCost = () => {
    const total = getCartTotal();
    return total >= 2000 ? 0 : 100; // Free shipping above ₹2000
  };

  const getTaxAmount = () => {
    const subtotal = getCartTotal();
    return subtotal * 0.18; // 18% GST
  };

  const getFinalTotal = () => {
    return getCartTotal() + getShippingCost() + getTaxAmount();
  };

  const value = {
    // Cart state
    cartItems: cartState.items,
    wishlistItems: cartState.wishlist,
    
    // Cart actions
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    
    // Wishlist actions
    addToWishlist,
    removeFromWishlist,
    
    // Cart calculations
    getCartTotal,
    getCartItemsCount,
    getCartItemQuantity,
    getShippingCost,
    getTaxAmount,
    getFinalTotal,
    
    // Cart utilities
    isInCart,
    isInWishlist
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
