import React from 'react';
import { FiMapPin, FiMap, FiClock, FiUsers, FiStar, FiTruck } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';

const TransportSection = () => {
  const services = [
    {
      id: 'taxi',
      title: "Jaipur Taxi Service",
      icon: FiMapPin,
      desc: "Local city rides, sightseeing tours, outstation trips from Jaipur - clean cars, polite drivers, on-time pickups. Straightforward, simple, and reliable."
    },
    {
      id: 'cab',
      title: "Rajasthan Cab Service",
      icon: FiMap,
      desc: "Full Rajasthan circuit by road - Jaipur to Jodhpur, Udaipur, Jaisalmer, and back. Comfortable cars with experienced drivers who know every shortcut!"
    },
    {
      id: 'airport',
      title: "Airport Transfers",
      icon: FiClock,
      desc: "Jaipur International Airport pickups and drops - flight tracking, on-time arrivals, and a smiling driver holding your name board. No stress, no rush."
    },
    {
      id: 'tempo',
      title: "Tempo Traveller Rental",
      icon: FiUsers,
      desc: "12-seater to 26-seater Tempo Travellers - perfect for group tours, family trips, school excursions, and pilgrimages. Everyone together, the way it should be!"
    },
    {
      id: 'luxury',
      title: "Luxury Car Rental",
      icon: FiStar,
      desc: "Innova Crysta, Fortuner, Toyota Hycross, Mercedes - for those who like to travel in style. Weddings, corporate events, VIP transfers - your class, our fleet."
    },
    {
      id: 'bus',
      title: "Bus Rental",
      icon: FiTruck,
      desc: "Mini buses and full-sized coaches for large group movements - weddings, corporate events, school groups, pilgrimages. Book the whole bus, no worries!"
    }
  ];

  const whatsappNumber = "918290508170";

  // Framer Motion Variants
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
    <section className="w-full bg-white py-20 md:py-28 overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Modern Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-orange-50 text-orange-500 font-extrabold uppercase tracking-widest text-[10px] px-4 py-1.5 rounded-full mb-4">
            Get Around Safely
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-5 leading-tight">
            From Jaipur to Pan India - Your Journey, In Our Hands
          </h2>
          <p className="text-gray-500 font-medium text-base md:text-lg leading-relaxed">
            Reliable, comfortable, and affordable transportation - from airport pickups to full-tour cab services, available for you 24×7.
          </p>
        </div>

        {/* Soft UI Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => {
            const Icon = service.icon;
            
            const message = `Hi Ghumadu India! I want to know the price for your ${service.title}.`;
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
            
            return (
              <motion.div 
                variants={cardVariants}
                key={service.id} 
                className="group flex flex-col bg-white rounded-3xl border border-gray-100 shadow-md shadow-gray-200/40 hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 p-8"
              >
                {/* Floating Soft Icon & Title */}
                <div className="flex items-center space-x-5 mb-6">
                  <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300 flex-shrink-0">
                    <Icon className="w-6 h-6 stroke-[2]" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-orange-500 transition-colors">
                    {service.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-500 font-medium leading-relaxed mb-8 flex-grow">
                  {service.desc}
                </p>

                {/* Modern Sleek Action Button */}
                <a 
                  href={whatsappUrl}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-auto w-full flex items-center justify-center space-x-2 py-4 bg-gray-50 text-gray-900 font-bold text-sm uppercase tracking-widest rounded-2xl group-hover:bg-gray-900 group-hover:text-white transition-colors focus:outline-none"
                >
                  <FaWhatsapp className="w-5 h-5 text-green-500 group-hover:text-white transition-colors" />
                  <span>Ask for Price</span>
                </a>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default TransportSection;