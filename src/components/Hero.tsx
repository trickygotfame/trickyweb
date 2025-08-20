import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-black to-purple-800"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
        {/* Main logo */}
        <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl transform hover:scale-105 transition-transform duration-300">
          <span className="text-white font-bold text-4xl">T</span>
        </div>

        {/* Name and title */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6">
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Tricky
          </span>
        </h1>
        
        <div className="text-xl sm:text-2xl md:text-3xl text-gray-300 mb-8 space-y-2">
          <p className="font-light">Graphics Designer</p>
          <p className="text-purple-400">•</p>
          <p className="font-light">Web Developer</p>
          <p className="text-purple-400">•</p>
          <p className="font-light">Digital Marketing</p>
        </div>

        {/* CTA Button */}
        <button
          onClick={scrollToAbout}
          className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-medium rounded-full hover:from-purple-700 hover:to-purple-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25"
        >
          Learn More About Me
          <ChevronDown className="ml-2 w-5 h-5 animate-bounce" />
        </button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-1 h-16 bg-gradient-to-b from-purple-400 to-transparent rounded-full"></div>
      </div>
    </section>
  );
};

export default Hero;