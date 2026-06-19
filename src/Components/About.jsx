import React from 'react';
import { motion } from 'framer-motion';
import { FiHeart } from 'react-icons/fi';

const AboutSection = () => {
  return (
    <section className="w-full bg-white py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Image Side (Left) */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2 relative"
          >
            {/* Modern Soft Glowing Blobs (Instead of sharp square) */}
            <div className="absolute -top-6 -left-6 w-72 h-72 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 z-0"></div>
            <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 z-0"></div>
            
            {/* Soft UI Image Card */}
            <div className="relative z-10 w-full aspect-[4/3] rounded-[2rem] p-3 bg-white border border-gray-100 shadow-xl shadow-gray-200/50">
              <div className="w-full h-full overflow-hidden rounded-3xl">
                <img 
                  src="https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80" 
                  alt="Jaipur Heritage - Ghumadu India" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              
              {/* Floating Glassmorphism Startup Badge */}
              <div className="absolute -bottom-6 -right-4 md:-right-8 bg-white/90 backdrop-blur-md border border-gray-100 shadow-lg rounded-2xl p-4 flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center text-orange-500">
                  <FiHeart className="w-6 h-6 fill-current" />
                </div>
                <div>
                  <p className="text-2xl font-black text-gray-900 leading-none">100%</p>
                  <p className="text-[10px] font-extrabold text-gray-500 uppercase tracking-widest mt-1">Made with Love</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text Side (Right) */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="w-full lg:w-1/2 flex flex-col justify-center mt-10 lg:mt-0"
          >
            {/* Modern Pill Badge */}
            <div className="mb-6">
              <span className="inline-block bg-orange-50 text-orange-500 font-extrabold uppercase tracking-widest text-xs px-4 py-1.5 rounded-full mb-4">
                The Heart Behind Ghumadu
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-[1.15] tracking-tight">
                Born in Jaipur, <br className="hidden md:block" /> Made for the World.
              </h2>
            </div>
            
            {/* Text Content */}
            <div className="space-y-5 text-gray-500 font-medium text-base md:text-[17px] leading-relaxed">
              <p>
                Ghumadu-India was born from a simple, powerful idea - travel should be done right. We're a Jaipur-based travel company started by people who grew up exploring the lanes of Amer, the ghats of Pushkar, and the dunes of Jaisalmer.
              </p>
              <p>
                We've seen travelers struggle with overpriced packages, bad cabs, and zero personal touch. So we decided to do it differently. At Ghumadu, we believe every trip - whether it's a honeymoon in Bali or a family yatra to Vaishno Devi - deserves real care, real planning, and real conversations.
              </p>
            </div>
            
            {/* Modern Curved Quote Box */}
            <div className="mt-8 relative bg-[#f8f9fa] border border-gray-100 rounded-3xl p-6 md:p-8">
              {/* Decorative Background Quote Mark */}
              <div className="absolute top-2 left-5 text-7xl text-gray-200 font-serif leading-none select-none">"</div>
              
              <p className="relative z-10 text-gray-800 font-bold text-base md:text-lg italic pt-4 pl-2 leading-relaxed">
                We're not just a booking platform. We're your travel wale dost - always available, always honest, and always excited about your next adventure.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;