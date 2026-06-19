import React, { useState } from 'react';
import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';

const ContactSection = () => {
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

  return (
    <section className="w-full bg-[#f8f9fa] py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 items-center">
          
          {/* Left Side: Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-5/12 flex flex-col justify-center"
          >
            <div className="mb-8">
              <span className="inline-block bg-orange-50 text-orange-500 font-extrabold uppercase tracking-widest text-xs px-4 py-1.5 rounded-full mb-4">
                Get In Touch With Us
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-5 leading-[1.15] tracking-tight">
                Let's Talk - Your Next Trip Starts Here
              </h2>
              <p className="text-gray-500 font-medium text-base md:text-lg leading-relaxed">
                Whether you want to plan a trip, ask about packages, or just say hello - reach out through any of these ways. We love hearing from travelers!
              </p>
            </div>

            <div className="space-y-4">
              {/* Modern Contact Card 1 */}
              <div className="flex items-start p-5 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-orange-50 rounded-full flex items-center justify-center text-orange-500 flex-shrink-0">
                  <FiMapPin className="w-6 h-6 stroke-[2]" />
                </div>
                <div className="ml-5">
                  <h4 className="font-bold text-gray-900 text-base mb-1">Our Office</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Hans Bhawan, B-148, Rana Sanga Marg,<br />
                    Near Akshaya Patra, Mahal Yojana,<br />
                    Jagatpura, Jaipur – 302017
                  </p>
                </div>
              </div>

              {/* Modern Contact Card 2 */}
              <div className="flex items-center p-5 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-orange-50 rounded-full flex items-center justify-center text-orange-500 flex-shrink-0">
                  <FiPhone className="w-6 h-6 stroke-[2]" />
                </div>
                <div className="ml-5">
                  <h4 className="font-bold text-gray-900 text-base mb-0.5">Call / WhatsApp</h4>
                  <p className="text-gray-500 text-sm">
                    +91-8290508170 <br />
                    <span className="text-xs text-gray-400 font-medium">(Available 9am – 8pm daily)</span>
                  </p>
                </div>
              </div>

              {/* Modern Contact Card 3 */}
              <div className="flex items-center p-5 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-orange-50 rounded-full flex items-center justify-center text-orange-500 flex-shrink-0">
                  <FiMail className="w-6 h-6 stroke-[2]" />
                </div>
                <div className="ml-5">
                  <h4 className="font-bold text-gray-900 text-base mb-0.5">Email</h4>
                  <p className="text-gray-500 text-sm">hello@ghumadu-india.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Quick Enquiry Form using React Hook Form */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="w-full lg:w-7/12"
          >
            {/* Elevated Form Container */}
            <div className="relative bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100">
              
              <div className="mb-8">
                <h3 className="text-2xl font-extrabold text-gray-900 mb-2">Quick Enquiry Form</h3>
                <p className="text-sm text-gray-500 font-medium">Fill in the details and our travel expert will get back to you quickly.</p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Name Field */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 pl-1">Your Name *</label>
                    <input 
                      type="text" 
                      {...register("name", { required: "Name is required" })}
                      className={`w-full px-5 py-3.5 bg-gray-50 rounded-2xl border ${errors.name ? 'border-red-400 bg-red-50' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm transition-all`} 
                      placeholder="Your Name" 
                    />
                    {errors.name && <p className="text-red-500 text-[11px] font-bold mt-1.5 pl-1">{errors.name.message}</p>}
                  </div>

                  {/* Strictly 10-Digit Mobile Field */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 pl-1">Mobile Number *</label>
                    <input 
                      type="tel" 
                      maxLength="10"
                      {...register("mobile", { 
                        required: "Mobile number is required",
                        pattern: {
                          value: /^[0-9]{10}$/,
                          message: "Please enter exactly 10 digits"
                        }
                      })}
                      className={`w-full px-5 py-3.5 bg-gray-50 rounded-2xl border ${errors.mobile ? 'border-red-400 bg-red-50' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm transition-all`} 
                      placeholder="9876543210" 
                    />
                    {errors.mobile && <p className="text-red-500 text-[11px] font-bold mt-1.5 pl-1">{errors.mobile.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Destination Field */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 pl-1">Where Do You Want to Go? *</label>
                    <input 
                      type="text" 
                      {...register("destination", { required: "Destination is required" })}
                      className={`w-full px-5 py-3.5 bg-gray-50 rounded-2xl border ${errors.destination ? 'border-red-400 bg-red-50' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm transition-all`} 
                      placeholder="e.g. Kerala, Dubai" 
                    />
                    {errors.destination && <p className="text-red-500 text-[11px] font-bold mt-1.5 pl-1">{errors.destination.message}</p>}
                  </div>

                  {/* Travel Date */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 pl-1">Travel Date</label>
                    <input 
                      type="date" 
                      {...register("date")}
                      className="w-full px-5 py-3.5 bg-gray-50 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm transition-all text-gray-600" 
                    />
                  </div>
                </div>

                {/* Number of Travelers */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 pl-1">Number of Travelers</label>
                  <input 
                    type="text" 
                    {...register("travelers")}
                    className="w-full px-5 py-3.5 bg-gray-50 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm transition-all" 
                    placeholder="e.g. 2 Adults, 1 Child" 
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 pl-1">Message / Special Request</label>
                  <textarea 
                    rows="3" 
                    {...register("message")}
                    className="w-full px-5 py-3.5 bg-gray-50 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm transition-all resize-none" 
                    placeholder="Tell us about your preferences..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 mt-4 bg-gray-900 text-white font-extrabold text-sm uppercase tracking-widest rounded-2xl hover:bg-orange-500 transition-colors focus:outline-none focus:ring-4 focus:ring-orange-500/30 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-gray-900/20 hover:shadow-orange-500/30"
                >
                  {isSubmitting ? 'Sending...' : 'Send Enquiry'}
                </button>

                {status && !isSubmitting && (
                  <p className={`text-sm font-bold text-center mt-4 p-3 rounded-xl ${status.includes('Successfully') ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
                    {status}
                  </p>
                )}
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;