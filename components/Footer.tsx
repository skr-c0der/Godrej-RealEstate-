import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, ArrowRight } from 'lucide-react';
import { NAV_LINKS, CONTACT_NUMBER, CONTACT_NUMBER_CLEAN } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-gray-400 border-t border-gray-800 font-sans">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <h3 className="text-3xl font-serif text-white font-bold tracking-wider">
              GODREJ<span className="text-brand-gold">.</span>
            </h3>
            <p className="text-sm leading-relaxed text-gray-500">
              Experience the pinnacle of luxury living in North Bangalore. 
              Thoughtfully designed homes that offer a perfect blend of comfort and elegance.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-brand-gold hover:text-white transition-colors duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-brand-gold hover:text-white transition-colors duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-brand-gold hover:text-white transition-colors duration-300">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6 border-b border-gray-800 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="group flex items-center text-gray-500 hover:text-brand-gold transition-all duration-300 text-sm"
                  >
                    <ArrowRight size={14} className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold uppercase tracking-widest mb-6 border-b border-gray-800 pb-2 inline-block">Contact Us</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="bg-gray-800 p-3 rounded-lg group-hover:bg-brand-gold group-hover:text-white transition-colors duration-300 shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h5 className="text-white font-semibold mb-1 text-sm uppercase tracking-wide">Site Address</h5>
                    <p className="text-sm text-gray-500 leading-relaxed">Near International Airport Road, North Bangalore, Karnataka 562300</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group">
                  <div className="bg-gray-800 p-3 rounded-lg group-hover:bg-brand-gold group-hover:text-white transition-colors duration-300 shrink-0">
                     <Mail size={20} />
                  </div>
                  <div>
                    <h5 className="text-white font-semibold mb-1 text-sm uppercase tracking-wide">Email Address</h5>
                    <a href="mailto:sales@godrej-upcoming.com" className="text-sm text-gray-500 hover:text-white transition-colors">
                      sales@godrej-upcoming.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="bg-gray-800 p-3 rounded-lg group-hover:bg-brand-gold group-hover:text-white transition-colors duration-300 shrink-0">
                     <Phone size={20} />
                  </div>
                  <div>
                    <h5 className="text-white font-semibold mb-1 text-sm uppercase tracking-wide">Phone Number</h5>
                    <a href={`tel:${CONTACT_NUMBER_CLEAN}`} className="text-lg font-bold text-brand-gold hover:text-white transition-colors">
                      {CONTACT_NUMBER}
                    </a>
                    <p className="text-xs text-gray-600 mt-1">Available 24/7 for enquiry</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 bg-black/30">
        <div className="container mx-auto px-4 py-8">
           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-xs text-gray-600">
              <div className="max-w-4xl text-justify">
                <span className="font-bold text-gray-500 block mb-1">Disclaimer:</span> 
                The content is for information purposes only and does not constitute an offer to avail of any service. Prices mentioned are subject to change without notice and properties mentioned are subject to availability. Images for representation purposes only. This is the official website of authorized marketing partner. We share data with rera registered brokers/companies.
              </div>
              <div className="whitespace-nowrap flex-shrink-0">
                © {new Date().getFullYear()} Godrej Bangalore. All rights reserved.
              </div>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;