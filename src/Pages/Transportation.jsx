import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMapPin, FiMap, FiClock, FiUsers, FiStar, FiTruck, FiShield, FiSmile, FiCheckCircle } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Transportation = () => {
  // Slider ke liye state
  const [currentImage, setCurrentImage] = useState(0);

  // Transportation/Road Trip vibe images
  const heroImages = [
    "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1600&q=80", // Classic Road Trip
    "https://images.unsplash.com/photo-1549317661-bd32c8ce0be2?auto=format&fit=crop&w=1600&q=80", // Car on highway
    "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1600&q=80", // Luxury travel vibe
    "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80"  // Van/Group travel vibe
  ];

  // Page load hone par top par scroll aur slider timer
  useEffect(() => {
    window.scrollTo(0, 0);

    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [heroImages.length]);

  const whatsappNumber = "918290508170";

  // Transportation Services Data
  const services = [
    {
      id: 'taxi',
      title: "Jaipur Local Taxi",
      icon: FiMapPin,
      desc: "City rides, sightseeing tours (Amer, Hawa Mahal), and outstation drops. Clean cars, polite drivers, and on-time pickups. Straightforward and reliable."
    },
    {
      id: 'cab',
      title: "Rajasthan Cab Tour",
      icon: FiMap,
      desc: "Full Rajasthan circuit - Jaipur to Jodhpur, Udaipur, Jaisalmer, and back. Comfortable sedans and SUVs with drivers who know the best dhabas and shortcuts!"
    },
    {
      id: 'airport',
      title: "Airport Transfers",
      icon: FiClock,
      desc: "Jaipur International Airport pickups and drops. We track your flight, ensure on-time arrival, and greet you with a smile. No stress, no rush."
    },
    {
      id: 'tempo',
      title: "Tempo Traveller",
      icon: FiUsers,
      desc: "12 to 26-seater Tempo Travellers - perfect for joint families, friend groups, and pilgrimages. Travel together comfortably with ample luggage space."
    },
    {
      id: 'luxury',
      title: "Luxury VIP Cars",
      icon: FiStar,
      desc: "Innova Crysta, Fortuner, and Premium Sedans. Perfect for corporate guests, weddings, or those who simply like to travel with extra legroom and class."
    },
    {
      id: 'bus',
      title: "Coach & Bus Rental",
      icon: FiTruck,
      desc: "Mini-buses and full-sized 45-seater coaches. Ideal for big wedding baraats, corporate offsites, and school excursions. Safe, spacious, and fully AC."
    }
  ];

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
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

  return (
    <div className="w-full bg-[#f8f9fa] min-h-screen pb-20">
      
      {/* 1. Hero Section (Road Trip Vibe with Slider) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <div className="relative w-full h-[50vh] md:h-[60vh] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-gray-200/50 bg-gray-900">
          
          {/* Left-to-Right Animated Slider */}
          <AnimatePresence initial={false}>
            <motion.img 
              key={currentImage} 
              src={heroImages[currentImage]}
              alt="Transportation & Fleet"
              initial={{ opacity: 0, x: '-100%' }} 
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
          
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/60 to-transparent z-10 pointer-events-none"></div>

          <div className="absolute top-1/2 -translate-y-1/2 left-8 md:left-16 max-w-2xl z-20">
            <span className="inline-block bg-white/20 backdrop-blur-md text-white border border-white/30 font-extrabold uppercase tracking-widest text-[10px] md:text-xs px-4 py-1.5 rounded-full mb-4 shadow-sm">
              Safe & Reliable Fleet
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight mb-4 drop-shadow-md">
              Your Journey, <br className="hidden md:block"/> In <span className="text-orange-500">Our Hands.</span>
            </h1>
            <p className="text-gray-200 font-medium text-base md:text-lg leading-relaxed drop-shadow-sm max-w-lg">
              From quick airport pickups to multi-day Rajasthan road trips. Experience the joy of traveling in clean cars with professional drivers.
            </p>

            {/* Slider Dots */}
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

      {/* 2. Transportation Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 border-b border-gray-200 pb-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              Our Fleet & Services
            </h2>
          </div>
          <div className="hidden md:block text-orange-500 font-extrabold uppercase text-xs tracking-widest bg-orange-50 px-4 py-2 rounded-full">
            Available 24×7
          </div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => {
            const Icon = service.icon;
            const message = `Hi Ghumadu India! I want to inquire about the ${service.title}.`;
            const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
            
            return (
              <motion.div 
                variants={cardVariants}
                key={service.id} 
                className="group flex flex-col bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 p-8 hover:-translate-y-1"
              >
                <div className="flex items-center space-x-5 mb-6">
                  <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300 flex-shrink-0">
                    <Icon className="w-6 h-6 stroke-[2]" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-orange-500 transition-colors">
                    {service.title}
                  </h3>
                </div>

                <p className="text-sm text-gray-500 font-medium leading-relaxed mb-8 flex-grow">
                  {service.desc}
                </p>

                {/* Sleek WhatsApp Button */}
                <a 
                  href={url}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-auto w-full flex items-center justify-center space-x-2 py-4 bg-gray-50 text-gray-900 font-bold text-[13px] uppercase tracking-widest rounded-2xl group-hover:bg-gray-900 group-hover:text-white transition-colors focus:outline-none"
                >
                  <FaWhatsapp className="w-5 h-5 text-green-500 group-hover:text-white transition-colors" />
                  <span>Check Availability</span>
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* 3. Why Ride With Us (Trust Section) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="bg-white rounded-[2.5rem] p-10 md:p-16 border border-gray-100 shadow-xl shadow-gray-200/40">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              The Ghumadu Standard
            </h2>
            <p className="text-gray-500 mt-3 font-medium text-lg">No compromises when you hit the road with us.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mb-4">
                <FiCheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Transparent Pricing</h3>
              <p className="text-gray-500 text-sm font-medium">No hidden driver allowances, no surprise toll demands. Everything is discussed upfront.</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-500 mb-4">
                <FiSmile className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Verified, Polite Drivers</h3>
              <p className="text-gray-500 text-sm font-medium">Our drivers are essentially your local guides. Courteous, experienced, and well-versed with the routes.</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center text-purple-500 mb-4">
                <FiShield className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Clean & Maintained</h3>
              <p className="text-gray-500 text-sm font-medium">Every vehicle is deep-cleaned and technically inspected before it reaches your pickup point.</p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Custom Transport CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-900 rounded-[2.5rem] p-10 md:p-14 flex flex-col md:flex-row items-center justify-between relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 blur-[80px] rounded-full pointer-events-none"></div>
          
          <div className="relative z-10 md:w-2/3 mb-8 md:mb-0 text-center md:text-left">
            <span className="text-orange-500 font-extrabold text-[11px] uppercase tracking-widest mb-2 block">
              Weddings & Corporate Events
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white leading-tight mb-4 tracking-tight">
              Need multiple vehicles?
            </h2>
            <p className="text-gray-400 text-base md:text-lg font-medium">
              Planning a destination wedding in Jaipur or a corporate offsite? We can arrange an entire fleet of cars and buses with on-ground coordination.
            </p>
          </div>
          
          <div className="relative z-10 md:w-1/3 flex justify-center md:justify-end">
            <Link to={"/contact"}
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-3 bg-orange-500 text-white px-8 py-4 rounded-2xl font-bold text-sm uppercase tracking-widest hover:bg-white hover:text-gray-900 transition-colors shadow-lg shadow-orange-500/30"
            >
              <FiUsers className="w-5 h-5" />
              <span>Book a Fleet</span>
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Transportation;