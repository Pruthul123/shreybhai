import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { weddingArtwork, weddingData } from '../data/weddingData';
import Countdown from './Countdown';

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const artworkY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const scrollToInvitation = () => {
    document.getElementById('invitation')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" ref={sectionRef} className="hero-section">
      {/* Full-bleed luxury royal palace & temple courtyard illustration */}
      <motion.div className="hero-media-layer" style={{ y: artworkY }} aria-hidden="true">
        <img
          src={weddingArtwork.heroCourtyard}
          alt=""
          className="hero-media-img graded-artwork"
        />
        <div className="hero-media-scrim" />
      </motion.div>

      <div className="container hero-container">
        <motion.div
          className="hero-editorial-panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">{weddingData.hero.label}</p>

          <div className="hero-names-group">
            <h1 className="names-script hero-name">{weddingData.couple.groom}</h1>
            <p className="hero-amp">&amp;</p>
            <h1 className="names-script hero-name">{weddingData.couple.bride}</h1>
          </div>

          <span className="hero-date-pill">{weddingData.weddingDate.display}</span>

          <div className="brass-rule" />

          <div className="hero-invited-by">
            <span className="hero-invited-label">{weddingData.hero.invitedByLabel}</span>
            <p className="heading-editorial hero-hosts-name">
              {weddingData.hero.hostsSummary}
            </p>
          </div>

          <Countdown />

          <button
            type="button"
            className="hero-scroll-cue"
            onClick={scrollToInvitation}
            aria-label="Scroll to Sacred Blessing and Invitation"
          >
            <span>Explore the Celebrations</span>
            <ChevronDown size={16} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
