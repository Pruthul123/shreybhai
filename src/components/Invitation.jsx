import React from 'react';
import { motion } from 'framer-motion';
import { weddingArtwork, weddingData } from '../data/weddingData';

export default function Invitation() {
  const { blessing } = weddingData;

  return (
    <section id="invitation" className="blessing-section section-pad">
      <div className="container-narrow">
        <motion.div
          className="blessing-stationery-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={weddingArtwork.floralVignette}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="blessing-floral-frame graded-artwork"
          />

          <div className="blessing-paper-inner">
            <p className="eyebrow eyebrow--brass">Sacred Blessing &amp; Invitation</p>

            <p className="blessing-invocation">{blessing.invocation}</p>

            <p className="blessing-grace">{blessing.graceLine}</p>

            <h2 className="heading-editorial blessing-gurus">{blessing.gurus}</h2>

            <div className="brass-rule" />

            <p className="blessing-hosts">{blessing.hosts}</p>
            <p className="heading-editorial blessing-invite-line">
              {blessing.invitationLine}
            </p>

            <p className="blessing-address">{blessing.homeAddress}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
