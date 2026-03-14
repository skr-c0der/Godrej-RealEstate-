import React, { useEffect, useRef, useState } from 'react';

interface SectionProps {
  id: string;
  className?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  dark?: boolean;
}

const Section: React.FC<SectionProps> = ({ id, className = '', title, subtitle, children, dark = false }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id={id} 
      className={`py-16 md:py-24 ${dark ? 'bg-brand-dark text-white' : 'bg-white text-brand-dark'} ${className}`}
    >
      <div 
        ref={ref} 
        className={`container mx-auto px-4 scroll-reveal ${isVisible ? 'visible' : ''}`}
      >
        {(title || subtitle) && (
          <div className="text-center mb-16 max-w-3xl mx-auto">
            {subtitle && (
              <span className="text-brand-gold uppercase tracking-[0.2em] font-bold text-sm block mb-3">
                {subtitle}
              </span>
            )}
            {title && (
              <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
                {title}
              </h2>
            )}
            <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

export default Section;