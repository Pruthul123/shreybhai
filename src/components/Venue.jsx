import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import { weddingData } from '../data/weddingData';

export default function Venue() {
  return (
    <section id="venues" className="venues-section section-pad">
      <div className="container">
        <motion.div
          className="section-heading-block"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow eyebrow--brass">Locations &amp; Directions</p>
          <h2 className="heading-editorial section-title">Celebration Venues</h2>
          <div className="brass-rule" />
          <p className="section-subtitle">
            Three serene destinations across Gujarat welcoming family and guests.
          </p>
        </motion.div>

        <div className="venues-grid">
          {weddingData.venues.map((venue, index) => {
            const isRoyal = venue.accent === 'royal';
            return (
              <motion.article
                key={venue.id}
                className={`venue-card ${isRoyal ? 'venue-card--royal' : ''}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
              >
                <div className="venue-media">
                  <img
                    src={venue.image}
                    alt={venue.imageAlt}
                    loading="lazy"
                    className="venue-media-img graded-artwork"
                  />
                  <div className={`venue-media-scrim ${isRoyal ? 'venue-media-scrim--royal' : ''}`} />
                  <span className="venue-date-pill">
                    <MapPin size={13} />
                    {venue.datesLabel}
                  </span>
                </div>

                <div className="venue-body">
                  <div>
                    <h3 className="heading-editorial venue-name">{venue.name}</h3>
                    <p className="venue-events-label">{venue.eventsLabel}</p>
                    <p className="venue-address">{venue.address}</p>
                  </div>

                  <a
                    href={venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={isRoyal ? 'btn-wedding-outline' : 'btn-secondary'}
                    style={{ width: '100%' }}
                  >
                    <Navigation size={15} />
                    Get Directions
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
