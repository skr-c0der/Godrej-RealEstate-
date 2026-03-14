import React from 'react';
import Section from './Section';
import { PRICING_PLANS } from '../constants';

interface PricingProps {
  onEnquire: () => void;
}

const Pricing: React.FC<PricingProps> = ({ onEnquire }) => {
  return (
    <Section id="pricing" title="Configuration & Pricing" subtitle="Choose Your Home">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PRICING_PLANS.map((plan, index) => (
          <div 
            key={index} 
            className={`relative p-6 rounded-xl border transition-all duration-300 hover:shadow-2xl ${index === 1 ? 'border-brand-gold shadow-xl scale-105 z-10 bg-white' : 'border-gray-200 bg-gray-50 hover:bg-white'}`}
          >
             {index === 1 && (
               <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-brand-gold text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                 Best Seller
               </div>
             )}
            <h3 className="text-xl font-bold text-brand-dark mb-2">{plan.type}</h3>
            <p className="text-gray-500 text-sm mb-6">{plan.size}</p>
            <div className="border-t border-b border-gray-100 py-6 mb-6">
              <p className="text-2xl font-serif font-bold text-brand-gold">{plan.price}</p>
            </div>
            <button 
              onClick={onEnquire}
              className={`w-full py-3 rounded font-semibold uppercase text-sm tracking-wide transition-colors ${index === 1 ? 'bg-brand-dark text-white hover:bg-black' : 'bg-transparent border border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white'}`}
            >
              Price Breakup
            </button>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Pricing;