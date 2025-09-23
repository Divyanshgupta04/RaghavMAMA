import React, { useContext } from "react";
import { ProductsData } from "../context/Context";
import { motion } from "framer-motion";
import { ShoppingCart, Eye, Heart } from "lucide-react";

function BestSellingProduct() {
  const { product, HandleClickAdd, isDarkMode } = useContext(ProductsData);

  return (
    <div className={`px-3 mb-10 transition-colors duration-300 ${
      isDarkMode ? 'text-white' : 'text-gray-900'
    }`}>
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`text-3xl font-bold mb-6 text-center transition-colors duration-300 ${
          isDarkMode ? 'text-white' : 'text-gray-900'
        }`}
      >
        Our Bestsellers
      </motion.h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {product.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className={`relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ${
              isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50'
            }`}
          >
            {/* Image Section */}
            <div className="relative overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                />
              </div>
              
              {/* Hover overlay with icons */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors duration-200"
                >
                  <Eye size={20} className="text-gray-800" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors duration-200"
                >
                  <Heart size={20} className="text-gray-800" />
                </motion.button>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-4">
              <h3 className={`font-bold text-lg mb-2 line-clamp-1 transition-colors duration-300 ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>
                {item.title}
              </h3>
              
              <p className={`text-sm mb-3 line-clamp-2 transition-colors duration-300 ${
                isDarkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {item.description}
              </p>
              
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-gradient">
                  ₹{item.price}
                </span>
                <div className="flex items-center gap-1">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-xs">★</span>
                    ))}
                  </div>
                  <span className={`text-xs ml-1 transition-colors duration-300 ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    (4.5)
                  </span>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="space-y-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => HandleClickAdd(item.id)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-medium btn-primary"
                >
                  <ShoppingCart size={16} />
                  Add to Cart
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-2.5 px-4 rounded-lg font-medium border-2 transition-all duration-300 ${
                    isDarkMode 
                      ? 'border-gray-600 text-gray-300 hover:bg-gray-700 hover:border-gray-500'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-100 hover:border-gray-400'
                  }`}
                >
                  Buy Now
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default BestSellingProduct;
