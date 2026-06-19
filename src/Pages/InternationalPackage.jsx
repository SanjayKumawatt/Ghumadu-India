import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiMapPin, FiClock, FiArrowRight, FiGlobe, FiFileText, FiShield } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { packagesData } from '../Data/PackageData.';

const InternationalPackages = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const intPackages = packagesData.international || [];

  // WhatsApp setup
  const whatsappNumber = "918290508170";
  const customTourMessage = "Hi Ghumadu India! I want to plan an international trip. Please share some custom itineraries.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customTourMessage)}`;

  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="w-full bg-white min-h-screen pb-20">
      
      {/* 1. Split Hero Section (Different from India page) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left: Content */}
          <motion.div 
            initial="hidden" animate="show" variants={fadeUp}
            className="w-full lg:w-1/2 flex flex-col items-start"
          >
            <span className="inline-block bg-orange-50 text-orange-500 font-extrabold uppercase tracking-widest text-[10px] md:text-xs px-4 py-1.5 rounded-full mb-6">
              Beyond Borders
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight leading-[1.1] mb-6">
              Take your <br/> stories <span className="text-orange-500">Global.</span>
            </h1>
            <p className="text-gray-500 font-medium text-lg leading-relaxed mb-8">
              From the romantic streets of Paris to the tropical paradise of Bali. We handle the visas, flights, and hidden gems so you can focus on making memories.
            </p>
            <a 
              href={whatsappUrl}
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-3 bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-orange-500 transition-colors shadow-lg shadow-gray-900/20"
            >
              <FaWhatsapp className="w-5 h-5 text-green-400" />
              <span>Chat with an Expert</span>
            </a>
          </motion.div>

          {/* Right: Modern Overlapping Collage */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2 relative h-[400px] md:h-[500px]"
          >
            {/* Main Image */}
            <div className="absolute top-0 right-0 w-[80%] h-[90%] rounded-[2.5rem] overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=80" alt="Europe" className="w-full h-full object-cover" />
            </div>
            {/* Overlapping Glass Image */}
            <div className="absolute bottom-0 left-0 w-[55%] h-[55%] rounded-3xl overflow-hidden shadow-xl border-4 border-white z-10">
              <img src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=500&q=80" alt="Bali" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px]"></div>
              <div className="absolute bottom-4 left-4 text-white font-black text-xl drop-shadow-md">Bali, Indonesia</div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* 2. Editorial Zig-Zag Layout for Packages */}
      <div className="w-full bg-[#f8f9fa] py-24 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Curated International Escapes
            </h2>
          </div>

          <div className="space-y-24">
            {intPackages.map((pkg, index) => {
              // Zig-zag logic: Even index (Image Left), Odd index (Image Right)
              const isEven = index % 2 === 0;

              return (
                <motion.div 
                  initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
                  key={pkg.id} 
                  className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-16`}
                >
                  
                  {/* Big Image Section */}
                  <div className="w-full lg:w-1/2">
                    <div className="relative w-full aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-xl shadow-gray-200/50 group">
                      <img 
                        src={pkg.image} 
                        alt={pkg.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                      />
                      <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md text-gray-900 px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-full flex items-center shadow-sm">
                        <FiClock className="mr-2 text-orange-500 w-4 h-4" />
                        {pkg.duration}
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="w-full lg:w-1/2 flex flex-col justify-center">
                    <div className="flex items-center space-x-2 text-orange-500 font-extrabold uppercase tracking-widest text-[11px] mb-4">
                      <FiGlobe className="w-4 h-4" />
                      <span>International</span>
                    </div>
                    
                    <h3 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 leading-tight">
                      {pkg.title}
                    </h3>
                    
                    <p className="text-[13px] font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center">
                      <FiMapPin className="mr-2 text-orange-500 w-4 h-4" /> 
                      {pkg.route}
                    </p>
                    
                    <p className="text-base text-gray-500 font-medium leading-relaxed mb-8">
                      {pkg.description}
                    </p>
                    
                    <div className="flex items-center gap-6">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Starting From</span>
                        <span className="text-2xl font-black text-gray-900">{pkg.price}</span>
                      </div>
                      <Link 
                        to={`/package/${pkg.id}`}
                        className="flex items-center justify-center px-6 py-4 bg-orange-500 text-white text-sm font-bold uppercase tracking-widest rounded-2xl hover:bg-gray-900 transition-colors focus:outline-none group"
                      >
                        View Itinerary <FiArrowRight className="ml-3 w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>
      </div>

      {/* 3. International Perks (Different Features from India page) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="bg-gray-900 rounded-[2.5rem] p-10 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-500/10 blur-[100px] rounded-full pointer-events-none"></div>
          
          <div className="relative z-10 text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              International Travel, Simplified.
            </h2>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="text-center group">
              <div className="w-16 h-16 bg-gray-800 rounded-2xl flex items-center justify-center text-orange-500 mx-auto mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                <FiFileText className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Visa Assistance</h3>
              <p className="text-gray-400 text-sm font-medium leading-relaxed">Skip the paperwork stress. Our team guides you through the entire visa documentation process smoothly.</p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 bg-gray-800 rounded-2xl flex items-center justify-center text-orange-500 mx-auto mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                <FiShield className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Travel Insurance</h3>
              <p className="text-gray-400 text-sm font-medium leading-relaxed">Travel with peace of mind. Comprehensive coverage included or arranged for unexpected medical or travel delays.</p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-gray-800 rounded-2xl flex items-center justify-center text-orange-500 mx-auto mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                <FiGlobe className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Local Experiences</h3>
              <p className="text-gray-400 text-sm font-medium leading-relaxed">No generic tourist traps. We connect you with local guides for authentic, off-the-beaten-path experiences.</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default InternationalPackages;