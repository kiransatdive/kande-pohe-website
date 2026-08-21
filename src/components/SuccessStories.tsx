import React, { useState, useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import img1 from '../assets/pexels-909646465-20069996.jpg';
import img2 from '../assets/pexels-anoop1992-7694286.jpg';
import img3 from '../assets/pexels-kewal-nagda-1669654142-27876570.jpg';
import img4 from '../assets/pexels-pappu-mahto-575455-17417740.jpg';

const storiesData = [
  { id: 1, img: img1, name: "Neha and Dushyant", location: "Pune", details: "They met on Kande Pohe and it was love at first sight. Their families connected instantly and they tied the knot in a beautiful ceremony in Pune. Now, they are living their happily ever after, proving that true love is just a click away when you find the right platform." },
  { id: 2, img: img2, name: "Esha and Shekhar", location: "Amravati", details: "A perfect match made possible by our platform. Esha and Shekhar share a love for travel and adventure, and their journey together has just begun. They often look back at the day they matched as the turning point of their lives." },
  { id: 3, img: img3, name: "Namrata and Abhijeet", location: "Amravati", details: "Finding the right partner was a breeze for Namrata and Abhijeet. They share identical values and their traditional wedding was a grand celebration attended by hundreds. A match truly made in heaven." },
  { id: 4, img: img4, name: "Supriya and Avinash", location: "Aurangabad", details: "From exchanging messages on the platform to exchanging vows, Supriya and Avinash's story is truly inspiring and heartwarming. They found a deep emotional connection that quickly grew into a lifelong commitment." },
];

const StoryCard: React.FC<{ story: typeof storiesData[0], className?: string, onClick: () => void }> = ({ story, className, onClick }) => {
  return (
    <div onClick={onClick} className={`relative rounded-xl overflow-hidden shadow-lg group cursor-pointer ${className}`}>
      <img 
        src={story.img} 
        alt={story.name} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"></div>
      
      {/* Text Content */}
      <div className="absolute bottom-0 left-0 w-full p-6 text-left">
        <h3 className="text-white font-semibold text-xl md:text-2xl mb-1 drop-shadow-md">{story.name}</h3>
        <div className="flex items-center text-gray-200 text-sm mb-3">
          <svg className="w-4 h-4 mr-1 text-[#FF5A60]" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          {story.location}
        </div>
        <div className="inline-flex items-center text-[#FF5A60] font-medium text-[0.95rem] group-hover:text-white transition-colors">
          Read full story <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </div>
  );
};

const SuccessStories: React.FC = () => {
  const [selectedStory, setSelectedStory] = useState<typeof storiesData[0] | null>(null);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedStory) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedStory]);

  const closeModal = () => setSelectedStory(null);

  return (
    <section className="relative py-20 bg-white w-full">
      <div className="max-w-[1200px] mx-auto px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">Success Stories</h2>
          <div className="w-16 h-1 bg-[#FF5A60] mx-auto mb-6"></div>
          <p className="text-gray-600 text-[0.95rem]">
            Read the success stories of these lovely couples
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {/* Left Column */}
          <div className="flex flex-col gap-4 md:gap-6">
            <StoryCard 
              story={storiesData[0]}
              className="h-[250px] md:h-[300px]" 
              onClick={() => setSelectedStory(storiesData[0])}
            />
            <StoryCard 
              story={storiesData[1]}
              className="h-[350px] md:h-[450px]" 
              onClick={() => setSelectedStory(storiesData[1])}
            />
          </div>
          
          {/* Right Column */}
          <div className="flex flex-col gap-4 md:gap-6">
            <StoryCard 
              story={storiesData[2]}
              className="h-[350px] md:h-[450px]" 
              onClick={() => setSelectedStory(storiesData[2])}
            />
            <StoryCard 
              story={storiesData[3]}
              className="h-[250px] md:h-[300px]" 
              onClick={() => setSelectedStory(storiesData[3])}
            />
          </div>
        </div>

      </div>

      {/* Expanded Modal Overlay (Split View) */}
      {selectedStory && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6">
          <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-sm cursor-pointer transition-opacity duration-300"
            onClick={closeModal}
          ></div>
          
          <div className="relative bg-white rounded-2xl w-full max-w-[900px] shadow-2xl z-10 overflow-hidden transform scale-100 transition-transform duration-300 animate-in zoom-in-95 fade-in flex flex-col md:flex-row h-auto md:h-[500px]">
            {/* Close button */}
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 z-20 w-8 h-8 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            
            {/* Image Section (Left side on desktop, Top on mobile) */}
            <div className="w-full md:w-1/2 h-[250px] md:h-full relative">
              <img src={selectedStory.img} alt={selectedStory.name} className="w-full h-full object-cover" />
            </div>
            
            {/* Details Section (Right side on desktop, Bottom on mobile) */}
            <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-center bg-white">
              <h3 className="text-[#333333] font-bold text-3xl mb-2">{selectedStory.name}</h3>
              <p className="text-gray-500 text-[0.95rem] flex items-center mb-6 font-medium">
                <svg className="w-4 h-4 mr-1 text-[#FF5A60]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                {selectedStory.location}
              </p>
              
              <div className="w-12 h-1 bg-[#FF5A60] mb-6"></div>
              
              <h4 className="text-xl font-semibold text-gray-800 mb-3">Their Story</h4>
              <p className="text-gray-600 text-[1rem] leading-relaxed mb-8 italic">
                "{selectedStory.details}"
              </p>
              
              <div className="flex flex-col gap-3 mt-auto border-t border-gray-100 pt-6">
                <div className="flex items-center text-[0.9rem] text-gray-700 font-medium">
                  <span className="w-2 h-2 rounded-full bg-[#FF5A60] mr-3"></span>
                  Met on Kande Pohe
                </div>
                <div className="flex items-center text-[0.9rem] text-gray-700 font-medium">
                  <span className="w-2 h-2 rounded-full bg-[#FF5A60] mr-3"></span>
                  Happily married
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SuccessStories;
