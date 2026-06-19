import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiShield, FiLock, FiEye } from 'react-icons/fi';

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full bg-[#f8f9fa] min-h-screen pb-20">

      {/* Page Header */}
      <div className="bg-gray-900 pt-20 pb-28 px-4 sm:px-6 lg:px-8 text-center rounded-b-[3rem]">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block bg-orange-500/20 text-orange-400 border border-orange-500/30 font-extrabold uppercase tracking-widest text-[10px] md:text-xs px-4 py-1.5 rounded-full mb-4">
            Data Protection
          </span>

          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
            Privacy Policy
          </h1>

          <p className="text-gray-400 text-sm md:text-base font-medium">
            Your trust is our priority. Learn how Ghumadu India collects,
            uses, and protects your information.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/40 space-y-10"
        >

          {/* 1 */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
              <FiEye className="text-orange-500 mr-2.5 w-5 h-5" />
              1. Information We Collect
            </h3>

            <p className="text-gray-500 text-sm md:text-base leading-relaxed font-medium pl-7">
              We collect basic personal information such as your Name,
              Mobile Number, Email Address, Destination Preferences,
              and Travel Dates when you submit an enquiry form or contact
              us through WhatsApp, phone, or email.
            </p>
          </div>

          {/* 2 */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
              <FiLock className="text-orange-500 mr-2.5 w-5 h-5" />
              2. How We Use Your Information
            </h3>

            <p className="text-gray-500 text-sm md:text-base leading-relaxed font-medium pl-7">
              We use your information to create personalized travel plans,
              process bookings, communicate with you, provide customer
              support, and improve our services. We never sell your personal
              information to advertisers or unrelated third parties.
            </p>
          </div>

          {/* 3 */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
              <FiShield className="text-orange-500 mr-2.5 w-5 h-5" />
              3. Data Sharing
            </h3>

            <p className="text-gray-500 text-sm md:text-base leading-relaxed font-medium pl-7">
              Your information may be shared only with trusted partners
              such as hotels, transport providers, guides, or activity
              operators when required to complete your travel arrangements.
            </p>
          </div>

          {/* 4 */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
              <FiShield className="text-orange-500 mr-2.5 w-5 h-5" />
              4. Cookies
            </h3>

            <p className="text-gray-500 text-sm md:text-base leading-relaxed font-medium pl-7">
              Our website may use cookies and similar technologies to
              improve browsing experience, analyze website performance,
              and remember user preferences. You can disable cookies
              through your browser settings if you prefer.
            </p>
          </div>

          {/* 5 */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
              <FiLock className="text-orange-500 mr-2.5 w-5 h-5" />
              5. Third-Party Services
            </h3>

            <p className="text-gray-500 text-sm md:text-base leading-relaxed font-medium pl-7">
              We may use trusted third-party services such as analytics
              tools, payment processors, and communication platforms.
              These services operate under their own privacy policies.
            </p>
          </div>

          {/* 6 */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
              <FiEye className="text-orange-500 mr-2.5 w-5 h-5" />
              6. Your Rights
            </h3>

            <p className="text-gray-500 text-sm md:text-base leading-relaxed font-medium pl-7">
              You may request access to, correction of, or deletion of
              your personal information at any time. We will make reasonable
              efforts to process such requests promptly.
            </p>
          </div>

          {/* 7 */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
              <FiShield className="text-orange-500 mr-2.5 w-5 h-5" />
              7. Data Security
            </h3>

            <p className="text-gray-500 text-sm md:text-base leading-relaxed font-medium pl-7">
              We implement appropriate technical and organizational
              security measures to protect your information from
              unauthorized access, misuse, alteration, or disclosure.
            </p>
          </div>

          {/* 8 */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
              <FiLock className="text-orange-500 mr-2.5 w-5 h-5" />
              8. Contact Us
            </h3>

            <p className="text-gray-500 text-sm md:text-base leading-relaxed font-medium pl-7">
              If you have any questions regarding this Privacy Policy,
              please contact us.
            </p>

            <div className="pl-7 mt-4">
              <p className="text-gray-700 font-semibold">
                Email: hello@ghumadu-india.com
              </p>

              <p className="text-gray-700 font-semibold">
                Website: www.ghumadu-india.com
              </p>
            </div>
          </div>

          {/* Last Updated */}
          <div className="pt-8 border-t border-gray-200">
            <p className="text-center text-sm text-gray-400">
              Last Updated: June 2026
            </p>
          </div>

        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
