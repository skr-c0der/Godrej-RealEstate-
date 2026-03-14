import React from 'react';
import Section from './Section';
import { Waves, Dumbbell, Trees, ShieldCheck, Car, Coffee, Gamepad2, Users } from 'lucide-react';

const amenitiesList = [
  { icon: <Waves size={32} />, title: "Swimming Pool" },
  { icon: <Dumbbell size={32} />, title: "World-Class Gym" },
  { icon: <Trees size={32} />, title: "Landscaped Gardens" },
  { icon: <ShieldCheck size={32} />, title: "24/7 Security" },
  { icon: <Car size={32} />, title: "Ample Parking" },
  { icon: <Coffee size={32} />, title: "Clubhouse & Cafe" },
  { icon: <Gamepad2 size={32} />, title: "Indoor Games" },
  { icon: <Users size={32} />, title: "Community Hall" },
];

const Amenities: React.FC = () => {
  return (
    <Section id="amenities" title="World Class Amenities" subtitle="Lifestyle" dark>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {amenitiesList.map((item, index) => (
          <div 
            key={index} 
            className="group bg-white/5 border border-white/10 p-8 rounded-xl text-center hover:bg-brand-gold hover:border-brand-gold transition-all duration-300 hover:-translate-y-2 cursor-pointer"
          >
            <div className="text-brand-gold mb-4 mx-auto flex justify-center group-hover:text-white transition-colors">
              {item.icon}
            </div>
            <h3 className="text-lg font-semibold text-gray-200 group-hover:text-white transition-colors">
              {item.title}
            </h3>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Amenities;