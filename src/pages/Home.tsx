import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import WelcomeSection from '../components/WelcomeSection';
import MembersSection from '../components/MembersSection';
import SuccessStories from '../components/SuccessStories';
import FeaturesSection from '../components/FeaturesSection';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import PricingSection from '../components/PricingSection';
import Footer from '../components/Footer';
import designImg from '../assets/design.png';

const Home: React.FC = () => {
  return (
    <div 
      className="relative min-h-screen"
      style={{ 
        backgroundImage: `url(${designImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <Navbar />
      <Hero />
      <WelcomeSection />
      <MembersSection />
      <SuccessStories />
      <FeaturesSection />
      <HowItWorks />
      <Testimonials />
      <PricingSection />
      <Footer />
    </div>
  );
};

export default Home;
