import React, { memo } from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 w-full h-full bg-[#0a0a0a]">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-900/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-900/20 blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 z-10 w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="text-center lg:text-left space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-sm text-gray-300">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            New Collection 2026
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
            Timepieces for the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">
              Modern Era
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto lg:mx-0">
            Discover our curated collection of premium watches. Crafted with precision, designed for elegance, and built to last a lifetime.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <Link to="/products" className="w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              Explore Collection
            </Link>
            <button className="w-full sm:w-auto px-8 py-4 glass text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2">
              Watch Video
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        {/* Image Area - Placeholder for a watch image */}
        <div className="relative hidden lg:block w-full h-[600px]">
          {/* Decorative elements around image */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent rounded-full border border-white/10 animate-spin-slow" style={{ animationDuration: '20s' }} />
          <div className="absolute inset-4 bg-gradient-to-bl from-white/5 to-transparent rounded-full border border-white/10 animate-spin-reverse-slow" style={{ animationDuration: '25s' }} />
          
          {/* Central Image Container */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-64 h-64 md:w-96 md:h-96 rounded-full glass flex items-center justify-center shadow-2xl relative group">
                <div className="absolute inset-0 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-700 ease-out" />
                <span className="text-gray-500 font-medium relative z-10">Premium Watch Image</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(Hero);