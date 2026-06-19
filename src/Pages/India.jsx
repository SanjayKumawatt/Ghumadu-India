import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiMapPin, FiClock, FiArrowRight, FiCamera, FiHeart, FiCoffee } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { packagesData } from '../Data/PackageData.';

const IndiaPackages = () => {
  const [currentImage, setCurrentImage] = useState(0);
  
  const heroImages = [
    "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1600&q=80", 
    "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1600&q=80", 
    "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1600&q=80", 
    "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1600&q=80"  
  ];

  useEffect(() => {
    window.scrollTo(0, 0);

    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [heroImages.length]);

  const indiaPackages = packagesData.india || [];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 80, damping: 15 }
    }
  };

  // WhatsApp setup for custom tour
  const whatsappNumber = "918290508170";
  const customTourMessage = "Hi Ghumadu India! I want to plan a custom trip in India. Please help me with an itinerary.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customTourMessage)}`;

  return (
    <div className="w-full bg-[#f8f9fa] min-h-screen pb-20">
      
      {/* 1. Dedicated India Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <div className="relative w-full h-[50vh] md:h-[60vh] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-gray-200/50 bg-gray-900">
          
          <AnimatePresence initial={false}>
            <motion.img 
              key={currentImage} 
              src={heroImages[currentImage]}
              alt="Incredible India"
              initial={{ opacity: 0, x: '-100%' }} 
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
          
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent z-10 pointer-events-none"></div>

          <div className="absolute bottom-8 left-8 md:bottom-16 md:left-16 max-w-2xl z-20">
            <span className="inline-block bg-white/20 backdrop-blur-md text-white border border-white/30 font-extrabold uppercase tracking-widest text-[10px] md:text-xs px-4 py-1.5 rounded-full mb-4 shadow-sm">
              Explore The Motherland
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight mb-4 drop-shadow-md">
              Incredible <span className="text-orange-500">India.</span>
            </h1>
            <p className="text-gray-200 font-medium text-base md:text-lg leading-relaxed drop-shadow-sm">
              From the snow-capped peaks of Kashmir to the tranquil emerald backwaters of Kerala. Discover handpicked destinations with perfectly planned itineraries.
            </p>
            
            <div className="flex space-x-2 mt-6">
              {heroImages.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    idx === currentImage ? 'bg-orange-500 w-6' : 'bg-white/50 hover:bg-white'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 2. India Packages Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 border-b border-gray-200 pb-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              Trending Indian Escapes
            </h2>
          </div>
          <div className="hidden md:block text-orange-500 font-extrabold uppercase text-xs tracking-widest bg-orange-50 px-4 py-2 rounded-full">
            {indiaPackages.length} Handpicked Tours
          </div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {indiaPackages.map((pkg) => (
            <motion.div 
              variants={cardVariants}
              key={pkg.id} 
              className="group flex flex-col bg-white border border-gray-100 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-60 p-3 pb-0">
                <div className="w-full h-full overflow-hidden rounded-3xl relative">
                  <img 
                    src={pkg.image} 
                    alt={pkg.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" 
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full flex items-center shadow-sm">
                    <FiClock className="mr-1.5 text-orange-500 w-3.5 h-3.5" />
                    {pkg.duration}
                  </div>
                </div>
              </div>
              
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <p className="text-[11px] font-extrabold text-orange-500 uppercase tracking-widest mb-3 flex items-center">
                  <FiMapPin className="mr-1.5 w-3.5 h-3.5" /> 
                  <span className="truncate">{pkg.route}</span>
                </p>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 leading-snug group-hover:text-orange-500 transition-colors">
                  {pkg.title}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-2 mb-6 font-medium leading-relaxed">
                  {pkg.description}
                </p>
                
                <div className="mt-auto flex items-center justify-between border-t border-gray-50 pt-5">
                  <div>
                    <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">
                      Starting From
                    </span>
                    <span className="text-lg font-extrabold text-gray-900">
                      {pkg.price}
                    </span>
                  </div>
                  <Link 
                    to={`/package/${pkg.id}`}
                    className="flex items-center justify-center px-5 py-3 bg-gray-900 text-white text-sm font-bold rounded-2xl group-hover:bg-orange-500 transition-colors focus:outline-none"
                  >
                    Details <FiArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* 3. The Magic of India (Features Section) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            Why Explore India With Us?
          </h2>
          <p className="text-gray-500 mt-4 font-medium text-lg max-w-2xl mx-auto">
            Experience the vibrant colors, rich history, and diverse cultures of India through our thoughtfully curated itineraries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow text-center group">
            <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 mx-auto mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
              <FiCamera className="w-8 h-8 stroke-[2]" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Diverse Landscapes</h3>
            <p className="text-gray-500 font-medium text-sm leading-relaxed">
              From the serene beaches of the south to the mighty Himalayas in the north, experience all terrains in one incredible country.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow text-center group">
            <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 mx-auto mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
              <FiHeart className="w-8 h-8 stroke-[2]" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Rich Heritage</h3>
            <p className="text-gray-500 font-medium text-sm leading-relaxed">
              Immerse yourself in thousands of years of history, majestic Rajput forts, and ancient temples that tell stories of the past.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow text-center group">
            <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 mx-auto mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
              <FiCoffee className="w-8 h-8 stroke-[2]" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Authentic Flavors</h3>
            <p className="text-gray-500 font-medium text-sm leading-relaxed">
              Taste the real India. Every state and city offers a unique, mouth-watering culinary journey that you will never forget.
            </p>
          </div>
        </div>
      </div>

      {/* 4. Custom Itinerary CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-900 rounded-[2.5rem] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between relative overflow-hidden shadow-2xl">
          {/* Subtle Glow inside the dark box */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/20 blur-[80px] rounded-full pointer-events-none"></div>
          
          <div className="relative z-10 md:w-2/3 mb-8 md:mb-0 text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4 tracking-tight">
              Didn't find what you're looking for?
            </h2>
            <p className="text-gray-400 text-lg font-medium">
              Connect with our Jaipur-based travel experts. We'll design a personalized India itinerary tailored exactly to your preferences and budget.
            </p>
          </div>
          
          <div className="relative z-10 md:w-1/3 flex justify-center md:justify-end">
            <Link to={"/contact"} 
              
              className="flex items-center justify-center space-x-3 bg-orange-500 text-white px-8 py-4 rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-white hover:text-gray-900 transition-colors shadow-lg shadow-orange-500/30"
            >
              {/* <FaWhatsapp className="w-6 h-6" /> */}
              <span>Plan Custom Tour</span>
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
};

export default IndiaPackages;