import React from 'react';
import { PROJECT_DETAILS } from '../constants';

interface HeroProps {
  onEnquire: () => void;
}

const Hero: React.FC<HeroProps> = ({ onEnquire }) => {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[20s] hover:scale-110"
        style={{ backgroundImage: 'url("https://picsum.photos/1920/1080.webp?grayscale&blur=2")' }}
      >
         {/* Overlay */}
         <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-white pt-20">
        <h2 className="text-lg md:text-xl uppercase tracking-[0.3em] mb-4 text-brand-gold font-bold animate-in fade-in slide-in-from-bottom-4 duration-700">
          Pre-Launching
        </h2>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          {PROJECT_DETAILS.name}
        </h1>
        <p className="text-lg md:text-2xl font-light mb-8 max-w-2xl text-gray-200 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
          Experience the epitome of luxury living in {PROJECT_DETAILS.location}.
          <br />
          <span className="font-semibold text-white mt-2 block">{PROJECT_DETAILS.units} starting @ {PROJECT_DETAILS.startingPrice}</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
          <button 
            onClick={onEnquire}
            className="bg-brand-gold hover:bg-white hover:text-brand-dark text-white px-8 py-4 rounded min-w-[200px] font-bold uppercase tracking-widest transition-all duration-300 border-2 border-brand-gold"
          >
            Download Brochure
          </button>
          <button 
             onClick={onEnquire}
            className="bg-transparent hover:bg-white hover:text-black text-white border-2 border-white px-8 py-4 rounded min-w-[200px] font-bold uppercase tracking-widest transition-all duration-300"
          >
            Book Site Visit
          </button>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-white/70">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;