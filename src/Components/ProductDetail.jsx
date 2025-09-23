import React, { useContext, useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ProductsData } from "../context/Context";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { 
  ArrowLeft, 
  Heart, 
  Star, 
  Plus, 
  Minus, 
  Share2,
  ShoppingCart,
  Truck,
  Shield,
  RotateCcw,
  Award,
  Clock,
  CheckCircle
} from "lucide-react";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { 
    product: products, 
    HandleClickAdd,
    isDarkMode,
    isAuthenticated,
    user
  } = useContext(ProductsData);
  
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState("description");

  // State for wishlist functionality
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);

  // Find the product by ID
  const product = products.find(p => p.id === parseInt(id));

  useEffect(() => {
    if (product && product.images) {
      setSelectedImage(0);
    }
    
    // Check if product is in wishlist (would normally come from backend/localStorage)
    const savedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setIsInWishlist(savedWishlist.some(item => item.id === parseInt(id)));
  }, [product, id]);

  if (!product) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${
        isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'
      }`}>
        <div className="text-center space-y-4">
          <div className="text-6xl">🔍</div>
          <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
          <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mb-6`}>
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
          >
            <ArrowLeft size={20} />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to add items to cart');
      navigate('/signin');
      return;
    }
    
    // Use the context's HandleClickAdd function
    for (let i = 0; i < quantity; i++) {
      HandleClickAdd(product.id);
    }
  };

  const handleBuyNow = () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to purchase items');
      navigate('/signin');
      return;
    }
    
    handleAddToCart();
    navigate('/cart');
  };

  const handleWishlistToggle = () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to add to wishlist');
      navigate('/signin');
      return;
    }

    const savedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    
    if (isInWishlist) {
      const updatedWishlist = savedWishlist.filter(item => item.id !== product.id);
      localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
      setIsInWishlist(false);
      toast.success('Removed from wishlist');
    } else {
      const updatedWishlist = [...savedWishlist, product];
      localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
      setIsInWishlist(true);
      toast.success('Added to wishlist');
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.title,
          text: product.description,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback to clipboard
      navigator.clipboard.writeText(window.location.href);
      toast.success('Product link copied to clipboard!');
    }
  };

  const productImages = product.images || [product.src];

  return (
    <div className={`min-h-screen py-6 px-4 sm:px-8 md:px-16 lg:px-24 transition-colors duration-300 ${
      isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'
    }`}>
      {/* Navigation */}
      <nav className="flex items-center gap-4 mb-8">
        <Link 
          to="/" 
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors duration-200 ${
            isDarkMode 
              ? 'text-gray-300 hover:text-white hover:bg-gray-800' 
              : 'text-gray-600 hover:text-gray-900 hover:bg-white'
          }`}
        >
          <ArrowLeft size={20} />
          Back to Products
        </Link>
        
        <div className={`text-sm breadcrumbs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          <span>Home</span> / <span>Products</span> / <span>{product.title}</span>
        </div>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          {/* Main Image */}
          <motion.div 
            key={selectedImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`aspect-square rounded-2xl overflow-hidden shadow-lg ${
              isDarkMode ? 'bg-gray-800' : 'bg-white'
            }`}
          >
            <img 
              src={productImages[selectedImage]} 
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          {/* Thumbnail Images */}
          {productImages.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                    selectedImage === index 
                      ? 'border-blue-500 shadow-lg' 
                      : isDarkMode 
                        ? 'border-gray-700 hover:border-gray-600' 
                        : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img 
                    src={image} 
                    alt={`${product.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-start justify-between mb-2">
              <h1 className={`text-2xl lg:text-3xl font-bold ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>
                {product.title}
              </h1>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleWishlistToggle}
                  className={`p-2 rounded-lg transition-colors duration-200 ${
                    isInWishlist
                      ? 'text-red-500 bg-red-50'
                      : isDarkMode
                        ? 'text-gray-400 hover:text-red-500 hover:bg-gray-800'
                        : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                  }`}
                >
                  <Heart size={24} fill={isInWishlist ? 'currentColor' : 'none'} />
                </button>
                <button 
                  onClick={handleShare}
                  className={`p-2 rounded-lg transition-colors duration-200 ${
                    isDarkMode 
                      ? 'text-gray-400 hover:text-white hover:bg-gray-800' 
                      : 'text-gray-400 hover:text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Share2 size={24} />
                </button>
              </div>
            </div>
            
            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={18} 
                    className={i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                  />
                ))}
              </div>
              <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                4.5 (125 reviews)
              </span>
            </div>

            {/* Price */}
            <div className="text-3xl font-bold text-gradient mb-6">
              ₹{product.price}
            </div>
          </div>

          {/* Features */}
          <div className={`grid grid-cols-2 gap-4 p-4 rounded-lg ${
            isDarkMode ? 'bg-gray-800' : 'bg-white'
          }`}>
            <div className="flex items-center gap-2">
              <Truck className="text-green-600" size={20} />
              <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Free Delivery
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="text-blue-600" size={20} />
              <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                2 Year Warranty
              </span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="text-orange-600" size={20} />
              <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                30 Day Returns
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="text-purple-600" size={20} />
              <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Premium Quality
              </span>
            </div>
          </div>

          {/* Quantity and Add to Cart */}
          <div className="space-y-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                isDarkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Quantity
              </label>
              <div className={`flex items-center w-fit rounded-lg border ${
                isDarkMode ? 'border-gray-600 bg-gray-700' : 'border-gray-300 bg-white'
              }`}>
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className={`p-3 hover:bg-gray-100 rounded-l-lg transition-colors duration-200 ${
                    isDarkMode ? 'hover:bg-gray-600 text-gray-300' : 'text-gray-600'
                  }`}
                >
                  <Minus size={18} />
                </button>
                <span className={`px-6 py-3 min-w-[4rem] text-center font-semibold ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {quantity}
                </span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className={`p-3 hover:bg-gray-100 rounded-r-lg transition-colors duration-200 ${
                    isDarkMode ? 'hover:bg-gray-600 text-gray-300' : 'text-gray-600'
                  }`}
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className="flex-1 btn-primary flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-semibold text-lg shadow-lg"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleBuyNow}
                className={`px-6 py-4 rounded-xl font-semibold transition-all duration-200 border-2 ${
                  isDarkMode 
                    ? 'border-gray-600 text-gray-300 hover:bg-gray-800' 
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                Buy Now
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className={`mt-12 rounded-2xl overflow-hidden shadow-lg ${
        isDarkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        {/* Tab Navigation */}
        <div className={`flex border-b ${
          isDarkMode ? 'border-gray-700' : 'border-gray-200'
        }`}>
          {['description', 'specifications', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 font-medium capitalize transition-colors duration-200 ${
                activeTab === tab
                  ? 'text-gradient border-b-2 border-blue-500'
                  : isDarkMode
                    ? 'text-gray-400 hover:text-white'
                    : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'description' && (
            <div className="space-y-4">
              <p className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
                {product.description || "Experience premium quality with this exceptional product. Designed with attention to detail and built to last, this item combines functionality with style to deliver outstanding performance."}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div>
                  <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Key Features
                  </h4>
                  <ul className={`space-y-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    <li>• Premium quality materials</li>
                    <li>• Advanced technology integration</li>
                    <li>• User-friendly design</li>
                    <li>• Long-lasting durability</li>
                  </ul>
                </div>
                <div>
                  <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    What's Included
                  </h4>
                  <ul className={`space-y-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    <li>• Main product</li>
                    <li>• User manual</li>
                    <li>• Warranty card</li>
                    <li>• Accessories (if applicable)</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'specifications' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Technical Details
                  </h4>
                  <div className="space-y-3">
                    <div className={`flex justify-between py-2 border-b ${
                      isDarkMode ? 'border-gray-700' : 'border-gray-200'
                    }`}>
                      <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Brand</span>
                      <span className={isDarkMode ? 'text-gray-300' : 'text-gray-900'}>Premium</span>
                    </div>
                    <div className={`flex justify-between py-2 border-b ${
                      isDarkMode ? 'border-gray-700' : 'border-gray-200'
                    }`}>
                      <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Model</span>
                      <span className={isDarkMode ? 'text-gray-300' : 'text-gray-900'}>Latest Gen</span>
                    </div>
                    <div className={`flex justify-between py-2 border-b ${
                      isDarkMode ? 'border-gray-700' : 'border-gray-200'
                    }`}>
                      <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Color</span>
                      <span className={isDarkMode ? 'text-gray-300' : 'text-gray-900'}>Multi</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className={`font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Dimensions & Weight
                  </h4>
                  <div className="space-y-3">
                    <div className={`flex justify-between py-2 border-b ${
                      isDarkMode ? 'border-gray-700' : 'border-gray-200'
                    }`}>
                      <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Height</span>
                      <span className={isDarkMode ? 'text-gray-300' : 'text-gray-900'}>Standard</span>
                    </div>
                    <div className={`flex justify-between py-2 border-b ${
                      isDarkMode ? 'border-gray-700' : 'border-gray-200'
                    }`}>
                      <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Width</span>
                      <span className={isDarkMode ? 'text-gray-300' : 'text-gray-900'}>Standard</span>
                    </div>
                    <div className={`flex justify-between py-2 border-b ${
                      isDarkMode ? 'border-gray-700' : 'border-gray-200'
                    }`}>
                      <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Weight</span>
                      <span className={isDarkMode ? 'text-gray-300' : 'text-gray-900'}>Lightweight</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6">
              {/* Rating Summary */}
              <div className={`p-6 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gradient">4.5</div>
                    <div className="flex items-center justify-center mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={16} 
                          className={i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                    <div className={`text-sm mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      125 Reviews
                    </div>
                  </div>
                  <div className="flex-1">
                    {[5,4,3,2,1].map(star => (
                      <div key={star} className="flex items-center gap-2 mb-1">
                        <span className={`text-sm w-8 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {star}★
                        </span>
                        <div className={`flex-1 h-2 rounded-full ${isDarkMode ? 'bg-gray-600' : 'bg-gray-200'}`}>
                          <div 
                            className="h-full rounded-full bg-yellow-400" 
                            style={{width: `${star === 5 ? 60 : star === 4 ? 30 : star === 3 ? 8 : 2}%`}}
                          ></div>
                        </div>
                        <span className={`text-sm w-8 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {star === 5 ? 75 : star === 4 ? 38 : star === 3 ? 10 : 2}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sample Reviews */}
              <div className="space-y-4">
                {[
                  { name: "Sarah Johnson", rating: 5, comment: "Excellent quality! Exceeded my expectations." },
                  { name: "Mike Chen", rating: 4, comment: "Great product, fast delivery. Highly recommended." },
                  { name: "Emma Davis", rating: 5, comment: "Perfect for my needs. Will definitely buy again." }
                ].map((review, index) => (
                  <div key={index} className={`p-4 rounded-lg border ${
                    isDarkMode ? 'border-gray-700 bg-gray-700' : 'border-gray-200 bg-gray-50'
                  }`}>
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm`}>
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <div className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                          {review.name}
                        </div>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              size={14} 
                              className={i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
                      {review.comment}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
