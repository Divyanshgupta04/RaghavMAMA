import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { ProductsData } from '../context/Context';
import { Loader2 } from 'lucide-react';

const PublicRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useContext(ProductsData);
  const location = useLocation();

  // Show loading spinner while authentication status is being checked
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto" />
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  // If already authenticated, redirect to home or the intended page
  if (isAuthenticated) {
    // Get the intended destination from state, or default to home
    const from = location.state?.from?.pathname || '/';
    return <Navigate to={from} replace />;
  }

  // If not authenticated, render the public route (signin, signup, etc.)
  return children;
};

export default PublicRoute;
