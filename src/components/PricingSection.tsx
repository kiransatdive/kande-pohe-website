import React from 'react';
import { Check, Star, Megaphone } from 'lucide-react';

const plans = [
  {
    name: 'FREE',
    icon: <Megaphone className="w-8 h-8 text-[#F97316] group-hover:text-white transition-colors mb-2" />,
    price: '0',
    duration: 'for 1 Month',
    buttonClass: 'bg-white text-gray-800 border-2 border-gray-100 shadow-sm group-hover:border-transparent group-hover:text-[#F97316] group-hover:shadow-md transition-colors',
    cardClass: 'bg-white text-gray-700 border-2 border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] group hover:bg-[#F97316] hover:border-transparent hover:text-white hover:-translate-y-2 hover:shadow-2xl',
    headerClass: 'text-[#F97316] group-hover:text-white transition-colors',
    priceClass: 'text-gray-800 group-hover:text-white transition-colors',
    dividerClass: 'border-gray-100 group-hover:border-white/30 transition-colors',
    checkClass: 'text-[#F97316] group-hover:text-white transition-colors',
    valueClass: 'text-gray-500 font-normal group-hover:text-white/90 transition-colors',
    features: [
      { name: 'Profile Duration', value: '365 Days' },
      { name: 'Contacts', value: '0' },
      { name: 'Personalized Messages', value: '0' },
      { name: 'Privacy Settings', value: 'No' },
      { name: 'Customer Support', value: 'No' },
    ]
  },
  {
    name: 'SILVER',
    price: '1',
    duration: 'for 3 Months',
    buttonClass: 'bg-white text-gray-800 border-2 border-gray-100 shadow-sm group-hover:border-transparent group-hover:text-[#22C55E] group-hover:shadow-md transition-colors',
    cardClass: 'bg-white text-gray-700 border-2 border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] group hover:bg-[#22C55E] hover:border-transparent hover:text-white hover:-translate-y-2 hover:shadow-2xl',
    headerClass: 'text-[#F5B041] group-hover:text-white transition-colors', // Gold/Yellow
    priceClass: 'text-gray-800 group-hover:text-white transition-colors',
    dividerClass: 'border-gray-100 group-hover:border-white/30 transition-colors',
    checkClass: 'text-[#3B82F6] group-hover:text-white transition-colors',
    valueClass: 'text-gray-500 font-normal group-hover:text-white/90 transition-colors',
    features: [
      { name: 'Profile Duration', value: '365 Days' },
      { name: 'Contacts', value: '100' },
      { name: 'Personalized Messages', value: '100' },
      { name: 'Privacy Settings', value: 'Yes' },
      { name: 'Customer Support', value: 'Yes' },
    ]
  },
  {
    name: 'GOLD',
    originalPrice: '2,400',
    discount: '25% OFF',
    price: '1,800',
    duration: 'for 6 Months',
    highlighted: true,
    buttonClass: 'bg-white text-gray-800 border-2 border-gray-100 shadow-sm group-hover:border-transparent group-hover:text-[#3B82F6] group-hover:shadow-md transition-colors',
    cardClass: 'bg-white text-gray-700 border-2 border-gray-100 shadow-[0_15px_40px_rgba(0,0,0,0.08)] z-10 group hover:bg-[#3B82F6] hover:border-transparent hover:text-white hover:-translate-y-2 hover:shadow-2xl',
    headerClass: 'text-[#3B82F6] group-hover:text-white transition-colors',
    priceClass: 'text-gray-800 group-hover:text-white transition-colors',
    dividerClass: 'border-gray-100 group-hover:border-white/30 transition-colors',
    checkClass: 'text-[#3B82F6] group-hover:text-white transition-colors',
    valueClass: 'text-gray-500 font-normal group-hover:text-white/90 transition-colors',
    features: [
      { name: 'Profile Duration', value: '365 Days' },
      { name: 'Contacts', value: '200' },
      { name: 'Personalized Messages', value: '200' },
      { name: 'Privacy Settings', value: 'Yes' },
      { name: 'Customer Support', value: 'Yes' },
    ]
  },
  {
    name: 'PLATINUM',
    originalPrice: '3,600',
    discount: '33% OFF',
    price: '2,400',
    duration: 'for 1 Year',
    buttonClass: 'bg-white text-gray-800 border-2 border-gray-100 shadow-sm group-hover:border-transparent group-hover:text-[#EF4444] group-hover:shadow-md transition-colors',
    cardClass: 'bg-white text-gray-700 border-2 border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] group hover:bg-[#EF4444] hover:border-transparent hover:text-white hover:-translate-y-2 hover:shadow-2xl',
    headerClass: 'text-[#EF4444] group-hover:text-white transition-colors', // Red
    priceClass: 'text-gray-800 group-hover:text-white transition-colors',
    dividerClass: 'border-gray-100 group-hover:border-white/30 transition-colors',
    checkClass: 'text-[#3B82F6] group-hover:text-white transition-colors',
    valueClass: 'text-gray-500 font-normal group-hover:text-white/90 transition-colors',
    features: [
      { name: 'Profile Duration', value: '365 Days' },
      { name: 'Contacts', value: '500' },
      { name: 'Personalized Messages', value: '500' },
      { name: 'Privacy Settings', value: 'Yes' },
      { name: 'Customer Support', value: 'Yes' },
    ]
  }
];

