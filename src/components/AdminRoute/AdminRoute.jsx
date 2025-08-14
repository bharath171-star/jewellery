import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { FaExclamationTriangle, FaSpinner } from 'react-icons/fa';
import './AdminRoute.css';

const AdminRoute = ({ children }) => {
  const { currentUser, loading } = useAuth();
  const location = useLocation();

  // Admin check - you can modify this logic based on your admin system
  const isAdmin = currentUser && (
    currentUser.email === 'admin@lumibella.com' || 
    currentUser.role === 'admin' ||
    currentUser.isAdmin === true
  );

  // Show loading state while auth is being determined
  if (loading) {
    return (
      <div className="admin-route-loading">
        <div className="loading-container">
          <div className="loading-spinner">
            <FaSpinner />
          </div>
          <h3>Verifying Admin Access</h3>
          <p>Please wait while we verify your permissions...</p>
        </div>
      </div>
    );
  }

  // If user is not authenticated at all, redirect to login
  if (!currentUser) {
    return (
      <Navigate 
        to="/login" 
        state={{ 
          from: location, 
          message: 'Please sign in to access the admin panel.' 
        }} 
        replace 
      />
    );
  }

  // If user is authenticated but not an admin, show access denied
  if (!isAdmin) {
    return (
      <div className="admin-route-denied">
        <div className="access-denied-container">
          <div className="denied-icon">
            <FaExclamationTriangle />
          </div>
          <h2>Access Denied</h2>
          <p>You don't have administrator privileges to access this area.</p>
          <div className="denied-details">
            <p><strong>Current User:</strong> {currentUser.email}</p>
            <p><strong>Required Role:</strong> Administrator</p>
          </div>
          <div className="denied-actions">
            <button 
              onClick={() => window.history.back()}
              className="btn-secondary"
            >
              Go Back
            </button>
            <button 
              onClick={() => window.location.href = '/'}
              className="btn-primary"
            >
              Go to Home
            </button>
          </div>
          <div className="contact-admin">
            <p>If you believe this is an error, please contact the system administrator.</p>
          </div>
        </div>
      </div>
    );
  }

  // User is authenticated and is an admin, render the protected content
  return (
    <div className="admin-route-wrapper">
      {/* Optional: Add admin header/indicator */}
      <div className="admin-indicator">
        <span className="admin-badge">Admin Panel</span>
        <span className="admin-user">Welcome, {currentUser.displayName || currentUser.email}</span>
      </div>
      {children}
    </div>
  );
};

export default AdminRoute;
