import React, { useState, useContext } from 'react'
import { ProductsData } from '../context/Context'
import { motion } from 'framer-motion'
import Show from './Show'
import Partner from '../assets/Partner.jpg'
import Pan from '../assets/Pan.jpg'
import In from '../assets/Insurance.jpg'
import service from '../assets/service.jpg'
import Tax from '../assets/tax.jpg'
import land from '../assets/land.jpg'
import certi from '../assets/Car.jpg'
import li from '../assets/li.jpg'

function Hero() {
  const [hoveredItem, setHoveredItem] = useState(null)
  const { isDarkMode } = useContext(ProductsData)

  const handleMouseEnter = (item) => {
    setHoveredItem(item)
  }

  const handleMouseLeave = () => {
    setHoveredItem(null)
  }

  const categories = [
    { id: 'partner', name: 'Partner Program', image: Partner },
    { id: 'pan', name: 'Pan Card', image: Pan },
    { id: 'insurance', name: 'Insurance', image: In },
    { id: 'service', name: 'Service', image: service },
    { id: 'tax', name: 'Tax', image: Tax },
    { id: 'land', name: 'Land Record', image: land },
    { id: 'certificate', name: 'Certificate', image: certi },
    { id: 'library', name: 'Library', image: li }
  ]

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      isDarkMode ? 'bg-black' : 'bg-gray-50'
    }`}>
      <div className='flex flex-col py-8'>
        <motion.h1 
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-4xl font-bold ml-4 sm:ml-10 md:ml-16 mt-4 mb-8 text-gradient`}
        >
          Categories
        </motion.h1>
        
        {/* Modern Category Grid */}
        <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`relative group cursor-pointer rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 ${
                  isDarkMode ? 'bg-gray-800' : 'bg-white'
                }`}
                onMouseEnter={() => handleMouseEnter(category.id)}
                onMouseLeave={handleMouseLeave}
              >
                {/* Category Image */}
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className={`absolute inset-0 transition-opacity duration-300 ${
                    hoveredItem === category.id ? 'opacity-100' : 'opacity-0'
                  } bg-gradient-to-t from-black/70 via-transparent to-transparent`} />
                </div>
                
                {/* Category Name */}
                <div className={`absolute bottom-0 left-0 right-0 p-4 transform transition-all duration-300 ${
                  hoveredItem === category.id ? 'translate-y-0' : 'translate-y-2'
                }`}>
                  <h3 className={`font-bold text-sm md:text-base text-center transition-colors duration-300 ${
                    hoveredItem === category.id 
                      ? 'text-white' 
                      : (isDarkMode ? 'text-blue-400' : 'text-blue-600')
                  }`}>
                    {category.name}
                  </h3>
                </div>
                
                {/* Hover Effect Border */}
                <div className={`absolute inset-0 border-2 rounded-2xl transition-all duration-300 ${
                  hoveredItem === category.id 
                    ? (isDarkMode ? 'border-blue-400' : 'border-blue-600')
                    : 'border-transparent'
                }`} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      <Show/>
    </div>
  )
}

export default Hero
