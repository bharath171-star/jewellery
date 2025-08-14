import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const ProtectedRoute = ({ children, requireAuth = true, redirectTo = '/login' }) => {
  const { currentUser, loading } = useAuth();
  const location = useLocation();

  // Show loading state while auth is being determined
  if (loading) {
    return (
      <div className="protected-route-loading">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  // If authentication is required
  if (requireAuth) {
    // User is not authenticated, redirect to login
    if (!currentUser) {
      return <Navigate to={redirectTo} state={{ from: location }} replace />;
    }
    // User is authenticated, render children
    return children;
  } else {
    // If authentication is NOT required (for login/register pages)
    // User is already authenticated, redirect to specified route
    if (currentUser) {
      return <Navigate to={redirectTo} replace />;
    }
    // User is not authenticated, render children (login/register pages)
    return children;
  }
};

export default ProtectedRoute;
