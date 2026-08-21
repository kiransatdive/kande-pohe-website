import React from 'react';
import registerIcon from '../assets/register.png';
import searchIcon from '../assets/search.png';
import connectionIcon from '../assets/connection.png';

const HowItWorks: React.FC = () => {
  return (
    <section className="relative py-24 bg-white w-full overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-8 relative">
        
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-[#FF5A60] font-medium mb-3 uppercase tracking-wide text-sm">How It Works</p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.8rem] font-bold text-[#2d3748] mb-6">
            Find Your Partner In Just Few Steps
          </h2>
          <p className="text-gray-500 text-[0.95rem] max-w-[600px] mx-auto leading-relaxed">
            Kande-Pohe will help you find your perfect match with just a few steps. You focus on what is most important to you, we do all the work.
          </p>
        </div>

        {/* Steps Container */}
        <div className="relative flex flex-col md:flex-row justify-between items-center md:items-start gap-12 md:gap-4 mb-16">
          
          {/* Arrow 1 (Desktop Only) */}
          <div className="hidden md:block absolute top-[40px] left-[22%] w-[22%] pointer-events-none text-red-200">
            <svg viewBox="0 0 100 40" className="w-full h-full" fill="none" preserveAspectRatio="none">
              <path d="M 0,35 Q 50,-10 95,25" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
              <polygon points="90,15 97,27 85,25" fill="currentColor" />
            </svg>
          </div>

          {/* Arrow 2 (Desktop Only) */}
          <div className="hidden md:block absolute top-[60px] left-[56%] w-[22%] pointer-events-none text-red-200">
            <svg viewBox="0 0 100 40" className="w-full h-full" fill="none" preserveAspectRatio="none">
              <path d="M 5,5 Q 50,50 100,15" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
              <polygon points="90,20 100,15 95,25" fill="currentColor" />
            </svg>
          </div>

          {/* Step 1: Register */}
          <div className="flex flex-col items-center text-center w-full md:w-1/3 relative z-10">
            <div className="w-[100px] h-[100px] bg-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.08)] mb-6 hover:shadow-[0_8px_30px_rgb(255,90,96,0.2)] transition-shadow duration-300 cursor-pointer group">
              <div className="w-14 h-14 transform group-hover:scale-110 transition-transform duration-300">
                <img src={registerIcon} alt="Register" className="w-full h-full object-contain" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Register</h3>
            <p className="text-gray-500 text-[0.9rem] leading-relaxed max-w-[280px]">
              Register to our website, fill up your profile completely, and put a beautiful image on your profile.
            </p>
          </div>

          {/* Step 2: Find Your Partner */}
          <div className="flex flex-col items-center text-center w-full md:w-1/3 relative z-10">
            <div className="w-[100px] h-[100px] bg-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.08)] mb-6 hover:shadow-[0_8px_30px_rgb(255,90,96,0.2)] transition-shadow duration-300 cursor-pointer group">
              <div className="w-14 h-14 transform group-hover:scale-110 transition-transform duration-300">
                <img src={searchIcon} alt="Find Your Partner" className="w-full h-full object-contain" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Find Your Partner</h3>
            <p className="text-gray-500 text-[0.9rem] leading-relaxed max-w-[280px]">
              Search your interests that you like. You'll also be recommended users based on your preferences.
            </p>
          </div>

          {/* Step 3: Connect */}
          <div className="flex flex-col items-center text-center w-full md:w-1/3 relative z-10">
            <div className="w-[100px] h-[100px] bg-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.08)] mb-6 hover:shadow-[0_8px_30px_rgb(255,90,96,0.2)] transition-shadow duration-300 cursor-pointer group">
              <div className="w-14 h-14 transform group-hover:scale-110 transition-transform duration-300">
                <img src={connectionIcon} alt="Connect" className="w-full h-full object-contain" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Connect</h3>
            <p className="text-gray-500 text-[0.9rem] leading-relaxed max-w-[280px]">
              Add friends, approach them, and chat with them. Be sure to share your audio, photo, and video too.
            </p>
          </div>

        </div>

        {/* Footer Button */}
        <div className="text-center mt-12">
          <button className="px-10 py-3.5 bg-[#FF5A60] text-white font-medium rounded shadow-lg hover:bg-[#ff4047] hover:shadow-xl transition-all cursor-pointer">
            Let's Start
          </button>
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
