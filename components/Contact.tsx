import React from 'react';
import Section from './Section';
import { MapPin, Phone, Mail } from 'lucide-react';
import { CONTACT_NUMBER } from '../constants';

const Contact: React.FC = () => {
  return (
    <Section id="location" title="Visit Us" subtitle="Location & Contact" className="bg-gray-50">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Map Placeholder */}
        <div className="bg-white p-2 rounded-xl shadow-lg h-[400px]">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.665328849767!2d77.5945627!3d12.9715987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1698765432100!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0, borderRadius: '0.5rem' }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col justify-center space-y-8 p-8 bg-white rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-start gap-4">
             <div className="bg-brand-gold/10 p-3 rounded-full text-brand-gold">
               <MapPin size={24} />
             </div>
             <div>
               <h4 className="text-lg font-bold text-brand-dark mb-1">Site Address</h4>
               <p className="text-gray-600">Near International Airport Road,<br/>North Bangalore, Karnataka 562300</p>
             </div>
          </div>

          <div className="flex items-start gap-4">
             <div className="bg-brand-gold/10 p-3 rounded-full text-brand-gold">
               <Phone size={24} />
             </div>
             <div>
               <h4 className="text-lg font-bold text-brand-dark mb-1">Phone</h4>
               <a href="tel:+918983699159" className="text-gray-600 hover:text-brand-gold transition-colors text-lg font-semibold">{CONTACT_NUMBER}</a>
             </div>
          </div>

          <div className="flex items-start gap-4">
             <div className="bg-brand-gold/10 p-3 rounded-full text-brand-gold">
               <Mail size={24} />
             </div>
             <div>
               <h4 className="text-lg font-bold text-brand-dark mb-1">Email</h4>
               <a href="mailto:sales@godrej-upcoming.com" className="text-gray-600 hover:text-brand-gold transition-colors">sales@godrej-upcoming.com</a>
             </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
             <p className="text-sm text-gray-500 italic">
               RERA Registration No: PRM/KA/RERA/1251/309/PR/123456 (Applied)
             </p>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;