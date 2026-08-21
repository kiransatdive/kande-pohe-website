import React, { useState, useEffect } from 'react';
import img1 from '../assets/pexels-909646465-20069996.jpg';
import img2 from '../assets/pexels-anoop1992-7694286.jpg';
import img3 from '../assets/pexels-kewal-nagda-1669654142-27876570.jpg';
import img4 from '../assets/pexels-pappu-mahto-575455-17417740.jpg';
import img5 from '../assets/pexels-suraj-galgale-1822752-17312688.jpg';

const testimonials = [
  {
    id: 1,
    name: 'Anika Sethi',
    title: 'Love the experience',
    text: 'The experience has been amazing and continues to be incredible. This site has helped me match with interesting people and how well-managed this dating website is.',
    img: img2,
  },
  {
    id: 2,
    name: 'Priyansh Singhaniya',
    title: 'Met the love of my life',
    text: 'I was on the verge of giving up hope of finding my love, yet a tiny glimmer was still there. That tiny glimmer brought me here and it was worth it. I met my love here and I can\'t imagine anybody better.',
    img: img3,
  },
  {
    id: 3,
    name: 'Shruti Sharma',
    title: 'Found my soulmate!',
    text: 'The platform is very user-friendly and helped me connect with someone who shares my exact interests and values. Truly a blessing for our family.',
    img: img1,
  },
  {
    id: 4,
    name: 'Rohan Verma',
    title: 'Highly recommended',
    text: 'A very secure and genuine platform. The nearby matches feature works flawlessly and the support team is exceptionally helpful.',
    img: img4,
  },
  {
    id: 5,
    name: 'Viraj Biswas',
    title: 'One of the best site I\'ve known',
    text: 'The price is great. There is a lot of site that try and do this but they wanna feed off your bank. I found some really great people here. The quality is top notch undoubtedly!',
    img: img5,
  },
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-play functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  const getCardStyle = (index: number) => {
    const diff = index - currentIndex;
    const len = testimonials.length;
    
    // Calculate shortest distance in a circular array
    let offset = diff;
    if (diff > len / 2) offset = diff - len;
    else if (diff < -len / 2) offset = diff + len;

    if (offset === 0) {
      // Center card
      return "left-1/2 -translate-x-1/2 scale-100 z-30 opacity-100 shadow-[0_15px_50px_rgba(0,0,0,0.1)] bg-white";
    } else if (offset === -1) {
      // Left card
      return "left-[15%] md:left-[20%] -translate-x-1/2 scale-90 z-20 opacity-40 bg-white/90 blur-[1px] cursor-pointer hover:opacity-70";
    } else if (offset === 1) {
      // Right card
      return "left-[85%] md:left-[80%] -translate-x-1/2 scale-90 z-20 opacity-40 bg-white/90 blur-[1px] cursor-pointer hover:opacity-70";
    } else {
      // Hidden cards (behind center)
      return "left-1/2 -translate-x-1/2 scale-75 z-10 opacity-0 pointer-events-none";
    }
  };

  return (
    <section className="relative py-24 bg-white w-full overflow-hidden">
      <div className="w-full relative">
        
        {/* Header */}
        <div className="text-center mb-16 px-4">
          <p className="text-[#FF5A60] font-medium mb-3 text-sm tracking-wider uppercase">Testimonials</p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.8rem] font-bold text-[#2d3748] mb-6">
            Love Shown By Our Members
          </h2>
          <p className="text-gray-500 text-[0.95rem] max-w-[800px] mx-auto leading-relaxed">
            We're always excited to hear what our valued customers think about the services that we provide. Here are a few reviews from happy users who left us review fingerprints all over their feedback!
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative h-[320px] sm:h-[350px] md:h-[300px] w-full max-w-[1400px] mx-auto mb-10 flex items-center">
          {testimonials.map((testimonial, index) => {
            
            // Determine if card is clickable (only side cards)
            let diff = index - currentIndex;
            const len = testimonials.length;
            if (diff > len / 2) diff = diff - len;
            else if (diff < -len / 2) diff = diff + len;
            const isClickable = diff === -1 || diff === 1;

            return (
              <div 
                key={testimonial.id}
                onClick={() => isClickable && setCurrentIndex(index)}
                className={`absolute top-1/2 -translate-y-1/2 w-[85%] sm:w-[600px] p-8 md:p-12 rounded-xl transition-all duration-700 ease-in-out ${getCardStyle(index)}`}
              >
                <div className="flex flex-col items-center text-center h-full justify-center">
                  <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4">{testimonial.title}</h3>
                  <p className="text-gray-600 text-[0.95rem] leading-relaxed mb-8 italic">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="flex items-center justify-center gap-4">
                    <img 
                      src={testimonial.img} 
                      alt={testimonial.name} 
                      className="w-12 h-12 rounded-full object-cover shadow-md border-2 border-white"
                    />
                    <span className="font-semibold text-gray-800">{testimonial.name}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center items-center gap-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === index 
                  ? 'bg-[#FF5A60] scale-125' 
                  : 'bg-red-200 hover:bg-red-300'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
