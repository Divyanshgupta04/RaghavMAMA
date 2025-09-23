import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { ProductsData } from '../context/Context';
import { ADMIN_ROUTES } from '../config/admin';

const AdminProtectedRoute = ({ children }) => {
  const { isAdminAuthenticated } = useContext(ProductsData);
  const location = useLocation();

  if (!isAdminAuthenticated) {
    return <Navigate to={ADMIN_ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  return children;
};

export default AdminProtectedRoute;
