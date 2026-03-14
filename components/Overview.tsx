import React from 'react';
import Section from './Section';
import { PROJECT_DETAILS } from '../constants';

const Overview: React.FC = () => {
  return (
    <Section id="overview" title="The Epitome of Luxury" subtitle="Project Overview">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
          <p>
            Welcome to <strong className="text-brand-dark">{PROJECT_DETAILS.name}</strong>, where luxury meets tranquility. 
            Spread across {PROJECT_DETAILS.landArea} of pristine land in the heart of {PROJECT_DETAILS.location}, 
            this project redefines urban living.
          </p>
          <p>
            Designed by world-renowned architects, every apartment offers panoramic views, abundant natural light, 
            and cross ventilation. With 80% open spaces and curated amenities, it is not just a home, but a retreat.
          </p>
          <ul className="grid grid-cols-2 gap-4 mt-8">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-brand-gold rounded-full"></span>
              <span>{PROJECT_DETAILS.landArea} Land Area</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-brand-gold rounded-full"></span>
              <span>{PROJECT_DETAILS.units} Units</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-brand-gold rounded-full"></span>
              <span>80% Open Space</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-brand-gold rounded-full"></span>
              <span>50+ Amenities</span>
            </li>
          </ul>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-brand-gold/10 transform translate-x-4 translate-y-4 rounded-lg"></div>
          <img 
            src="https://picsum.photos/600/400.webp?random=1" 
            alt="Project Overview" 
            className="rounded-lg shadow-xl w-full relative z-10 hover:scale-[1.02] transition-transform duration-500"
          />
        </div>
      </div>
    </Section>
  );
};

export default Overview;