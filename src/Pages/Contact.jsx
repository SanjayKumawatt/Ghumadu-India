import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail, FiMessageCircle,FiArrowRight , FiPlus } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { useForm } from 'react-hook-form';

const Contact = () => {
  // Page load hone par automatically top par scroll karne ke liye
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [status, setStatus] = useState('');
  
  const { 
    register, 
    handleSubmit, 
    reset, 
    formState: { errors, isSubmitting } 
  } = useForm();

  const onSubmit = async (data) => {
    setStatus('Sending...');

    const submissionData = {
      ...data,
      access_key: 'df638eeb-dcac-46a1-9f03-cd538f07617b', 
      subject: 'New Website Enquiry - Ghumadu India'
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(submissionData),
      });

      const result = await response.json();

      if (result.success) {
        setStatus('Enquiry Sent Successfully! We will get back to you soon.');
        reset(); 
      } else {
        setStatus('Something went wrong. Please try again.');
      }
    } catch (error) {
      setStatus('Network error. Please check your connection.');
    }
  };

  // Framer Motion Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="w-full bg-[#f8f9fa] min-h-screen pb-20">
      
      {/* 1. Page Header */}
      <div className="bg-gray-900 pt-24 pb-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden rounded-b-[3rem]">
        {/* Abstract Soft Glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-500/20 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <span className="inline-block bg-orange-500/20 text-orange-400 border border-orange-500/30 font-extrabold uppercase tracking-widest text-[10px] md:text-xs px-4 py-1.5 rounded-full mb-6">
            We are here for you
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight mb-6">
            Let's plan your next <br className="hidden md:block" />
            <span className="text-orange-500">unforgettable trip.</span>
          </h1>
          <p className="text-gray-400 text-lg font-medium max-w-2xl mx-auto">
            Whether you need a custom itinerary, a quick airport transfer, or just want to explore destinations, our team is ready to help.
          </p>
        </div>
      </div>

      {/* 2. Contact Grid (Info + Form) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Left Side: Contact Information Cards */}
          <motion.div 
            initial="hidden" animate="show" variants={fadeUp}
            className="w-full lg:w-5/12 space-y-6"
          >
            {/* Direct Chat Card */}
            <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/40">
              <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-500 mb-6">
                <FaWhatsapp className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Quick Chat</h3>
              <p className="text-gray-500 text-sm font-medium mb-6">
                Need immediate assistance? Drop us a text on WhatsApp and we usually reply within minutes.
              </p>
              <a 
                href="https://wa.me/918290508170?text=Hi%20Ghumadu%20India!%20I%20have%20an%20inquiry."
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center text-green-500 font-bold hover:text-green-600 transition-colors"
              >
                Message on WhatsApp <FiArrowRight className="ml-2" />
              </a>
            </div>

            {/* General Info Card */}
            <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/40">
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-500 flex-shrink-0">
                    <FiMapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-base mb-1">Our Office</h4>
                    <p className="text-gray-500 text-sm leading-relaxed font-medium">
                      Hans Bhawan, B-148, Rana Sanga Marg,<br />
                      Near Akshaya Patra, Mahal Yojana,<br />
                      Jagatpura, Jaipur – 302017
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-500 flex-shrink-0">
                    <FiPhone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-base mb-0.5">Phone</h4>
                    <p className="text-gray-500 text-sm font-medium">+91-8290508170</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-500 flex-shrink-0">
                    <FiMail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-base mb-0.5">Email</h4>
                    <a href="mailto:hello@ghumadu-india.com" className="text-gray-500 text-sm font-medium hover:text-orange-500 transition-colors">
                      hello@ghumadu-india.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: The Enquiry Form */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-7/12"
          >
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-gray-200/50">
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-2">Send an Enquiry</h2>
                <p className="text-gray-500 text-sm font-medium">Fill out the form below and our travel expert will prepare a personalized quote for you.</p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 pl-1">Your Name *</label>
                    <input 
                      type="text" 
                      {...register("name", { required: "Name is required" })}
                      className={`w-full px-5 py-4 bg-gray-50 rounded-2xl border ${errors.name ? 'border-red-400 bg-red-50' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm transition-all`} 
                      placeholder="Your Name" 
                    />
                    {errors.name && <p className="text-red-500 text-[11px] font-bold mt-1.5 pl-1">{errors.name.message}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 pl-1">Mobile Number *</label>
                    <input 
                      type="tel" 
                      maxLength="10"
                      {...register("mobile", { 
                        required: "Mobile number is required",
                        pattern: { value: /^[0-9]{10}$/, message: "Please enter exactly 10 digits" }
                      })}
                      className={`w-full px-5 py-4 bg-gray-50 rounded-2xl border ${errors.mobile ? 'border-red-400 bg-red-50' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm transition-all`} 
                      placeholder="9876543210" 
                    />
                    {errors.mobile && <p className="text-red-500 text-[11px] font-bold mt-1.5 pl-1">{errors.mobile.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 pl-1">Destination *</label>
                    <input 
                      type="text" 
                      {...register("destination", { required: "Destination is required" })}
                      className={`w-full px-5 py-4 bg-gray-50 rounded-2xl border ${errors.destination ? 'border-red-400 bg-red-50' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm transition-all`} 
                      placeholder="Where do you want to go?" 
                    />
                    {errors.destination && <p className="text-red-500 text-[11px] font-bold mt-1.5 pl-1">{errors.destination.message}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 pl-1">Travel Date</label>
                    <input 
                      type="date" 
                      {...register("date")}
                      className="w-full px-5 py-4 bg-gray-50 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm transition-all text-gray-600" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 pl-1">Message / Requirements</label>
                  <textarea 
                    rows="4" 
                    {...register("message")}
                    className="w-full px-5 py-4 bg-gray-50 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm transition-all resize-none" 
                    placeholder="Tell us about your preferences, number of travelers, or any special requests..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 mt-2 bg-orange-500 text-white font-extrabold text-sm uppercase tracking-widest rounded-2xl hover:bg-gray-900 transition-colors focus:outline-none focus:ring-4 focus:ring-orange-500/30 disabled:opacity-70 shadow-lg shadow-orange-500/30 hover:shadow-gray-900/20"
                >
                  {isSubmitting ? 'Sending Request...' : 'Send Enquiry'}
                </button>

                {status && !isSubmitting && (
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className={`text-sm font-bold text-center mt-4 p-4 rounded-xl border ${status.includes('Successfully') ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-500 border-red-100'}`}
                  >
                    {status}
                  </motion.p>
                )}
              </form>
            </div>
          </motion.div>

        </div>
      </div>

      {/* 3. Frequently Asked Questions */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Frequently Asked Questions</h2>
        </div>
        
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Can you customize a tour completely?</h3>
            <p className="text-gray-500 text-sm font-medium leading-relaxed">Yes! All our itineraries can be 100% customized. Tell us your budget, preferred hotels, and pace of travel, and we will tailor it exactly to your needs.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Are there any hidden charges?</h3>
            <p className="text-gray-500 text-sm font-medium leading-relaxed">Absolutely not. We believe in complete transparency. Our quotes clearly mention what is included (like tolls, driver allowances) and what is excluded.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Do you provide only cab services?</h3>
            <p className="text-gray-500 text-sm font-medium leading-relaxed">We provide end-to-end travel solutions. You can book just a cab for an airport transfer, or ask us to plan a complete 10-day holiday including hotels and flights.</p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Contact;