import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { packagesData } from '../Data/PackageData.';
import { FiClock, FiMap, FiStar, FiArrowLeft, FiCheckCircle } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const PackageDetail = () => {
  // URL se ID nikal rahe hain
  const { id } = useParams();

  // Page load hote hi top par scroll karne ke liye
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Saare packages ek array mein combine kar rahe hain dhoondhne ke liye
  const allPackages = [
    ...packagesData.rajasthan,
    ...packagesData.india,
    ...packagesData.international
  ];

  const pkg = allPackages.find((p) => p.id === id);

  if (!pkg) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Package Not Found</h2>
        <Link to="/" className="text-orange-500 font-bold hover:underline">Go Back Home</Link>
      </div>
    );
  }

  // WhatsApp Logic
  const whatsappNumber = "918290508170";
  const message = `Hi Ghumadu India! I want to book the ${pkg.title} package. Please share more details.`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="w-full bg-white min-h-screen pb-16">
      {/* Hero Banner */}
      <div className="relative w-full h-[40vh] md:h-[50vh] bg-gray-900">
        <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover opacity-70" />
        <div className="absolute top-6 left-6 z-10">
          <Link to="/" className="flex items-center text-white bg-black/50 px-4 py-2 text-sm font-bold hover:bg-black/80 transition-colors">
            <FiArrowLeft className="mr-2" /> Back
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Left Content: Description & Highlights */}
          <div className="w-full lg:w-2/3">
            <div className="flex flex-wrap items-center gap-4 text-sm font-bold text-gray-600 uppercase tracking-wider mb-4">
              <span className="flex items-center bg-gray-100 px-3 py-1 text-orange-500">
                <FiClock className="mr-2" /> {pkg.duration}
              </span>
              <span className="flex items-center bg-gray-100 px-3 py-1">
                <FiStar className="mr-2 text-emerald-500" /> {pkg.rating} ({pkg.reviews} Reviews)
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              {pkg.title}
            </h1>

            <div className="bg-gray-50 border border-gray-200 p-5 mb-8">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-2 flex items-center">
                <FiMap className="mr-2 text-orange-500" /> Route Map
              </h3>
              <p className="text-gray-700 font-semibold">{pkg.route}</p>
            </div>

            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Overview</h3>
              <p className="text-gray-600 leading-relaxed text-lg">{pkg.description}</p>
            </div>

            {/* Highlights Mapped Here */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Tour Highlights</h3>
              <ul className="space-y-3">
                {pkg.highlights.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <FiCheckCircle className="text-orange-500 mt-1 mr-3 flex-shrink-0 w-5 h-5" />
                    <span className="text-gray-700 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-8 border-t border-gray-200 pt-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Best Suited For</h3>
              <p className="text-gray-600 font-medium">{pkg.bestFor}</p>
            </div>
          </div>

          {/* Right Content: Sticky Action Box */}
          <div className="w-full lg:w-1/3">
            <div className="sticky top-24 bg-white border border-gray-200 p-8 shadow-sm">
              <h3 className="text-gray-500 font-bold uppercase tracking-wide text-xs mb-2">Starting Price</h3>
              <div className="text-3xl font-extrabold text-gray-900 mb-6">
                {pkg.price}
              </div>
              
              <hr className="border-gray-200 mb-6" />

              <p className="text-sm text-gray-500 mb-6 font-medium leading-relaxed">
                Want to customize this trip? Connect with our Jaipur-based travel experts directly on WhatsApp.
              </p>

              <a 
                href={whatsappUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full py-4 bg-orange-500 text-white font-bold text-[15px] uppercase tracking-wide hover:bg-orange-600 transition-colors focus:outline-none"
              >
                <FaWhatsapp className="w-6 h-6 mr-2" />
                Enquire Now
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PackageDetail;