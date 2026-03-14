import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Download } from 'lucide-react';
import { NAV_LINKS, CONTACT_NUMBER, CONTACT_NUMBER_CLEAN, WHATSAPP_TEXT } from '../constants';

interface NavbarProps {
  onEnquire: () => void;
}

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" className="fill-current">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const Navbar: React.FC<NavbarProps> = ({ onEnquire }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappLink = `https://wa.me/${CONTACT_NUMBER_CLEAN}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;

  return (
    <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-gradient-to-b from-black/70 to-transparent py-4 text-white'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <div className={`text-2xl font-serif font-bold tracking-widest ${scrolled ? 'text-brand-dark' : 'text-white drop-shadow-md'}`}>
          GODREJ<span className="text-brand-gold">.</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className={`text-xs font-bold uppercase tracking-widest hover:text-brand-gold transition-colors ${scrolled ? 'text-gray-800' : 'text-white'}`}
            >
              {link.label}
            </a>
          ))}
          
          <button 
            onClick={onEnquire}
            className={`flex items-center gap-2 px-5 py-2 rounded-full border transition-all duration-300 group ${
              scrolled 
                ? 'border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-white' 
                : 'border-white text-white hover:bg-white hover:text-brand-dark'
            }`}
          >
            <Download size={16} className="group-hover:scale-110 transition-transform" />
            <span className="uppercase text-xs font-bold tracking-wider">Brochure</span>
          </button>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer" 
            className="flex items-center gap-2 bg-[#25D366] text-white px-5 py-2 rounded-full shadow-lg hover:bg-[#1dbf57] hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
          >
            <WhatsAppIcon />
            <span className="uppercase text-xs font-bold tracking-wider">WhatsApp</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center gap-4">
          <a href={`tel:${CONTACT_NUMBER_CLEAN}`} className="bg-brand-gold text-white p-2 rounded-full shadow-md animate-pulse">
            <Phone size={20} />
          </a>
          <button onClick={() => setIsOpen(!isOpen)} className={`${scrolled ? 'text-brand-dark' : 'text-white'}`}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 flex flex-col py-6 px-6 animate-in slide-in-from-top-5">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className="py-3 border-b border-gray-100 text-gray-800 font-medium hover:text-brand-gold"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          
          <div className="flex flex-col gap-3 mt-6">
            <button 
              onClick={() => {
                onEnquire();
                setIsOpen(false);
              }}
              className="flex items-center justify-center gap-2 w-full border-2 border-brand-gold text-brand-gold py-3 rounded-lg font-bold uppercase tracking-wider hover:bg-brand-gold hover:text-white transition-colors"
            >
              <Download size={18} />
              Download Brochure
            </button>
            
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white py-3 rounded-lg font-bold uppercase tracking-wider hover:bg-[#1dbf57] transition-colors"
            >
              <WhatsAppIcon />
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;