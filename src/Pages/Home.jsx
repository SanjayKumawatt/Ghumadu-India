import React, { useState } from 'react';
// import HeroSection from '../components/HeroSection';
import LiveStats from '../Components/LiveStats';
import AboutSection from '../Components/About';
import TransportSection from '../Components/TransportSection';
import ContactSection from '../Components/ContactSection';
import PackageGrid from '../Components/PackageGrid';
import HeroSection from '../Components/Hero';

const Home = () => {
  // Ye 'activeCategory' batayega ki konsa tab khula hai (explore, rajasthan, india, etc.)
// Home.jsx mein Line 8 ko aise change kar:
const [activeCategory, setActiveCategory] = useState('rajasthan');
  return (
    <div className="w-full flex flex-col min-h-screen bg-white">
      {/* <HeroSection /> */}
      <HeroSection/>
      <PackageGrid/>
      <LiveStats/>
      <AboutSection/>
      <TransportSection/>
      <ContactSection/>
    </div>
  );
}

export default Home;