import React, { useContext } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ProductsData } from "../context/Context";

function HomePage() {
  const { isDarkMode } = useContext(ProductsData);
  
  return (
    <div className={`w-full min-h-screen relative transition-colors duration-500 ${
      isDarkMode ? 'bg-black' : 'bg-gray-50'
    }`}>
      {/* Dynamic Background */}
      <div className={`relative min-h-screen w-full transition-colors duration-500 ${
        isDarkMode ? 'bg-black' : 'bg-gray-50'
      }`}>
        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute bottom-28 left-6 sm:left-12 lg:left-24 transform -translate-y-1/2 text-left"
        >
          <p className={`text-base sm:text-lg md:text-xl font-light mb-2 transition-colors duration-300 ${
            isDarkMode ? 'text-gray-200' : 'text-gray-700'
          }`}>
            Welcome to
          </p>

          <h1 className={`text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-tight transition-colors duration-300 ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            SHIVALIK
          </h1>

          <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gradient">
            SERVICE HUB
          </h2>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
          className="absolute bottom-8 left-6 sm:left-12 lg:left-24 flex flex-row gap-3 sm:gap-4 font-bold text-sm sm:text-md"
        >
          <Link 
            to="/products"
            className="py-2 px-4 sm:py-3 sm:px-6 rounded-xl font-semibold btn-primary shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 inline-block"
          >
            Shop Now
          </Link>
          <button className={`py-2 px-4 sm:py-3 sm:px-6 bg-transparent rounded-xl font-semibold border-2 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 ${
            isDarkMode 
              ? 'border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white' 
              : 'border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white'
          }`}>
            Know More
          </button>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="px-3 sm:px-6 lg:px-8 py-4 sm:py-6 text-white">
        {/* You can add more cards or sections here */}
      </div>
    </div>
  );
}

export default HomePage;
