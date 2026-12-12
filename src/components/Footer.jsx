import React from 'react';
import { weddingData } from '../data/weddingData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-narrow">
        <p className="footer-invocation">{weddingData.blessing.invocation}</p>

        <p className="names-script footer-names">
          {weddingData.couple.groom} &amp; {weddingData.couple.bride}
        </p>

        <div className="brass-rule" />

        <p className="footer-date">{weddingData.weddingDate.display}</p>

        <p className="footer-note">
          With love from {weddingData.hero.hostsSummary} &amp; Family · No boxed gifts, please.
        </p>
      </div>
    </footer>
  );
}
