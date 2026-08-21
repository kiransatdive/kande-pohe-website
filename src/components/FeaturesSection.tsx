import safeIcon from '../assets/safe icon.png';
import nearbyIcon from '../assets/nearby.png';
import innovativeIcon from '../assets/innovative.png';

const FeaturesSection: React.FC = () => {
  return (
    <section className="relative py-20 bg-white w-full">
      <div className="max-w-[1200px] mx-auto px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-2">What Sets Us Apart</h2>
          <div className="w-16 h-1 bg-[#E91E63] mx-auto mt-4"></div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          
          {/* Feature 1: Safe and Secure */}
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 mb-6 relative">
              <img src={safeIcon} alt="Safe and Secure" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Safe and Secure</h3>
            <p className="text-gray-500 text-[0.95rem] leading-relaxed">
              We ensure that all your private information including contact number and photos are safe with us. We use best in class technology to protect you from online threats
            </p>
          </div>

          {/* Feature 2: Innovative */}
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 mb-6 relative">
              <img src={innovativeIcon} alt="Innovative" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Innovative</h3>
            <p className="text-gray-500 text-[0.95rem] leading-relaxed">
              We understand you as a person, understand your individual as well as your families expectations and provide suitable matches, through our innnovative & secret matching algorithm
            </p>
          </div>

          {/* Feature 3: Nearby Matches */}
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 mb-6 relative">
              <img src={nearbyIcon} alt="Nearby Matches" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Nearby Matches</h3>
            <p className="text-gray-500 text-[0.95rem] leading-relaxed">
              Distance does matter! Hence, we came up with an idea of suggesting you nearby matches. Now find thousands of nearby matches within your community
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
