import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingArtwork, weddingData } from '../data/weddingData';

export default function OpeningReveal({ isOpen, onEnter }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="opening-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Opening"
        >
          <motion.div
            className="opening-card"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -16 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Fine-art botanical gouache floral frame */}
            <img
              src={weddingArtwork.floralVignette}
              alt=""
              aria-hidden="true"
              className="opening-floral-bg graded-artwork"
            />
            <div className="opening-inner-scrim">
              <motion.p
                className="eyebrow"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.25 }}
              >
                {weddingData.opening.overline}
              </motion.p>

              <motion.div
                className="opening-names-wrap"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.4 }}
              >
                <h1 className="names-script opening-names">{weddingData.couple.groom}</h1>
                <p className="opening-amp">&amp;</p>
                <h1 className="names-script opening-names">{weddingData.couple.bride}</h1>
              </motion.div>

              <motion.div
                className="brass-rule"
                initial={{ opacity: 0, scaleX: 0.4 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.55 }}
              />

              <motion.p
                className="heading-editorial opening-date"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.62 }}
              >
                {weddingData.weddingDate.shortDisplay}
              </motion.p>

              <motion.p
                className="opening-tagline"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.72 }}
              >
                {weddingData.opening.tagline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.85 }}
              >
                <button
                  type="button"
                  className="btn-primary"
                  onClick={onEnter}
                  aria-label="Open wedding invitation"
                >
                  {weddingData.opening.ctaLabel}
                </button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
