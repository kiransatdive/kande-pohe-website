import React, { useState } from 'react';
import img1 from '../assets/pexels-ab_h_i-s_h_ek_09-283673767-20133861.jpg';
import img2 from '../assets/pexels-being-momentx-22991373-9380327.jpg';
import img3 from '../assets/pexels-mehedi-36226631.jpg';
import img4 from '../assets/pexels-mina-rana-magar-2153248295-32841252.jpg';
import img5 from '../assets/pexels-rjmog-1322993.jpg';
import img6 from '../assets/pexels-sonam-prajapati-3729161-27630600.jpg';

const members = [
  { id: 1, name: 'Pihu Malik', img: img1, online: true, age: 24, location: 'Mumbai', height: '5\'4"', education: 'B.Tech' },
  { id: 2, name: 'Diya Vijaya', img: img2, online: true, age: 26, location: 'Pune', height: '5\'5"', education: 'MBA' },
  { id: 3, name: 'Krish Ghosh', img: img3, online: false, age: 28, location: 'Delhi', height: '5\'10"', education: 'M.Tech' },
  { id: 4, name: 'Aarya Nigam', img: img4, online: false, age: 25, location: 'Bangalore', height: '5\'3"', education: 'B.Arch' },
  { id: 5, name: 'Agastya Sharma', img: img5, online: false, age: 29, location: 'Hyderabad', height: '5\'11"', education: 'Ph.D' },
  { id: 6, name: 'Yuvaan Yadav', img: img6, online: false, age: 27, location: 'Pune', height: '5\'9"', education: 'B.Sc' },
];

const MemberCard: React.FC<{ member: any }> = ({ member }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="relative group rounded-xl overflow-hidden shadow-lg h-[350px] cursor-pointer">
      <img 
        src={member.img} 
        alt={member.name} 
        className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
      />
      
      {/* Hover Dark Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

      {/* Online Indicator */}
      {member.online && (
        <div className="absolute top-4 right-4 w-3 h-3 bg-green-500 rounded-full border-2 border-white z-10 shadow transition-opacity duration-300 group-hover:opacity-0"></div>
      )}

      {/* Gradient Overlay & Content */}
      <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end text-left h-1/2 transition-all duration-500 group-hover:h-[75%]">
        <div className="transform transition-transform duration-500 group-hover:-translate-y-1">
          <span className="text-white font-semibold text-xl block mb-2">{member.name}</span>
          
          <button 
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setLiked(!liked); }}
            className="flex items-center bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full hover:bg-white/30 transition-colors border border-white/20 w-fit"
          >
            <svg 
              className={`w-4 h-4 mr-1.5 transition-colors ${liked ? 'text-[#FF5A60] fill-[#FF5A60]' : 'text-white'}`} 
              fill={liked ? 'currentColor' : 'none'} 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span className="text-white text-xs font-semibold tracking-wide">Interest</span>
          </button>
        </div>
        
        {/* Extra Details (Hidden by default, shown on hover) */}
        <div className="overflow-hidden max-h-0 opacity-0 transition-all duration-500 group-hover:max-h-[100px] group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
          <div className="flex flex-col gap-1 text-sm text-gray-200 mt-2">
            <div className="flex items-center gap-3">
              <span>{member.age} yrs</span>
              <span className="flex items-center">
                <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                {member.location}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span>{member.height}</span>
              <span className="flex items-center">
                <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>
                {member.education}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SearchByCriteria: React.FC = () => {
  const [activeTab, setActiveTab] = useState('City');
  
  const tabs = ['City', 'Education', 'Occupation', 'Marital Status', 'Caste'];
  
  const cityData = [
    'Ahmednagar', 'Akluj', 'Akola', 'Alibag', 'Amravati', 'Aurangabad', 'Baramati', 'Barshi', 'Beed', 'Bhandara', 'Buldhana', 'Chandrapur', 'Dhule', 'Gondia', 'Hingoli', 'Jalgaon', 'Jalna', 'Karad', 'Kolhapur', 'Latur', 'Mumbai', 'Nagpur', 'Nanded', 'Nandurbar', 'Nashik', 'Osmanabad', 'Palghar', 'Parbhani', 'Pune', 'Raigad', 'Ratnagiri', 'Sangli', 'Satara', 'Solapur', 'Thane', 'Wardha', 'Washim', 'Yavatmal'
  ];

  const educationData = [
    'B.E / B.Tech', 'M.E / M.Tech', 'MBA / PGDM', 'BCA / MCA', 'B.Sc / M.Sc', 'B.Com / M.Com', 'B.A / M.A', 'Ph.D', 'MBBS / BDS', 'B.Arch', 'Chartered Accountant', 'Company Secretary', 'Diploma', 'Other'
  ];

  const occupationData = [
    'Software Engineer', 'Doctor', 'Teacher / Professor', 'Business / Entrepreneur', 'Civil Services', 'Defense', 'Banker', 'Manager', 'Architect', 'Lawyer', 'Engineer (Non-IT)', 'Designer', 'HR Professional', 'Self Employed', 'Not Working'
  ];

  const maritalStatusData = [
    'Never Married', 'Divorced', 'Widowed', 'Awaiting Divorce', 'Annulled'
  ];

  const casteData = [
    'Maratha', 'Brahmin', 'Kunbi', 'Mali', 'Dhangar', 'Chambhar', 'Mahar', 'Buddhism', 'Agri', 'Bhandari', 'Koli', 'Lingayat', 'Teli', 'Wanjari', 'Sonar', 'Nhavi', 'Gurav', 'Gowari', 'Other'
  ];

  const getActiveData = () => {
    switch (activeTab) {
      case 'City': return cityData;
      case 'Education': return educationData;
      case 'Occupation': return occupationData;
      case 'Marital Status': return maritalStatusData;
      case 'Caste': return casteData;
      default: return [];
    }
  };

  return (
    <div className="w-full max-w-[1050px] mx-auto mt-16 p-8 md:p-3 text-white">
      <h2 className="text-3xl font-bold mb-8 text-center text-white">
        Search By Popular Criteria
      </h2>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center border-b border-pink-200 mb-6 gap-2 px-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 font-semibold text-[0.95rem] transition-colors rounded-t-md cursor-pointer ${
              activeTab === tab 
                ? 'bg-[#FF4B72] text-white' 
                : 'text-white hover:text-[#FF4B72] bg-transparent'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="mt-4">
        <div className="flex flex-wrap justify-center gap-x-2 gap-y-1 text-[0.95rem] text-white leading-relaxed text-center px-4">
          {getActiveData().map((item, index, array) => (
            <React.Fragment key={item}>
              <a href="#" className="hover:text-[#FF4B72] transition-colors cursor-pointer">{item}</a>
              {index < array.length - 1 && <span className="text-gray-400">|</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

const MembersSection: React.FC = () => {
  return (
    <section 
      className="relative py-20 px-8 bg-transparent"
    >
      <div className="w-full max-w-[1000px] mx-auto text-center text-white drop-shadow-lg">
        
        {/* Header */}
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Featured Members</h2>
        <p className="text-[0.95rem] opacity-90 max-w-[600px] mx-auto mb-10 leading-relaxed">
          Login to search from thousands of perfect and eligible matches
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {members.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>

        {/* Footer Button */}
        <button className="px-8 py-3 rounded-md border border-white text-white font-medium hover:bg-white/10 transition-colors cursor-pointer inline-flex items-center">
          View More Profiles
        </button>
      </div>

      {/* Search Criteria Card */}
      <SearchByCriteria />
    </section>
  );
};

export default MembersSection;
