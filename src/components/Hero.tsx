import React from 'react';
import heroImage from '../assets/hero.jpg';

const Hero: React.FC = () => {
  return (
    <section 
      className="relative min-h-[650px] h-[80vh] flex flex-col justify-center bg-cover bg-no-repeat bg-[center_15%]"
      style={{ backgroundImage: `url("${heroImage}")` }}
    >
      <div className="absolute inset-0 bg-black/40 z-[1]"></div>
      
      <div className="relative z-[2] w-full max-w-[1200px] mx-auto px-8 h-full flex flex-col pt-32 pb-12">
        
        {/* Main Text Content */}
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <h1 className="text-white text-[2.8rem] sm:text-[3.5rem] font-amita font-normal mb-4 drop-shadow-md">
            नवीन नात्यांची सुरूवात करा कांदे - पोहें सोबत
          </h1>
          <p className="text-white text-[1.2rem] sm:text-[1.4rem] font-normal mb-4 drop-shadow-md">
            Search from thousands of your community matches, near you
          </p>
        </div>
        
        {/* Filter Form at the bottom */}
        <div className="w-full bg-white py-4 px-6 rounded-xl flex flex-wrap gap-4 items-center justify-between shadow-2xl mt-auto">
          

          
          <div className="flex-1 min-w-[150px]">
            <select className="w-full h-[50px] px-4 rounded-md border border-gray-200 text-gray-600 text-[0.95rem] appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-primary bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23999999%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[length:0.65rem_auto] bg-[position:right_1rem_top_50%]">
              <option value="" disabled selected>Seeking a</option>
              <option value="Woman">Woman</option>
              <option value="Man">Man</option>
            </select>
          </div>
          
          <div className="flex-1 min-w-[150px]">
            <select className="w-full h-[50px] px-4 rounded-md border border-gray-200 text-gray-600 text-[0.95rem] appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-primary bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23999999%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[length:0.65rem_auto] bg-[position:right_1rem_top_50%]">
              <option value="" disabled selected>Age From</option>
              {[...Array(50)].map((_, i) => (
                <option key={i} value={20 + i}>{20 + i}</option>
              ))}
            </select>
          </div>
          
          <div className="flex-1 min-w-[150px]">
            <select className="w-full h-[50px] px-4 rounded-md border border-gray-200 text-gray-600 text-[0.95rem] appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-primary bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23999999%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[length:0.65rem_auto] bg-[position:right_1rem_top_50%]">
              <option value="" disabled selected>Age To</option>
              {[...Array(50)].map((_, i) => (
                <option key={i} value={25 + i}>{25 + i}</option>
              ))}
            </select>
          </div>
          
          <div className="flex-1 min-w-[150px]">
            <select className="w-full h-[50px] px-4 rounded-md border border-gray-200 text-gray-600 text-[0.95rem] appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-primary bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23999999%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[length:0.65rem_auto] bg-[position:right_1rem_top_50%]">
              <option value="" disabled selected>Religion</option>
              <option value="Hindu">Hindu</option>
              <option value="Muslim">Muslim</option>
              <option value="Christian">Christian</option>
              <option value="Sikh">Sikh</option>
              <option value="Jain">Jain</option>
              <option value="Buddhist">Buddhist</option>
            </select>
          </div>
          
          <div className="flex-1 min-w-[150px]">
            <select className="w-full h-[50px] px-4 rounded-md border border-gray-200 text-gray-600 text-[0.95rem] appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-primary bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23999999%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[length:0.65rem_auto] bg-[position:right_1rem_top_50%]">
              <option value="" disabled selected>Mother Tongue</option>
              <option value="Marathi">Marathi</option>
              <option value="Hindi">Hindi</option>
              <option value="English">English</option>
              <option value="Gujarati">Gujarati</option>
            </select>
          </div>
          
          <button className="bg-brand-primary hover:bg-brand-primary-hover text-white w-[50px] h-[50px] rounded-md flex items-center justify-center cursor-pointer transition-colors flex-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
