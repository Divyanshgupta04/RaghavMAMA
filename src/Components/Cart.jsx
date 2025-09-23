import React, { useContext } from "react";
import { ProductsData } from "../context/Context";
import { motion } from "framer-motion";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

function Cart() {
  const { 
    addCart, 
    removeFromCart, 
    updateQuantity, 
    getCartTotal, 
    getCartItemsCount,
    isDarkMode 
  } = useContext(ProductsData);
  
  return (
    <div className={`min-h-screen py-6 px-4 sm:px-8 md:px-16 lg:px-24 transition-colors duration-300 ${
      isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'
    }`}>
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-10">
        <div className="flex items-center gap-4">
          <Link 
            to="/products" 
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors duration-200 ${
              isDarkMode 
                ? 'text-gray-300 hover:text-white hover:bg-gray-800' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-white'
            }`}
          >
            <ArrowLeft size={20} />
            Continue Shopping
          </Link>
          <div className="h-6 w-px bg-gray-300"></div>
          <h1 className="text-2xl sm:text-3xl font-bold">Shopping Cart</h1>
        </div>
        
        <div className={`flex items-center gap-4 text-sm ${
          isDarkMode ? 'text-gray-300' : 'text-gray-600'
        }`}>
          <span>₹{getCartTotal().toFixed(2)}</span>
          <span>{getCartItemsCount()} {getCartItemsCount() === 1 ? 'item' : 'items'}</span>
        </div>
      </header>

      {/* Cart Content */}
      {addCart.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-center py-16 rounded-2xl ${
            isDarkMode ? 'bg-gray-800' : 'bg-white'
          } shadow-lg`}
        >
          <ShoppingBag size={80} className={`mx-auto mb-6 ${
            isDarkMode ? 'text-gray-600' : 'text-gray-400'
          }`} />
          <h2 className={`text-2xl font-bold mb-4 ${
            isDarkMode ? 'text-gray-200' : 'text-gray-800'
          }`}>
            Your cart is empty
          </h2>
          <p className={`mb-8 ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Looks like you haven't added any services to your cart yet.
          </p>
          <Link 
            to="/products" 
            className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-lg transition-colors duration-200"
          >
            Start Shopping
          </Link>
        </motion.div>
      ) : (
        <div className="space-y-6">
          {/* Cart Items */}
          <div className={`rounded-2xl overflow-hidden shadow-lg ${
            isDarkMode ? 'bg-gray-800' : 'bg-white'
          }`}>
            <div className={`px-6 py-4 border-b ${
              isDarkMode ? 'bg-gray-700 border-gray-600 text-gray-200' : 'bg-gray-50 border-gray-200 text-gray-800'
            }`}>
              <h2 className="text-lg font-semibold">Cart Items</h2>
            </div>
            
            <div className="divide-y divide-gray-200">
              {addCart.map((item, index) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-6 transition-colors duration-200 ${
                    isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    {/* Product Image */}
                    <div className="flex-shrink-0">
                      <img 
                        src={item.src} 
                        alt={item.title}
                        className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl shadow-md"
                      />
                    </div>
                    
                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className={`text-lg font-semibold mb-2 ${
                        isDarkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {item.title}
                      </h3>
                      <p className={`text-sm mb-3 ${
                        isDarkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {item.description}
                      </p>
                      <div className="text-xl font-bold text-gradient">
                        ₹{item.price}
                      </div>
                    </div>
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <div className={`flex items-center rounded-lg border ${
                        isDarkMode ? 'border-gray-600 bg-gray-700' : 'border-gray-300 bg-white'
                      }`}>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className={`p-2 hover:bg-gray-100 rounded-l-lg transition-colors duration-200 ${
                            isDarkMode ? 'hover:bg-gray-600 text-gray-300' : 'text-gray-600'
                          }`}
                        >
                          <Minus size={16} />
                        </button>
                        <span className={`px-4 py-2 min-w-[3rem] text-center font-semibold ${
                          isDarkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className={`p-2 hover:bg-gray-100 rounded-r-lg transition-colors duration-200 ${
                            isDarkMode ? 'hover:bg-gray-600 text-gray-300' : 'text-gray-600'
                          }`}
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      
                      {/* Remove Button */}
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors duration-200"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                    
                    {/* Item Total */}
                    <div className="text-right min-w-[100px]">
                      <div className={`text-lg font-bold ${
                        isDarkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        ₹{(parseFloat(item.price) * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Order Summary */}
          <div className={`rounded-2xl p-6 shadow-lg ${
            isDarkMode ? 'bg-gray-800' : 'bg-white'
          }`}>
            <h2 className={`text-xl font-bold mb-6 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Order Summary
            </h2>
            
            <div className="space-y-4">
              <div className={`flex justify-between py-2 border-b ${
                isDarkMode ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                  Subtotal
                </span>
                <span className={`font-semibold ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  ₹{getCartTotal().toFixed(2)}
                </span>
              </div>
              
              <div className={`flex justify-between py-2 border-b ${
                isDarkMode ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                  Shipping
                </span>
                <span className="text-green-600 font-medium">
                  Free
                </span>
              </div>
              
              <div className={`flex justify-between py-2 border-b ${
                isDarkMode ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                  Tax
                </span>
                <span className={`font-semibold ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  ₹{(getCartTotal() * 0.18).toFixed(2)}
                </span>
              </div>
              
              <div className="flex justify-between py-3 text-lg font-bold">
                <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>
                  Total
                </span>
                <span className="text-gradient">
                  ₹{(getCartTotal() + (getCartTotal() * 0.18)).toFixed(2)}
                </span>
              </div>
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full mt-6 btn-primary py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 shadow-lg"
            >
              Proceed to Checkout →
            </motion.button>
            
            <p className={`text-center text-sm mt-4 ${
              isDarkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Secure checkout powered by SSL encryption
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
