import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiCompass, FiMapPin, FiSmile } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="w-full bg-[#f8f9fa] min-h-screen pb-20">
      
      {/* 1. Hero Section: The Vibe */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full h-[50vh] md:h-[60vh] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-gray-200/50"
        >
          {/* Jaipur/Rajasthan Aesthetic Image */}
          <img 
            src="https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1600&q=80" 
            alt="Jaipur Heritage" 
            className="w-full h-full object-cover"
          />
          
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/70 to-transparent"></div>

          <div className="absolute top-1/2 -translate-y-1/2 left-8 md:left-16 max-w-2xl z-10">
            <span className="inline-block bg-orange-500/20 backdrop-blur-md text-orange-400 border border-orange-500/30 font-extrabold uppercase tracking-widest text-[10px] md:text-xs px-4 py-1.5 rounded-full mb-4 shadow-sm">
              Our Story
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight mb-4 drop-shadow-md">
              Born in <span className="text-orange-500">Jaipur,</span> <br />
              Made for the World.
            </h1>
            <p className="text-gray-300 font-medium text-base md:text-lg leading-relaxed drop-shadow-sm max-w-lg">
              We are a passionate travel agency on a mission to bring honesty, transparency, and personal care back into the travel industry.
            </p>
          </div>
        </motion.div>
      </div>

      {/* 2. The Core Story Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div 
            initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight">
              Why we started <br /> Ghumadu India.
            </h2>
            <div className="space-y-6 text-gray-500 font-medium text-[15px] md:text-base leading-relaxed">
              <p>
                The idea for Ghumadu India didn't come from a boardroom; it came from seeing travelers struggle. Overpriced packages, hidden charges, rude drivers, and zero personal touch have become the standard in the travel industry. We wanted to change that.
              </p>
              <p>
                Driven by a team of travel enthusiasts, we are a proud travel agency based right here in the Pink City - Jaipur. We don't rely on generic, outdated itineraries. Instead, we bring meticulous planning, reliable transportation, and a genuine desire to make your trip flawless.
              </p>
              <p>
                We consider ourselves your "travel wale dost" (your travel friends). Whether you are exploring the dunes of Rajasthan or taking your first international flight to Bali, we are with you at every step, just a WhatsApp message away.
              </p>
            </div>
            
            <div className="mt-8 flex items-center space-x-4">
              <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center text-orange-500">
                <FiMapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Proudly Operating From</p>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-widest mt-0.5">Jaipur, Rajasthan</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="w-full lg:w-1/2 relative h-[500px]"
          >
            <div className="absolute top-0 right-0 w-[80%] h-[80%] rounded-[2.5rem] overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1516815231560-8f41ec531527?auto=format&fit=crop&w=800&q=80" alt="Travelers" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-0 left-0 w-[60%] h-[50%] rounded-[2rem] overflow-hidden shadow-xl border-4 border-[#f8f9fa] z-10">
              <img src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=600&q=80" alt="Travel Planning" className="w-full h-full object-cover" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-orange-500/20 blur-[80px] rounded-full z-0 pointer-events-none"></div>
          </motion.div>

        </div>
      </div>

      {/* 3. Our Values */}
      <div className="w-full bg-white py-24 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              What drives us everyday
            </h2>
          </div>

          <motion.div 
            variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <motion.div variants={fadeUp} className="bg-[#f8f9fa] p-8 rounded-[2rem] border border-gray-100 hover:shadow-xl transition-all duration-300 text-center group">
              <div className="w-16 h-16 bg-white shadow-sm rounded-2xl flex items-center justify-center text-orange-500 mx-auto mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                <FiCompass className="w-8 h-8 stroke-[2]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Honest Itineraries</h3>
              <p className="text-gray-500 text-sm font-medium leading-relaxed">
                We don't pack your days with exhausting travel just to make the brochure look good. We plan trips that you can actually enjoy.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-[#f8f9fa] p-8 rounded-[2rem] border border-gray-100 hover:shadow-xl transition-all duration-300 text-center group">
              <div className="w-16 h-16 bg-white shadow-sm rounded-2xl flex items-center justify-center text-orange-500 mx-auto mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                <FiHeart className="w-8 h-8 stroke-[2]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Transparent Pricing</h3>
              <p className="text-gray-500 text-sm font-medium leading-relaxed">
                No hidden costs. No sudden "driver allowances". What we quote is what you pay. Honesty is our biggest asset as a dedicated travel agency.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-[#f8f9fa] p-8 rounded-[2rem] border border-gray-100 hover:shadow-xl transition-all duration-300 text-center group">
              <div className="w-16 h-16 bg-white shadow-sm rounded-2xl flex items-center justify-center text-orange-500 mx-auto mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                <FiSmile className="w-8 h-8 stroke-[2]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Always Available</h3>
              <p className="text-gray-500 text-sm font-medium leading-relaxed">
                When you travel with us, you are never alone. We are constantly monitoring your trip and are always available on a quick call.
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* 4. Ready to Travel CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="bg-gray-900 rounded-[2.5rem] p-10 md:p-16 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/10 blur-[100px] rounded-full pointer-events-none"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight mb-6 tracking-tight">
              Ready to start your next adventure?
            </h2>
            <p className="text-gray-400 text-base md:text-lg font-medium mb-10">
              Drop us a message. Let's grab a virtual coffee and plan a trip that you'll remember for a lifetime.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-orange-500 text-white font-bold text-sm uppercase tracking-widest rounded-2xl hover:bg-white hover:text-gray-900 transition-colors shadow-lg shadow-orange-500/30 focus:outline-none"
              >
                Contact Us
              </Link>
              <Link 
                to="/india"
                className="w-full sm:w-auto px-8 py-4 bg-gray-800 text-white font-bold text-sm uppercase tracking-widest rounded-2xl hover:bg-gray-700 transition-colors focus:outline-none"
              >
                Explore Packages
              </Link>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default About;