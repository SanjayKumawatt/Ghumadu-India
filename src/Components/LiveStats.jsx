import React from 'react';
import { motion } from 'framer-motion';
import { FiSmile, FiMap, FiHeadphones } from 'react-icons/fi';

const LiveStats = () => {
  const stats = [
    { label: "Happy Travelers", value: "500+", icon: FiSmile },
    { label: "Destinations", value: "50+", icon: FiMap },
    { label: "Support", value: "24×7", icon: FiHeadphones }
  ];

  return (
    <section className="w-full bg-[#f8f9fa] py-12 border-b border-gray-100 relative overflow-hidden">
      
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-orange-500/5 blur-[80px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Compact Header Section */}
        <div className="text-center mb-10">
          <span className="inline-block bg-orange-50 text-orange-500 font-extrabold uppercase tracking-widest text-[10px] px-3 py-1 rounded-full mb-3">
            Real-Time Updates
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
            Tours We Are Operating Right Now!
          </h2>
          <p className="text-gray-500 mt-2 font-medium text-sm md:text-base">
            A real-time view of travelers currently touring with us.
          </p>
        </div>

        {/* Compact Soft UI Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 100, damping: 20 }}
                className="group relative bg-white p-6 rounded-3xl border border-gray-100 shadow-lg shadow-gray-200/40 text-center hover:-translate-y-1.5 hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300"
              >
                {/* Smaller Floating Icon Box */}
                <div className="mx-auto w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 mb-4 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                  <Icon className="w-5 h-5 stroke-[2]" />
                </div>
                
                {/* Smaller Bold Stat Number */}
                <div className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-gray-900 to-gray-700 mb-1">
                  {stat.value}
                </div>
                
                {/* Smaller Label */}
                <div className="text-xs font-extrabold text-gray-400 uppercase tracking-widest mt-2">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default LiveStats;