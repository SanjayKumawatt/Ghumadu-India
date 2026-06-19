import React from 'react';
import { Link } from 'react-router-dom';
import { packagesData } from '../Data/PackageData.'; 
import { FiArrowRight, FiMapPin, FiClock } from 'react-icons/fi';
import { motion } from 'framer-motion';

const PackageGrid = () => {
  
  // Framer Motion Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 } // Ek ke baad ek card aayega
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

  const renderPackageGroup = (title, packages) => {
    if (!packages || packages.length === 0) return null;
    
    return (
      <div className="mb-20 last:mb-0">
        
        {/* Modern Soft Header */}
        <div className="flex flex-col items-center justify-center text-center mb-12">
          <span className="text-orange-500 font-extrabold tracking-widest uppercase text-xs mb-2 bg-orange-50 px-4 py-1.5 rounded-full">
            Curated For You
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            {title}
          </h2>
        </div>
        
        {/* Animated Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {packages.map((pkg) => (
            <motion.div 
              variants={cardVariants}
              key={pkg.id} 
              className="group flex flex-col bg-white border border-gray-100 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300"
            >
              
              {/* Floating Curved Image Section */}
              <div className="relative h-60 p-3 pb-0">
                <div className="w-full h-full overflow-hidden rounded-3xl relative">
                  <img 
                    src={pkg.image} 
                    alt={pkg.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" 
                  />
                  {/* Floating Blur Badge */}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full flex items-center shadow-sm">
                    <FiClock className="mr-1.5 text-orange-500 w-3.5 h-3.5" />
                    {pkg.duration}
                  </div>
                </div>
              </div>
              
              {/* Content Section */}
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
                
                {/* Bottom Action Area */}
                <div className="mt-auto flex items-center justify-between border-t border-gray-50 pt-5">
                  <div>
                    <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">
                      Starting From
                    </span>
                    <span className="text-lg font-extrabold text-gray-900">
                      {pkg.price}
                    </span>
                  </div>
                  
                  {/* Modern Curved Button */}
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
    );
  };

  return (
    <section className="w-full bg-[#f8f9fa] py-20 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {renderPackageGroup("Rajasthan Masterpieces", packagesData.rajasthan)}
        {renderPackageGroup("Explore Incredible India", packagesData.india)}
        {renderPackageGroup("Global Escapes", packagesData.international)}
      </div>
    </section>
  );
};

export default PackageGrid;