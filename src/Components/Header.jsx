import React from 'react';
import { Link } from 'react-router-dom';
import { FiMail } from 'react-icons/fi'; // Email icon
import { FaWhatsapp } from 'react-icons/fa'; // WhatsApp icon
import { motion } from 'framer-motion';

const Header = () => {
  // WhatsApp and Email links setup
  const whatsappNumber = "918290508170";
  const message = "Hi Ghumadu India! I would like to plan a trip.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  const emailUrl = "mailto:hello@ghumadu-india.com";

  return (
    <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section - Pure Geometric Symbol (No Alphabets) */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/">
              <motion.svg 
                whileHover={{ scale: 1.05 }}
                width="40" 
                height="40" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="#F97316" 
                strokeWidth="2.5" 
                strokeLinecap="square" 
                strokeLinejoin="miter"
              >
                <polyline points="2 20 8 10 14 16 22 4" />
                <polyline points="15 4 22 4 22 11" />
              </motion.svg>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex space-x-8">
            <Link to="/india" className="text-gray-700 hover:text-orange-500 font-medium text-[15px] transition-colors">
              India Packages
            </Link>
            <Link to="/international" className="text-gray-700 hover:text-orange-500 font-medium text-[15px] transition-colors">
              International Packages
            </Link>
            <Link to="/transportation" className="text-gray-700 hover:text-orange-500 font-medium text-[15px] transition-colors">
              Transportation
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-orange-500 font-medium text-[15px] transition-colors">
              About Us
            </Link>
          </nav>

          {/* Right Section: Email, WhatsApp & Contact Button */}
          <div className="flex items-center space-x-5">
            
            {/* Email Icon */}
            <a 
              href={emailUrl}
              className="hidden sm:flex text-gray-500 hover:text-orange-500 transition-colors"
              title="Email Us"
            >
              <FiMail className="w-[22px] h-[22px]" />
            </a>

            {/* WhatsApp Icon */}
            <a 
              href={whatsappUrl}
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden sm:flex text-green-500 hover:text-green-600 transition-colors"
              title="Chat on WhatsApp"
            >
              <FaWhatsapp className="w-[22px] h-[22px]" />
            </a>

            {/* Flat Call-to-Action Button */}
            <Link to="/contact">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="hidden md:block bg-orange-500 text-white px-6 py-2.5 font-medium text-[15px] hover:bg-orange-600 transition-colors"
              >
                Get in Touch
              </motion.button>
            </Link>

            {/* Mobile Menu Button (Hamburger) */}
            <button className="lg:hidden text-gray-700 p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;