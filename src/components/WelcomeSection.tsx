import React from 'react';
import layoutImg from '../assets/layout img.jpg';
import heroImg from '../assets/hero.jpg';
import aqibImg from '../assets/pexels-aqib-shahid-1528024-5851204.jpg';
import surajImg from '../assets/pexels-suraj-galgale-1822752-17312688.jpg';

const WelcomeSection: React.FC = () => {
  return (
    <section className="relative py-20 bg-white w-full">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left: Image Grid (Staggered) */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          <div className="flex flex-col gap-4 sm:gap-6">
            <img 
              src={layoutImg} 
              alt="Card 1" 
              className="w-full h-[280px] sm:h-[320px] rounded-2xl shadow-lg object-cover"
            />
            <img 
              src={surajImg} 
              alt="Card 2" 
              className="w-full h-[220px] sm:h-[260px] rounded-2xl shadow-lg object-cover"
            />
          </div>
          <div className="flex flex-col gap-4 sm:gap-6 pt-12 sm:pt-16">
            <img 
              src={aqibImg} 
              alt="Card 3" 
              className="w-full h-[220px] sm:h-[260px] rounded-2xl shadow-lg object-cover"
            />
            <img 
              src={heroImg} 
              alt="Card 4" 
              className="w-full h-[250px] sm:h-[290px] mt-4 sm:mt-6 rounded-2xl shadow-lg object-cover"
            />
          </div>
        </div>

        {/* Right: Text Content */}
        <div className="flex flex-col text-left">
          <span className="text-[#FF5A60] text-[1.1rem] font-medium mb-2 tracking-wide">Welcome To</span>
          <h2 className="text-gray-900 text-[2.5rem] sm:text-[3rem] font-bold mb-6 leading-tight font-amita">
            कांदे पोहे.
          </h2>
          <p className="text-gray-600 text-[1rem] leading-relaxed mb-8 max-w-[500px]">
            <span className="font-amita font-bold text-[1.1rem]">कांदे पोहे</span> is a one-stop spot for all your matrimonial needs.
            With thousands of happy couples having already found their perfect match on
            our site, we're confident that you'll be able to find yours as well!
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <svg className="w-5 h-5 text-gray-800 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-gray-600 text-[0.95rem] leading-relaxed">
                You can trust us to find your dream partner We are one of the
                best and most trusted matrimonial services providers
              </p>
            </div>
            
            <div className="flex items-start gap-4">
              <svg className="w-5 h-5 text-gray-800 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-gray-600 text-[0.95rem] leading-relaxed">
                Every user on our platform has been verified by an expert team
                to make sure they are real and active
              </p>
            </div>
            
            <div className="flex items-start gap-4">
              <svg className="w-5 h-5 text-gray-800 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-gray-600 text-[0.95rem] leading-relaxed">
                The design of this app is sleek and user-friendly. It will make it
                easy for anyone to find what they need in just a few clicks.
              </p>
            </div>

            <div className="flex items-start gap-4">
              <svg className="w-5 h-5 text-gray-800 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-gray-600 text-[0.95rem] leading-relaxed">
                With the help of this new search tool, you can find your perfect match in no time! It has been designed to be quick and efficient.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mt-10">
            <button className="px-8 py-3 bg-brand-primary text-white font-medium rounded shadow hover:bg-brand-primary-hover transition-colors cursor-pointer">
              Let's Start
            </button>
            <button className="px-8 py-3 bg-white text-gray-700 font-medium rounded shadow border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer">
              Explore more
            </button>
        </div>
      </div>
      </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
