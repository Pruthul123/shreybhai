import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingData } from '../data/weddingData';

function getRemainingTime(targetIso) {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = Math.max(0, targetMs - nowMs);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, finished: diff === 0 };
}

function padTwo(val) {
  return String(val).padStart(2, '0');
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(() =>
    getRemainingTime(weddingData.weddingDate.isoTargetIST)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getRemainingTime(weddingData.weddingDate.isoTargetIST));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: String(timeLeft.days) },
    { label: 'Hours', value: padTwo(timeLeft.hours) },
    { label: 'Minutes', value: padTwo(timeLeft.minutes) },
    { label: 'Seconds', value: padTwo(timeLeft.seconds) },
  ];

  return (
    <div className="countdown-wrap" aria-label="Countdown to the wedding day in India Standard Time">
      <p className="eyebrow" style={{ margin: 0 }}>
        Counting Down · India Standard Time (IST)
      </p>

      <div className="countdown-grid">
        {units.map((unit) => (
          <div key={unit.label} className="countdown-box">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={unit.value}
                className="countdown-value"
                initial={{ opacity: 0.45, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0.45, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                {unit.value}
              </motion.div>
            </AnimatePresence>
            <div className="countdown-label">{unit.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
