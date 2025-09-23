import React, { createContext, useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { useMediaQuery } from "react-responsive";
import { useScroll, useTransform } from "framer-motion";
import axios from 'axios';
import { authAPI, productsAPI, categoriesAPI, adminAPI } from '../services/api-simple';

export const ProductsData = createContext();

// Simple error handler function
const handleApiError = (error) => {
  if (error.response) {
    return error.response.data?.message || 'Server error occurred';
  } else if (error.request) {
    return 'Network error - please check your connection';
  } else {
    return error.message || 'An unexpected error occurred';
  }
};

// Note: API configuration is handled in src/services/api.js

const Products = [
  {
    id: 1,
    title: "Pan Card",
    description: "Essential identity document for financial transactions",
    price: "200",
    src: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=300&fit=crop&crop=center",
  },
  {
    id: 2,
    title: "Aadhar Services",
    description: "Link and update Aadhar easily with secure processing",
    price: "150",
    src: "https://images.unsplash.com/photo-1589330273594-fade1ee91647?w=400&h=300&fit=crop&crop=center",
  },
  {
    id: 3,
    title: "Driving License",
    description: "Apply or renew your driving license hassle-free",
    price: "500",
    src: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop&crop=center",
  },
  {
    id: 4,
    title: "Library Membership",
    description: "Access thousands of books and academic journals",
    price: "300",
    src: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop&crop=center",
  },
  {
    id: 5,
    title: "E-Library Access",
    description: "Online access to premium e-books and resources",
    price: "250",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&crop=center",
  },
  {
    id: 6,
    title: "Health Insurance",
    description: "Comprehensive health coverage plans for you and family",
    price: "2000",
    src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop&crop=center",
  },
  {
    id: 7,
    title: "Car Insurance",
    description: "Protect your vehicle against damages and theft",
    price: "3500",
    src: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=300&fit=crop&crop=center",
  },
  {
    id: 8,
    title: "Life Insurance",
    description: "Secure your family's financial future with our plans",
    price: "5000",
    src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=300&fit=crop&crop=center",
  },
  {
    id: 9,
    title: "Travel Insurance",
    description: "Safe travel with comprehensive coverage worldwide",
    price: "1200",
    src: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop&crop=center",
  },
  {
    id: 10,
    title: "Partner Program",
    description: "Join our partner network and earn attractive rewards",
    price: "0",
    src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=300&fit=crop&crop=center",
  },
  {
    id: 11,
    title: "Business Partner",
    description: "Grow your business with our partnership opportunities",
    price: "0",
    src: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=400&h=300&fit=crop&crop=center",
  },
  {
    id: 12,
    title: "Digital Services",
    description: "Access online government and digital services easily",
    price: "100",
    src: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop&crop=center",
  },
];

export function Context({ children }) {
  // Product and UI state
  const [product, setProduct] = useState(Products);
  const [addCart, setAddCart] = useState([]);
  const [isScroll, setIsScroll] = useState(false);
  const [isOpen, setisOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true); // Default to dark mode

  // Authentication state
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Admin authentication state
  const [adminUser, setAdminUser] = useState(null);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminLoading, setAdminLoading] = useState(false);

  // Theme toggle function
  const toggleTheme = () => {
    setIsDarkMode(prevMode => {
      const newMode = !prevMode;
      localStorage.setItem('theme', newMode ? 'dark' : 'light');
      return newMode;
    });
  };

  // Authentication Functions
  const login = async (email, password) => {
    try {
      setIsLoading(true);
      setAuthError(null);
      
      const response = await authAPI.login({ email, password });
      const { token, user } = response.data;
      
      // Store token
      localStorage.setItem('token', token);
      
      // Update state
      setUser(user);
      setIsAuthenticated(true);
      
      toast.success('Login successful!');
      return { success: true, user };
    } catch (error) {
      const errorMessage = handleApiError(error);
      setAuthError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setIsLoading(true);
      setAuthError(null);
      
      const response = await authAPI.register(userData);
      
      // If registration is successful and includes token, log user in immediately
      if (response.data && response.data.token) {
        const { token, user } = response.data;
        localStorage.setItem('token', token);
        setUser(user);
        setIsAuthenticated(true);
        toast.success('Registration successful! You are now logged in.');
        return { success: true, user, autoLogin: true };
      } else {
        toast.success('Registration successful! Please check your email for verification.');
        return { success: true, data: response.data };
      }
    } catch (error) {
      const errorMessage = handleApiError(error);
      setAuthError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOTP = async (email, otp) => {
    try {
      setIsLoading(true);
      setAuthError(null);
      
      // Note: This would use authAPI.verifyEmail() when implemented
      // For now, keeping direct axios call since this endpoint may not be implemented yet
      const response = await axios.post('http://localhost:5000/api/auth/verify-email', { email, otp });
      const { token, user } = response.data.data;
      
      // Store token
      localStorage.setItem('token', token);
      
      // Update state
      setUser(user);
      setIsAuthenticated(true);
      
      toast.success('Email verified successfully!');
      return { success: true, user };
    } catch (error) {
      const errorMessage = handleApiError(error);
      setAuthError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const resendOTP = async (email) => {
    try {
      setIsLoading(true);
      setAuthError(null);
      
      // Note: This would use authAPI.resendOTP() when implemented
      await axios.post('http://localhost:5000/api/auth/resend-otp', { email });
      toast.success('OTP sent successfully!');
      return { success: true };
    } catch (error) {
      const errorMessage = handleApiError(error);
      setAuthError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      // Note: This would use authAPI.logout() when implemented
      await axios.post('http://localhost:5000/api/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear local state regardless of API response
      localStorage.removeItem('token');
      setUser(null);
      setIsAuthenticated(false);
      setAuthError(null);
      toast.success('Logged out successfully!');
    }
  };

  const forgotPassword = async (email) => {
    try {
      setIsLoading(true);
      setAuthError(null);
      
      // Note: This would use authAPI.forgotPassword() when implemented
      await axios.post('http://localhost:5000/api/auth/forgot-password', { email });
      toast.success('Password reset instructions sent to your email!');
      return { success: true };
    } catch (error) {
      const errorMessage = handleApiError(error);
      setAuthError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const resetPassword = async (email, otp, newPassword) => {
    try {
      setIsLoading(true);
      setAuthError(null);
      
      // Note: This would use authAPI.resetPassword() when implemented
      await axios.post('http://localhost:5000/api/auth/reset-password', { email, otp, newPassword });
      toast.success('Password reset successful! Please login with your new password.');
      return { success: true };
    } catch (error) {
      const errorMessage = handleApiError(error);
      setAuthError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const updateProfile = async (profileData) => {
    try {
      setIsLoading(true);
      setAuthError(null);
      
      const response = await authAPI.updateProfile(profileData);
      const updatedUser = response.data.user;
      
      setUser(updatedUser);
      toast.success('Profile updated successfully!');
      return { success: true, user: updatedUser };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to update profile';
      setAuthError(errorMessage);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setIsLoading(false);
        return;
      }
      
      const response = await authAPI.getProfile();
      const user = response.data.user;
      
      setUser(user);
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Auth check failed:', error);
      // Clear invalid token
      localStorage.removeItem('token');
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  // Admin Authentication Functions
  const adminLogin = async (email, password) => {
    try {
      setAdminLoading(true);
      
      const response = await adminAPI.login({ email, password });
      
      if (response.success) {
        // Store admin token and user data
        localStorage.setItem('adminToken', response.data.token);
        localStorage.setItem('adminUser', JSON.stringify(response.data.user));
        
        // Update state
        setAdminUser(response.data.user);
        setIsAdminAuthenticated(true);
        
        toast.success('Admin login successful!');
        return { success: true, admin: response.data.user };
      } else {
        const errorMessage = response.message || 'Admin login failed';
        toast.error(errorMessage);
        return { success: false, error: errorMessage };
      }
      
    } catch (error) {
      const errorMessage = handleApiError(error);
      toast.error(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setAdminLoading(false);
    }
  };

  const adminLogout = () => {
    // Clear admin tokens and state
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    setAdminUser(null);
    setIsAdminAuthenticated(false);
    toast.success('Admin logged out successfully!');
  };

  const checkAdminStatus = () => {
    try {
      const adminToken = localStorage.getItem('adminToken');
      const adminUser = localStorage.getItem('adminUser');
      
      if (adminToken && adminUser) {
        setAdminUser(JSON.parse(adminUser));
        setIsAdminAuthenticated(true);
      } else {
        setIsAdminAuthenticated(false);
        setAdminUser(null);
      }
    } catch (error) {
      console.error('Admin auth check failed:', error);
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUser');
      setIsAdminAuthenticated(false);
      setAdminUser(null);
    }
  };

  // Check authentication status on mount
  useEffect(() => {
    checkAuthStatus();
    checkAdminStatus();
  }, []);

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
    }
  }, []);

  const isDesktop = useMediaQuery({ minWidth: 1024 });
  const { scrollY } = useScroll();

  // Logo animation values
  const logoSize = useTransform(
    scrollY,
    [0, 200],
    isDesktop ? ["10vw", "5vw"] : ["16vw", "8vw"]
  );

  const logoY = useTransform(
    scrollY,
    [0, 200],
    isDesktop ? ["0vh", "-8vh"] : ["0vh", "-6vh"]
  );

  const logoX = useTransform(
    scrollY,
    [0, 200],
    ["0vw", isDesktop ? "0vw" : "-18vw"]
  );

  // Scroll state
  useEffect(() => {
    const handleScroll = () => setIsScroll(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dropdown animation
  const dropdownVariants = {
    hidden: { opacity: 0, y: -10, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.25 } },
    exit: { opacity: 0, y: -10, scale: 0.95, transition: { duration: 0.2 } },
  };

  // Search animation
  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  };

  const inputVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1, duration: 0.3 },
    }),
  };

  // Add to cart handler
  const HandleClickAdd = (productData) => {
    let addData;
    
    // Handle both direct product object and ID-based lookup
    if (typeof productData === 'object' && productData !== null) {
      addData = productData;
    } else {
      // Legacy support - find by ID
      addData = product.find((item) => item.id === productData);
    }
    
    if (addData) {
      const itemId = addData.id || addData._id;
      
      // Check if item already exists in cart
      const existingItem = addCart.find(item => (item.id || item._id) === itemId);
      
      if (existingItem) {
        // If exists, increase quantity
        const updatedCart = addCart.map(item => {
          const currentId = item.id || item._id;
          return currentId === itemId
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item;
        });
        setAddCart(updatedCart);
        toast.success("Item quantity increased");
      } else {
        // If new item, add with quantity 1
        setAddCart([...addCart, { ...addData, id: itemId, quantity: 1 }]);
        toast.success("Added to Cart");
      }
    }
  };
  
  // Remove from cart
  const removeFromCart = (id) => {
    const updatedCart = addCart.filter(item => item.id !== id);
    setAddCart(updatedCart);
    toast.success("Removed from Cart");
  };
  
  // Update quantity in cart
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(id);
      return;
    }
    
    const updatedCart = addCart.map(item => 
      item.id === id 
        ? { ...item, quantity: newQuantity }
        : item
    );
    setAddCart(updatedCart);
  };
  
  // Get cart total
  const getCartTotal = () => {
    return addCart.reduce((total, item) => {
      return total + (parseFloat(item.price) * (item.quantity || 1));
    }, 0);
  };
  
  // Get cart items count
  const getCartItemsCount = () => {
    return addCart.reduce((count, item) => count + (item.quantity || 1), 0);
  };

  const Value = {
    // Product & Cart
    product,
    HandleClickAdd,
    addCart,
    removeFromCart,
    updateQuantity,
    getCartTotal,
    getCartItemsCount,
    
    // UI State
    isScroll,
    logoSize,
    logoY,
    logoX,
    isOpen,
    setisOpen,
    isSearchOpen,
    setIsSearchOpen,
    profileOpen,
    setProfileOpen,
    isDarkMode,
    toggleTheme,
    
    // Animations
    dropdownVariants,
    overlayVariants,
    inputVariants,
    listItemVariants,
    
    // Authentication
    user,
    isAuthenticated,
    isLoading,
    authError,
    setAuthError,
    login,
    register,
    verifyOTP,
    resendOTP,
    logout,
    forgotPassword,
    resetPassword,
    updateProfile,
    checkAuthStatus,
    
    // Admin Authentication
    adminUser,
    isAdminAuthenticated,
    adminLoading,
    adminLogin,
    adminLogout,
    checkAdminStatus,
  };

  return (
    <ProductsData.Provider value={Value}>{children}</ProductsData.Provider>
  );
}

export default Context;
