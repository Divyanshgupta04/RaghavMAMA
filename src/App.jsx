import React, { useContext, useEffect } from 'react';
import { ProductsData } from './context/Context';
import Navbar from './Components/Navbar';
import HomePage from './Components/HomePage';
import Hero from './Components/Hero';
import BestSellingProduct from './Components/BestSellingProduct';
import { motion } from 'framer-motion';
import { Routes, Route } from 'react-router-dom';
import Cart from './Components/Cart';
import CartDetail from './Components/CartDetail';
import NotFound from './Components/NotFound';
import Footer from './Components/Footer';
import About from './Components/About';
import Contact from './Components/Contact';
import Account from './Components/Account';
import Payment from './Components/Payment';
import Card from './Components/Card';
import Products from './Components/Products';

// Authentication Components
import SignIn from './Components/SignIn';
import SignUp from './Components/SignUp';
import OTPVerification from './Components/OTPVerification';
import ProductDetail from './Components/ProductDetail';

// Route Protection Components
import ProtectedRoute from './Components/ProtectedRoute';
import PublicRoute from './Components/PublicRoute';

// Admin Components
import AdminLogin from './Components/AdminLogin';
import AdminProtectedRoute from './Components/AdminProtectedRoute';
import AdminLayout from './Components/AdminLayout';
import AdminDashboard from './Components/AdminDashboard';
import AdminUsers from './Components/AdminUsers';
import AdminProducts from './Components/AdminProducts';
import { ADMIN_ROUTES } from './config/admin';

function App() {
  const { isDarkMode } = useContext(ProductsData);
  
  // Apply theme class to body element
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
    
    // Cleanup function
    return () => {
      document.body.classList.remove('dark');
    };
  }, [isDarkMode]);

  return (
    <div className={`min-h-screen flex flex-col transition-all duration-300 ${
      isDarkMode ? 'dark-gradient-bg' : 'light-gradient-bg'
    }`}>
      <Routes>
        {/* Admin Routes - Standalone */}
        <Route path={ADMIN_ROUTES.LOGIN} element={<AdminLogin />} />
        <Route 
          path={ADMIN_ROUTES.DASHBOARD} 
          element={
            <AdminProtectedRoute>
              <AdminLayout>
                <AdminDashboard />
              </AdminLayout>
            </AdminProtectedRoute>
          } 
        />
        <Route 
          path={ADMIN_ROUTES.USERS} 
          element={
            <AdminProtectedRoute>
              <AdminLayout>
                <AdminUsers />
              </AdminLayout>
            </AdminProtectedRoute>
          } 
        />
        <Route 
          path={ADMIN_ROUTES.PRODUCTS} 
          element={
            <AdminProtectedRoute>
              <AdminLayout>
                <AdminProducts />
              </AdminLayout>
            </AdminProtectedRoute>
          } 
        />
        
        {/* Regular Routes with Layout */}
        <Route path="/*" element={
          <>
            <Navbar />
            <div className="h-24 sm:h-28 md:h-36"></div>
            <main className="flex-1">
              <Routes>
                <Route path="/" element={
                  <>
                    <HomePage />
                    <Hero />
                    <BestSellingProduct />
                  </>
                } />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path='/about' element={<About/>} />
                <Route path='/contact' element={<Contact/>} />
                <Route path='/products' element={<Products/>} />
                <Route path="/signin" element={<PublicRoute><SignIn /></PublicRoute>} />
                <Route path="/signup" element={<PublicRoute><SignUp /></PublicRoute>} />
                <Route path="/verify-otp" element={<PublicRoute><OTPVerification /></PublicRoute>} />
                <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
                <Route path='/cart-detail' element={<ProtectedRoute><CartDetail/></ProtectedRoute>} />
                <Route path='/account' element={<ProtectedRoute><Account/></ProtectedRoute>} />
                <Route path='/payment' element={<ProtectedRoute><Payment/></ProtectedRoute>} />
                <Route path='*' element={<NotFound/>} />
              </Routes>
            </main>
            <Footer />
          </>
        } />
      </Routes>
    </div>
  );
}

export default App;