const PricingSection: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50 w-full">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-[#FF5A60] font-medium mb-3 uppercase tracking-wide text-sm">Subscription Plan</p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.8rem] font-bold text-[#2d3748] mb-6">
            Choose Your Perfect Plan
          </h2>
          <div className="w-16 h-1 bg-[#E91E63] mx-auto"></div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 items-stretch">
          {plans.map((plan) => (
            <div 
              key={plan.name} 
              className={`relative rounded-2xl p-8 flex flex-col items-center text-center transition-all duration-300 h-full hover:z-50 ${plan.cardClass}`}
            >
              {/* Star Badge for Highlighted Plan */}
              {plan.highlighted && (
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#FFC107] rounded-xl flex items-center justify-center transform rotate-12 shadow-lg z-20">
                  <Star className="w-7 h-7 text-white fill-white" />
                </div>
              )}

              {/* Plan Header */}
              <h3 className={`text-2xl font-bold uppercase tracking-wider mb-6 ${plan.headerClass}`}>
                {plan.name}
              </h3>
              
              {plan.icon && plan.icon}

              {/* Original Price & Discount */} 
              {(plan.originalPrice || plan.discount) && (
                <div className="flex items-center justify-center gap-2 mb-1 text-sm font-medium">
                  {plan.originalPrice && (
                    <span className="opacity-70 line-through">₹{plan.originalPrice}</span>
                  )}
                  {plan.discount && (
                    <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-bold">
                      {plan.discount}
                    </span>
                  )}
                </div>
              )}

              {/* Main Price */}
              <div className="mb-2 flex items-start justify-center">
                <span className={`text-2xl font-bold mt-1 ${plan.priceClass}`}>₹</span>
                <span className={`text-5xl font-extrabold ${plan.priceClass}`}>{plan.price}</span>
              </div>
              <p className={`text-sm mb-8 transition-colors ${plan.priceClass === 'text-white' ? 'opacity-90' : 'text-gray-500 group-hover:text-white/90'}`}>
                {plan.duration}
              </p>

              {/* Get Started Button */}
              <button className={`w-full mt-auto py-3.5 rounded-lg font-bold transition-all mb-8 ${plan.buttonClass}`}>
                Get started
              </button>

              {/* Divider */}
              <div className={`w-full border-t mb-8 opacity-50 ${plan.dividerClass}`}></div>

              {/* Features List */}
              <ul className="w-full space-y-4 text-left">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <Check className={`w-5 h-5 mr-3 shrink-0 ${plan.checkClass}`} />
                    <span className="text-sm font-medium">
                      {feature.name}: <span className={plan.valueClass}>{feature.value}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PricingSection;
