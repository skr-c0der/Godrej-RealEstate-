import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Overview from './components/Overview';
import Amenities from './components/Amenities';
import Gallery from './components/Gallery';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import StickyActions from './components/StickyActions';
import EnquiryModal from './components/EnquiryModal';
import AIChatWidget from './components/AIChatWidget';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    // Check if user has already seen the modal in this session
    const hasSeenModal = sessionStorage.getItem('hasSeenEnquiryModal');
    
    if (!hasSeenModal) {
      // Trigger modal after 3 seconds for first-time entry
      const timer = setTimeout(() => {
        setIsModalOpen(true);
        sessionStorage.setItem('hasSeenEnquiryModal', 'true');
      }, 3500);

      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <div className="min-h-screen relative">
      <Navbar onEnquire={openModal} />
      
      <main>
        <Hero onEnquire={openModal} />
        <Overview />
        <Amenities />
        <Pricing onEnquire={openModal} />
        <Gallery />
        <Contact />
      </main>

      <Footer />
      
      {/* Interactive Elements */}
      <StickyActions />
      <AIChatWidget />
      <EnquiryModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
};

export default App;