import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import OpeningReveal from './components/OpeningReveal';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Invitation from './components/Invitation';
import Events from './components/Events';
import WeddingDetails from './components/WeddingDetails';
import Venue from './components/Venue';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [showOpening, setShowOpening] = useState(true);

  useEffect(() => {
    if (showOpening) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showOpening]);

  const handleEnterInvitation = () => {
    setShowOpening(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <OpeningReveal isOpen={showOpening} onEnter={handleEnterInvitation} />

      <div className="site-shell" aria-hidden={showOpening}>
        <Navbar />
        <main>
          <Hero />
          <Invitation />
          <Events />
          <WeddingDetails />
          <Venue />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
