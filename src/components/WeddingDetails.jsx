import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { weddingArtwork, weddingData } from '../data/weddingData';

export default function WeddingDetails() {
  const weddingEvent = weddingData.events[3];

  return (
    <section id="wedding-ceremony" className="wedding-editorial-section">
      {/* Full-bleed Illuminated Mandir Night Artwork */}
      <div className="wedding-media-backdrop" aria-hidden="true">
        <img
          src={weddingArtwork.weddingMandir}
          alt=""
          loading="lazy"
          className="wedding-media-img graded-artwork"
        />
        <div className="wedding-media-scrim" />
      </div>

      <div className="container wedding-editorial-container">
        <motion.div
          className="wedding-editorial-card"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="wedding-badge-row">
            <Calendar size={14} />
            <span>The Main Ceremony · {weddingEvent.date}</span>
          </div>

          <p className="wedding-invocation">{weddingEvent.invocation}</p>

          <p className="wedding-grace">
            {weddingEvent.graceIntro}
            <br />
            <strong>{weddingEvent.gurus}</strong>
          </p>

          <h2 className="heading-editorial wedding-title">{weddingEvent.title}</h2>
          <p className="wedding-date-sub">{weddingEvent.date}</p>

          <div className="brass-rule" />

          <p className="wedding-invite-lead">{weddingEvent.inviteLead}</p>
          <p className="wedding-invite-text">{weddingEvent.inviteText}</p>

          <div className="wedding-couple-lineage">
            <div className="wedding-lineage-col">
              <h3 className="names-script wedding-person-name">
                {weddingEvent.coupleDetail.groom}
              </h3>
              <p className="wedding-origin">({weddingEvent.coupleDetail.groomOrigin})</p>
              <p className="wedding-lineage-text">
                {weddingEvent.coupleDetail.groomLineageLabel}
                <br />
                <strong>{weddingEvent.coupleDetail.groomLineage}</strong>
              </p>
            </div>

            <div className="wedding-with-word">with</div>

            <div className="wedding-lineage-col">
              <h3 className="names-script wedding-person-name">
                {weddingEvent.coupleDetail.bride}
              </h3>
              <p className="wedding-origin">({weddingEvent.coupleDetail.brideOrigin})</p>
              <p className="wedding-lineage-text">
                {weddingEvent.coupleDetail.brideLineageLabel}
                <br />
                <strong>{weddingEvent.coupleDetail.brideLineage}</strong>
              </p>
            </div>
          </div>

          <div className="wedding-panels-grid">
            <div className="wedding-dark-panel">
              <p className="wedding-panel-heading">
                <Clock size={14} />
                {weddingEvent.scheduleHeading}
              </p>
              <div className="wedding-timings-list">
                {weddingEvent.timings.map((item) => (
                  <div key={item.label} className="wedding-timing-item">
                    <span className="wedding-timing-label">{item.label}</span>
                    <span className="wedding-timing-time">{item.time}</span>
                    {item.note && <span className="wedding-timing-note">{item.note}</span>}
                  </div>
                ))}
              </div>
            </div>

            <div className="wedding-dark-panel">
              <p className="wedding-panel-heading">
                <MapPin size={14} />
                Venue
              </p>
              <h4 className="heading-editorial wedding-venue-name">
                {weddingEvent.venue.name}
              </h4>
              <p className="wedding-venue-address">
                {weddingEvent.venue.addressLines.join(', ')}
              </p>

              <div className="wedding-hosts-inline">
                {weddingData.hosts.map((host) => (
                  <a key={host.name} href={host.phoneHref} className="wedding-host-link">
                    <Phone size={13} />
                    <span>
                      <strong>{host.name}</strong> — {host.phoneDisplay}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <p className="wedding-closing-note">{weddingEvent.closingNote}</p>
          <p className="wedding-gift-note">{weddingEvent.giftNote}</p>

          <div className="wedding-cta-wrap">
            <a
              href={weddingEvent.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wedding"
            >
              <Navigation size={15} />
              Get Directions
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
