import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import { weddingArtwork, weddingData } from '../data/weddingData';

export default function Contact() {
  return (
    <section id="contact" className="contact-section section-pad">
      <div className="contact-floral-backdrop" aria-hidden="true">
        <img
          src={weddingArtwork.floralVignette}
          alt=""
          loading="lazy"
          className="contact-floral-img graded-artwork"
        />
      </div>

      <div className="container-narrow contact-container">
        <motion.div
          className="section-heading-block"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow eyebrow--brass">Invited By</p>
          <h2 className="heading-editorial section-title">
            {weddingData.hero.hostsSummary}
          </h2>
          <p className="contact-home-address">{weddingData.blessing.homeAddress}</p>
          <div className="brass-rule" />
        </motion.div>

        <div className="contact-grid">
          {weddingData.hosts.map((host, index) => (
            <motion.div
              key={host.name}
              className="contact-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: index * 0.08 }}
            >
              <p className="eyebrow">Host</p>
              <h3 className="heading-editorial contact-host-name">{host.name}</h3>
              <p className="contact-phone-text">{host.phoneDisplay}</p>

              <div className="contact-actions">
                <a href={host.phoneHref} className="btn-ivory-outline">
                  <Phone size={15} />
                  Call
                </a>
                <a
                  href={host.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ivory-solid"
                >
                  <MessageCircle size={15} />
                  WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
