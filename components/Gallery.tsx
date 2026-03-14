import React from 'react';
import Section from './Section';

const Gallery: React.FC = () => {
  const images = [
    "https://picsum.photos/800/600.webp?random=10",
    "https://picsum.photos/800/600.webp?random=11",
    "https://picsum.photos/800/600.webp?random=12",
    "https://picsum.photos/800/600.webp?random=13",
    "https://picsum.photos/800/600.webp?random=14",
    "https://picsum.photos/800/600.webp?random=15",
  ];

  return (
    <Section id="gallery" title="Gallery" subtitle="Visual Tour">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((src, idx) => (
          <div key={idx} className="relative group overflow-hidden rounded-lg aspect-w-4 aspect-h-3">
             <img 
               src={src} 
               alt={`Gallery ${idx}`} 
               className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-110"
             />
             <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
               <span className="text-white border border-white px-4 py-2 uppercase text-sm tracking-widest">View</span>
             </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Gallery;