import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiFileText, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

const TermsOfService = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full bg-[#f8f9fa] min-h-screen pb-20">
      
      {/* Page Header */}
      <div className="bg-gray-900 pt-20 pb-28 px-4 sm:px-6 lg:px-8 text-center rounded-b-[3rem]">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block bg-orange-500/20 text-orange-400 border border-orange-500/30 font-extrabold uppercase tracking-widest text-[10px] md:text-xs px-4 py-1.5 rounded-full mb-4">
            Legal Agreement
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
            Terms of Service
          </h1>
          <p className="text-gray-400 text-sm md:text-base font-medium">
            Please read these terms carefully before booking any package or vehicle service with Ghumadu India.
          </p>
        </div>
      </div>

      {/* Terms Content Area */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/40 space-y-12"
        >
          {/* Part 1 */}
          <div className="border-b border-gray-100 pb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="bg-orange-50 text-orange-500 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black mr-3">1</span>
              Part 1: Booking & Confirmation Policy
            </h3>
            <div className="text-gray-500 text-sm md:text-base leading-relaxed space-y-3 font-medium pl-11">
              <p>All bookings made through Ghumadu India require an initial advance payment token to secure hotel reservations and flight/train blocks. The exact percentage depends on the package selected.</p>
              <p>Final confirmation vouchers containing hotel details, driver contact numbers, and itinerary layouts will be shared only after receiving the complete balance amount before the tour start date.</p>
            </div>
          </div>

          {/* Part 2 */}
          <div className="border-b border-gray-100 pb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="bg-orange-50 text-orange-500 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black mr-3">2</span>
              Part 2: Cancellation & Refund Policy
            </h3>
            <div className="text-gray-500 text-sm md:text-base leading-relaxed space-y-3 font-medium pl-11">
              <p>If you wish to cancel your booked trip, cancellation charges will apply based on the timeline. Cancellations made 30 days prior to departure will receive a full refund minus minimal operational processing fees.</p>
              <p>Cancellations within 15-30 days will attract a 50% retention charge, and bookings cancelled within 7 days of the travel date are completely non-refundable due to pre-paid hotel blocks.</p>
            </div>
          </div>

          {/* Part 3 */}
          <div className="border-b border-gray-100 pb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="bg-orange-50 text-orange-500 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black mr-3">3</span>
              Part 3: Transportation & Vehicle Usage Rules
            </h3>
            <div className="text-gray-500 text-sm md:text-base leading-relaxed space-y-3 font-medium pl-11">
              <p>Vehicles provided are strictly according to the agreed itinerary map. Any additional sightseeing or diversions outside the standard route route map will be charged extra directly to the driver per kilometer.</p>
              <p>AC will be turned off in hilly terrains (like mountains/ghats) for safety reasons and engine load. Night driving is restricted unless explicitly mentioned or during emergency transit situations.</p>
            </div>
          </div>

          {/* Part 4 */}
          <div className="pb-4">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="bg-orange-50 text-orange-500 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black mr-3">4</span>
              Part 4: Liability & General Legal Terms
            </h3>
            <div className="text-gray-500 text-sm md:text-base leading-relaxed space-y-3 font-medium pl-11">
              <p>Ghumadu India acts as an intermediary travel agency and is not liable for sudden flight delays, train cancellations, natural disasters, landslides, or sudden government road blockages.</p>
              <p>All travel-related claims, health emergencies, or unexpected loss of personal baggage are the traveler's own responsibility. Any legal disputes are strictly subject to Jaipur jurisdiction courts only.</p>
            </div>
          </div>

        </motion.div>
      </div>

    </div>
  );
};

export default TermsOfService;