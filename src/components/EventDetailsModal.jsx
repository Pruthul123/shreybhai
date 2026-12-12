import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Clock, MapPin, MessageCircle, Navigation, Phone, X } from 'lucide-react';
import { weddingData } from '../data/weddingData';

export default function EventDetailsModal({ event, onClose }) {
  useEffect(() => {
    if (!event) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [event, onClose]);

  const isWedding = event?.theme === 'wedding';

  return (
    <AnimatePresence>
      {event && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-event-title"
        >
          <motion.div
            className={`modal-sheet ${isWedding ? 'modal-sheet--navy' : ''}`}
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-art-header">
              <img
                src={event.image}
                alt={event.imageAlt}
                className="modal-art-img graded-artwork"
                style={{ objectPosition: event.imagePosition || 'center center' }}
              />
              <div className={`modal-art-scrim ${isWedding ? 'modal-art-scrim--navy' : ''}`} />
              <button
                type="button"
                className="modal-close-btn"
                onClick={onClose}
                aria-label="Close event details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-meta-row">
                <span className="slide-number-pill">Celebration {event.number}</span>
                <span className="modal-date">
                  <Calendar size={14} />
                  {event.date}
                </span>
              </div>

              {event.invocation && (
                <p className="modal-invocation">{event.invocation}</p>
              )}

              {event.graceIntro && (
                <p className="modal-grace">
                  {event.graceIntro}
                  <br />
                  <strong>{event.gurus}</strong>
                </p>
              )}

              <h3 id="modal-event-title" className="heading-editorial modal-title">
                {event.title}
              </h3>

              <div className="brass-rule" />

              <p className="modal-invite-lead">{event.inviteLead}</p>
              <p className="modal-invite-sub">{event.inviteText}</p>

              {event.coupleDetail ? (
                <div className="modal-lineage-grid">
                  <div>
                    <p className="names-script modal-honoree">{event.coupleDetail.groom}</p>
                    <p className="modal-origin">({event.coupleDetail.groomOrigin})</p>
                    <p className="modal-lineage">
                      {event.coupleDetail.groomLineageLabel}
                      <br />
                      <strong>{event.coupleDetail.groomLineage}</strong>
                    </p>
                  </div>
                  <div className="modal-with">with</div>
                  <div>
                    <p className="names-script modal-honoree">{event.coupleDetail.bride}</p>
                    <p className="modal-origin">({event.coupleDetail.brideOrigin})</p>
                    <p className="modal-lineage">
                      {event.coupleDetail.brideLineageLabel}
                      <br />
                      <strong>{event.coupleDetail.brideLineage}</strong>
                    </p>
                  </div>
                </div>
              ) : (
                <p className="names-script modal-honoree">{event.honoree}</p>
              )}

              {event.ceremonies && (
                <div className="modal-block">
                  <p className="modal-block-label">Ceremonies</p>
                  {event.ceremonies.map((item) => (
                    <p key={item} className="modal-ceremony-line">
                      {item}
                    </p>
                  ))}
                </div>
              )}

              {event.description && (
                <p className="modal-description">{event.description}</p>
              )}

              <div className="modal-panels-grid">
                <div className="modal-panel">
                  <p className="modal-block-label">
                    <Clock size={13} />
                    {event.scheduleHeading || 'Schedule'}
                  </p>
                  <div className="modal-timings">
                    {event.timings.map((item) => (
                      <div key={item.label} className="modal-timing-item">
                        <span className="modal-timing-label">{item.label}</span>
                        <span className="modal-timing-time">{item.time}</span>
                        {item.note && <span className="modal-timing-note">{item.note}</span>}
                      </div>
                    ))}
                  </div>

                  {event.eveningCelebrations && (
                    <div className="modal-evening">
                      <p className="modal-block-label">Evening Celebrations</p>
                      <div className="modal-timings">
                        {event.eveningCelebrations.map((item) => (
                          <div key={item.label} className="modal-timing-item">
                            <span className="modal-timing-label">{item.label}</span>
                            <span className="modal-timing-time">{item.time}</span>
                            {item.note && <span className="modal-timing-note">{item.note}</span>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="modal-panel">
                  <p className="modal-block-label">
                    <MapPin size={13} />
                    {event.venueLabel || 'Venue'}
                  </p>
                  <p className="modal-venue-name">{event.venue.name}</p>
                  <address className="modal-venue-address">
                    {event.venue.addressLines.map((line, i) => (
                      <span key={i}>
                        {line}
                        <br />
                      </span>
                    ))}
                  </address>

                  {event.showHosts && (
                    <div className="modal-hosts">
                      <p className="modal-block-label">Your Hosts</p>
                      {weddingData.hosts.map((host) => (
                        <div key={host.name} className="modal-host-row">
                          <span>
                            <strong>{host.name}</strong> — {host.phoneDisplay}
                          </span>
                          <div className="modal-host-icons">
                            <a href={host.phoneHref} aria-label={`Call ${host.name}`}>
                              <Phone size={14} />
                            </a>
                            <a
                              href={host.whatsappHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`WhatsApp ${host.name}`}
                            >
                              <MessageCircle size={14} />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {event.blessingsFrom && (
                <div className="modal-panel modal-blessings">
                  <p className="modal-block-label">{event.blessingsHeading}</p>
                  <div className="modal-blessings-grid">
                    {event.blessingsFrom.map((person) => (
                      <div key={person}>{person}</div>
                    ))}
                  </div>
                  {event.siblingsList && (
                    <div className="modal-siblings">
                      <p className="modal-siblings-heading">{event.siblingsHeading}</p>
                      <p className="modal-siblings-list">{event.siblingsList}</p>
                    </div>
                  )}
                </div>
              )}

              {event.closingNote && <p className="modal-closing">{event.closingNote}</p>}
              {event.giftNote && <p className="modal-gift-note">{event.giftNote}</p>}

              <div className="modal-actions">
                <a
                  href={event.venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={isWedding ? 'btn-wedding' : 'btn-primary'}
                >
                  <Navigation size={15} />
                  Get Directions
                </a>
                <button
                  type="button"
                  className={isWedding ? 'btn-wedding-outline' : 'btn-secondary'}
                  onClick={onClose}
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
