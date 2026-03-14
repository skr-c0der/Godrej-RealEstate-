import React, { useState } from 'react';
import { X, CheckCircle, Smartphone, Mail, User } from 'lucide-react';
import { CONTACT_NUMBER } from '../constants';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EnquiryModal: React.FC<EnquiryModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate backend call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        onClose();
        setFormData({ name: '', email: '', phone: '' });
      }, 3000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl relative overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-300 max-h-[90vh] md:max-h-auto">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-gray-100 hover:bg-gray-200 text-gray-600 p-2 rounded-full transition-all duration-300 hover:rotate-90"
        >
          <X size={20} />
        </button>

        {/* Left Side - Image Panel (Desktop) */}
        <div className="hidden md:flex md:w-5/12 bg-gray-900 relative flex-col justify-end p-10 text-white overflow-hidden">
          <img
            src="https://picsum.photos/600/800.webp?random=99"
            alt="Luxury Living"
            className="absolute inset-0 w-full h-full object-cover opacity-70 transition-transform duration-[10s] hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
          
          <div className="relative z-10 space-y-4">
            <div className="w-12 h-1 bg-brand-gold rounded-full"></div>
            <div>
              <h3 className="text-3xl font-serif font-bold leading-tight">Pre-Launch <br/><span className="text-brand-gold">Benefits</span></h3>
            </div>
            <ul className="space-y-2 text-sm text-gray-300 font-light">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full"></span>
                Priority Allocation
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full"></span>
                Pre-Launch Prices
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full"></span>
                Exclusive Site Visit
              </li>
            </ul>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-7/12 p-8 md:p-12 bg-white relative overflow-y-auto">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6 animate-in zoom-in duration-300">
                <CheckCircle className="text-green-500 w-10 h-10" />
              </div>
              <h4 className="text-2xl font-serif font-bold text-gray-800 mb-2">Enquiry Sent!</h4>
              <p className="text-gray-500 mb-8 max-w-xs mx-auto">
                Thank you for your interest. Our sales expert will get in touch with you shortly.
              </p>
              <div className="bg-gray-50 px-6 py-3 rounded-lg border border-gray-100">
                 <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Support Line</p>
                 <p className="text-lg font-bold text-brand-dark">{CONTACT_NUMBER}</p>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col justify-center">
              <div className="text-center md:text-left mb-8">
                <span className="text-brand-gold font-bold uppercase tracking-widest text-xs mb-2 block">Limited Time Offer</span>
                <h3 className="text-3xl font-serif font-bold text-gray-900 mb-2">Enquire Now</h3>
                <p className="text-gray-500">Download Brochure & Floor Plans</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1">
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-brand-gold transition-colors" size={20} />
                    <input
                      type="text"
                      required
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand-gold/20 focus:border-brand-gold outline-none transition-all placeholder:text-gray-400"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-brand-gold transition-colors" size={20} />
                    <input
                      type="email"
                      required
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand-gold/20 focus:border-brand-gold outline-none transition-all placeholder:text-gray-400"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="relative group">
                    <Smartphone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-brand-gold transition-colors" size={20} />
                    <div className="flex">
                       <span className="absolute left-12 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm font-medium border-r border-gray-300 pr-2 h-5 flex items-center">
                         +91
                       </span>
                       <input
                        type="tel"
                        required
                        pattern="[0-9]{10}"
                        className="w-full pl-24 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand-gold/20 focus:border-brand-gold outline-none transition-all placeholder:text-gray-400"
                        placeholder="Mobile Number"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-brand-dark text-white py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-black hover:shadow-lg hover:shadow-brand-gold/20 transition-all duration-300 relative overflow-hidden group"
                >
                  <span className={`relative z-10 flex items-center justify-center gap-2 ${loading ? 'opacity-0' : 'opacity-100'}`}>
                    Submit Enquiry
                  </span>
                  {loading && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    </span>
                  )}
                  <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
                </button>
                
                <p className="text-[10px] text-gray-400 text-center leading-tight">
                  By clicking submit, you agree to our Terms & Conditions and Privacy Policy. 
                </p>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnquiryModal;