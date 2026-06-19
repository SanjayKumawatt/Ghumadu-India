import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0a0a0a] text-gray-300 pt-20 pb-8 rounded-t-[2.5rem] mt-12 relative overflow-hidden">
      
      {/* Subtle Orange Glow in Background */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Split Layout */}
        <div className="flex flex-col lg:flex-row justify-between gap-16 mb-20">
          
          {/* Left Side: Brand Symbol & Massive Statement */}
          <div className="lg:w-1/2 flex flex-col items-start">
            <div className="bg-orange-500 p-3 rounded-2xl mb-8">
              {/* Geometric Symbol Logo representing growth (No alphabets) */}
              <svg 
                width="40" 
                height="40" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="#ffffff" 
                strokeWidth="2.5" 
                strokeLinecap="square" 
                strokeLinejoin="miter"
              >
                <polyline points="2 20 8 10 14 16 22 4" />
                <polyline points="15 4 22 4 22 11" />
              </svg>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tighter mb-6">
              Let's craft your <br className="hidden md:block"/> perfect escape.
            </h2>
            <p className="text-gray-400 font-medium text-lg max-w-md">
              We are a passionate travel agency from Jaipur, bringing real care, honest pricing, and seamless planning to your journeys.
            </p>
          </div>

          {/* Right Side: Clean Links & Contact */}
          <div className="lg:w-1/2 flex flex-col sm:flex-row gap-12 sm:gap-24 lg:justify-end mt-4 lg:mt-0">
            
            {/* Explore Links */}
            <div>
              <h3 className="text-gray-600 text-xs font-black uppercase tracking-widest mb-6">Explore</h3>
              <ul className="space-y-4">
                {['India', 'International', 'Transportation', 'About', 'Contact'].map((item, index) => {
                  // Creating a simple route from the item name
                  const route = item === 'International' ? '/international' : `/${item.toLowerCase().replace(' ', '-')}`;
                  
                  return (
                    <li key={index}>
                      <Link 
                        to={route} 
                        className="group flex items-center text-gray-300 hover:text-orange-500 font-bold text-base transition-colors"
                      >
                        <span>{item}</span>
                        {/* Cool animated arrow on hover */}
                        <FiArrowUpRight className="ml-2 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Minimal Contact Info */}
            <div>
              <h3 className="text-gray-600 text-xs font-black uppercase tracking-widest mb-6">Reach Us</h3>
              <ul className="space-y-6">
                <li>
                  <a href="mailto:hello@ghumadu-india.com" className="group flex flex-col">
                    <span className="text-gray-500 text-[10px] font-extrabold uppercase tracking-widest mb-1">Email</span>
                    <span className="text-gray-300 group-hover:text-orange-500 font-bold transition-colors">hello@ghumadu-india.com</span>
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/918290508170" target="_blank" rel="noopener noreferrer" className="group flex flex-col">
                    <span className="text-gray-500 text-[10px] font-extrabold uppercase tracking-widest mb-1">WhatsApp / Call</span>
                    <span className="text-gray-300 group-hover:text-orange-500 font-bold transition-colors">+91 8290508170</span>
                  </a>
                </li>
                <li>
                  <div className="flex flex-col">
                    <span className="text-gray-500 text-[10px] font-extrabold uppercase tracking-widest mb-1">Office</span>
                    <span className="text-gray-400 font-medium text-sm leading-relaxed max-w-[200px]">
                      Hans Bhawan, B-148, Rana Sanga Marg, Jagatpura, Jaipur – 302017
                    </span>
                  </div>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800/60 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm font-bold tracking-wide">
            &copy; {currentYear} Ghumadu India. All rights reserved.
          </p>
          <div className="flex space-x-8">
            <Link to={"/privacy"} className="text-gray-600 hover:text-white text-sm font-bold transition-colors">Privacy</Link>
            <Link to={"/terms"} className="text-gray-600 hover:text-white text-sm font-bold transition-colors">Terms</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;