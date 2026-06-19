import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  // Left side ki 5 images (index 0 center ke paas, index 4 sabse kinare)
  const leftImages = [
    { src: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=300&q=80", pos: "top-[15%] left-[22%]", size: "w-32 h-32 md:w-40 md:h-40", rounded: "rounded-3xl" }, // 1 (Center)
    { src: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=300&q=80", pos: "top-[10%] left-[5%]", size: "w-24 h-24 md:w-28 md:h-28", rounded: "rounded-2xl" }, // 2
    { src: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=300&q=80", pos: "top-[40%] left-[5%]", size: "w-28 h-28 md:w-36 md:h-36", rounded: "rounded-[2rem]" }, // 3
    { src: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=300&q=80", pos: "bottom-[15%] left-[14%]", size: "w-24 h-24 md:w-32 md:h-32", rounded: "rounded-xl" }, // 4
    { src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=300&q=80", pos: "bottom-[5%] left-[4%]", size: "w-20 h-20 md:w-28 md:h-28", rounded: "rounded-3xl" }, // 5 (Edge)
  ];

  // Right side ki 5 images (index 0 center ke paas, index 4 sabse kinare)
  const rightImages = [
    { src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=300&q=80", pos: "top-[15%] right-[22%]", size: "w-32 h-32 md:w-40 md:h-40", rounded: "rounded-[2.5rem]" }, // 1 (Center)
    { src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=300&q=80", pos: "top-[10%] right-[5%]", size: "w-24 h-24 md:w-28 md:h-28", rounded: "rounded-2xl" }, // 2
    { src: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=300&q=80", pos: "top-[40%] right-[5%]", size: "w-28 h-28 md:w-36 md:h-36", rounded: "rounded-3xl" }, // 3
    { src: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=300&q=80", pos: "bottom-[15%] right-[14%]", size: "w-24 h-24 md:w-32 md:h-32", rounded: "rounded-xl" }, // 4
    { src: "https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=300&q=80", pos: "bottom-[5%] right-[4%]", size: "w-20 h-20 md:w-28 md:h-28", rounded: "rounded-[2rem]" }, // 5 (Edge)
  ];

  // Animation Variant: Edge wali images jaldi aayengi (delay 0), Center wali end mein aayengi.
  const floatVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: (customIndex) => ({
      opacity: 1,
      y: 0,
      transition: { 
        delay: (4 - customIndex) * 0.2, // 4-4=0 (no delay for edge), 4-0=4 (max delay for center)
        duration: 0.8, 
        ease: "easeOut"
      }
    })
  };

  return (
    <section className="relative w-full bg-white overflow-hidden py-10 md:py-20 lg:py-1">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative min-h-[600px] flex items-center justify-center">
        
        {/* Center Typography & Content */}
        <div className="text-center max-w-3xl mx-auto relative z-20">
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight"
          >
            Your Tour, <br className="hidden md:block" />
            Perfectly <span className="text-[#F97316]">Personalised!</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }} 
            className="mt-6 text-lg md:text-xl text-gray-500 font-medium px-4"
          >
            Explore expertly curated multi-day tours. From a quick airport transfer to a 15-day international holiday, we manage every detail seamlessly for a hassle-free experience.
          </motion.p>
        </div>

        {/* Scattered Floating Images (Hidden on mobile to keep text readable) */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none z-10">
          
          {/* Left Side Group */}
          {leftImages.map((image, index) => (
            <motion.img 
              key={`left-${index}`}
              custom={index} 
              variants={floatVariant} 
              initial="hidden" 
              animate="visible" 
              src={image.src} 
              alt="Destination" 
              className={`absolute ${image.pos} ${image.size} object-cover ${image.rounded} shadow-sm border border-gray-100`} 
            />
          ))}

          {/* Right Side Group */}
          {rightImages.map((image, index) => (
            <motion.img 
              key={`right-${index}`}
              custom={index} 
              variants={floatVariant} 
              initial="hidden" 
              animate="visible" 
              src={image.src} 
              alt="Destination" 
              className={`absolute ${image.pos} ${image.size} object-cover ${image.rounded} shadow-sm border border-gray-100`} 
            />
          ))}

        </div>

      </div>
    </section>
  );
};

export default HeroSection;