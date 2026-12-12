import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, Eye, MapPin, Navigation } from 'lucide-react';

export default function CelebrationCarousel({ events, onSelectEvent }) {
  const trackRef = useRef(null);
  const slideRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Mouse drag state (desktop convenience without blocking clicks or vertical scroll)
  const dragState = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
  });

  const scrollToIndex = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(events.length - 1, index));
      const slideEl = slideRefs.current[clamped];
      const trackEl = trackRef.current;
      if (!slideEl || !trackEl) return;

      const targetLeft =
        slideEl.offsetLeft - (trackEl.clientWidth - slideEl.clientWidth) / 2;

      trackEl.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: 'smooth',
      });
      setActiveIndex(clamped);
    },
    [events.length]
  );

  // Sync active index smoothly while swiping / scrolling
  useEffect(() => {
    const trackEl = trackRef.current;
    if (!trackEl) return undefined;

    let rafId = null;
    const updateActiveFromScroll = () => {
      const trackCenter = trackEl.scrollLeft + trackEl.clientWidth / 2;
      let closestIdx = 0;
      let closestDist = Infinity;

      slideRefs.current.forEach((el, idx) => {
        if (!el) return;
        const elCenter = el.offsetLeft + el.clientWidth / 2;
        const dist = Math.abs(trackCenter - elCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActiveFromScroll);
    };

    trackEl.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      trackEl.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    if (e.target.closest('a, button')) return;
    const trackEl = trackRef.current;
    if (!trackEl) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX,
      scrollLeft: trackEl.scrollLeft,
    };
    trackEl.classList.add('is-dragging');
  };

  const handleMouseMove = (e) => {
    if (!dragState.current.isDown) return;
    const trackEl = trackRef.current;
    if (!trackEl) return;
    const dx = e.pageX - dragState.current.startX;
    trackEl.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const handleMouseUpOrLeave = () => {
    if (!dragState.current.isDown) return;
    dragState.current.isDown = false;
    trackRef.current?.classList.remove('is-dragging');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToIndex(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToIndex(activeIndex - 1);
    }
  };

  return (
    <div
      className="carousel-shell"
      role="region"
      aria-roledescription="carousel"
      aria-label="Wedding Celebrations"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {/* Top Controls Bar: Counter & Desktop Arrows */}
      <div className="container carousel-topbar">
        <div className="carousel-counter" aria-live="polite">
          <span className="carousel-counter-current">
            {String(activeIndex + 1).padStart(2, '0')}
          </span>
          <span className="carousel-counter-sep">/</span>
          <span className="carousel-counter-total">
            {String(events.length).padStart(2, '0')}
          </span>
          <span className="carousel-counter-title">{events[activeIndex]?.title}</span>
        </div>

        <div className="carousel-arrows">
          <button
            type="button"
            className="carousel-arrow-btn"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous celebration"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            className="carousel-arrow-btn"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={activeIndex === events.length - 1}
            aria-label="Next celebration"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll-Snap Track */}
      <div
        ref={trackRef}
        className="carousel-track"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
      >
        {events.map((event, index) => {
          const isWedding = event.theme === 'wedding';
          const isActive = index === activeIndex;

          return (
            <motion.article
              key={event.id}
              ref={(el) => {
                slideRefs.current[index] = el;
              }}
              className={`celebration-slide celebration-slide--${event.theme} ${
                isActive ? 'is-active' : ''
              }`}
              aria-roledescription="slide"
              aria-label={`${event.number} of ${String(events.length).padStart(2, '0')}: ${event.title}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Compact Artwork Header */}
              <div className="slide-media">
                <img
                  src={event.image}
                  alt={event.imageAlt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className="slide-media-img graded-artwork"
                  style={{ objectPosition: event.imagePosition || 'center center' }}
                  draggable={false}
                />
                <div className={`slide-media-scrim slide-media-scrim--${event.theme}`} />

                <span className="slide-number-corner">
                  {event.number}
                </span>
              </div>

              {/* Card Body */}
              <div className="slide-content">
                <div className="slide-header">
                  <p className="slide-date-label">{event.date}</p>
                  <h3 className="heading-editorial slide-title">{event.title}</h3>
                  <div className="brass-rule slide-rule" />

                  {/* Desktop Editorial Details (hidden on compact mobile preview) */}
                  <p className="slide-invite-line slide-desktop-only">
                    <strong>{event.inviteLead}</strong> {event.inviteText}
                  </p>
                  <p className="names-script slide-honoree slide-desktop-only">
                    {event.coupleDetail
                      ? `${event.coupleDetail.groom} & ${event.coupleDetail.bride}`
                      : event.honoree}
                  </p>
                </div>

                {/* Mobile Compact Preview Info */}
                <div className="slide-mobile-summary">
                  <p className="slide-mobile-time">{event.shortTime}</p>
                  <p className="slide-mobile-venue">{event.venue.name}</p>
                </div>

                {/* Desktop Schedule & Venue Grid */}
                <div className="slide-info-grid slide-desktop-only">
                  <div className="slide-info-box">
                    <span className="slide-info-label">
                      <Clock size={13} />
                      Schedule
                    </span>
                    <div className="slide-schedule-list">
                      {event.timings.map((item) => (
                        <div key={item.label} className="slide-schedule-row">
                          <span className="slide-schedule-name">{item.label}</span>
                          <span className="slide-schedule-time">{item.time}</span>
                        </div>
                      ))}
                      {event.eveningCelebrations?.map((item) => (
                        <div key={item.label} className="slide-schedule-row">
                          <span className="slide-schedule-name">{item.label}</span>
                          <span className="slide-schedule-time">{item.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="slide-info-box">
                    <span className="slide-info-label">
                      <MapPin size={13} />
                      Venue
                    </span>
                    <p className="slide-venue-name">{event.venue.name}</p>
                    <p className="slide-venue-city">{event.venue.shortLocation}</p>
                    {event.ceremonies && (
                      <p className="slide-ceremonies-summary">
                        {event.ceremonies.join(' · ')}
                      </p>
                    )}
                    {event.description && (
                      <p className="slide-note-text">{event.description}</p>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="slide-actions">
                  <button
                    type="button"
                    className={
                      isWedding
                        ? 'btn-wedding slide-details-btn'
                        : 'btn-primary slide-details-btn'
                    }
                    onClick={() => onSelectEvent(event)}
                  >
                    <Eye size={15} />
                    View Full Details
                  </button>

                  <a
                    href={event.venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${isWedding ? 'btn-wedding-outline' : 'btn-secondary'} slide-desktop-only`}
                  >
                    <Navigation size={15} />
                    Get Directions
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Pagination Dots + Swipe Hint */}
      <div className="carousel-footer">
        <div className="carousel-dots" role="tablist" aria-label="Choose a celebration">
          {events.map((ev, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={ev.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show ${ev.title}`}
                className={`carousel-dot ${active ? 'is-active' : ''}`}
                onClick={() => scrollToIndex(index)}
              />
            );
          })}
        </div>
        <p className="carousel-swipe-hint">Swipe to explore all 4 celebrations</p>
      </div>
    </div>
  );
}
