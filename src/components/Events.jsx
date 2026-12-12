import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';
import CelebrationCarousel from './CelebrationCarousel';
import EventDetailsModal from './EventDetailsModal';

export default function Events() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <section id="celebrations" className="events-section section-pad">
      <div className="container">
        <motion.div
          className="section-heading-block"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow eyebrow--brass">31 December 2026 – 3 January 2027</p>
          <h2 className="heading-editorial section-title">Our Celebrations</h2>
          <div className="brass-rule" />
          <p className="section-subtitle">
            Four days of sacred traditions, joyful gatherings, and cherished family celebrations.
          </p>
        </motion.div>
      </div>

      <CelebrationCarousel
        events={weddingData.events}
        onSelectEvent={(event) => setSelectedEvent(event)}
      />

      <EventDetailsModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </section>
  );
}
