import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUp, Menu, X } from 'lucide-react';
import { weddingData } from '../data/weddingData';

export default function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [isOverNavy, setIsOverNavy] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setShowBackToTop(y > 480);

      // Detect whether navbar overlaps the grand navy wedding section
      const weddingEl = document.getElementById('wedding-ceremony');
      if (weddingEl) {
        const rect = weddingEl.getBoundingClientRect();
        setIsOverNavy(rect.top <= 90 && rect.bottom >= 60);
      }

      // Active section tracking
      const sections = weddingData.navigation
        .map((item) => ({
          id: item.id,
          el: document.getElementById(item.id),
        }))
        .filter((s) => s.el);

      let current = 'home';
      for (const sec of sections) {
        const top = sec.el.getBoundingClientRect().top;
        if (top <= 160) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Scroll progress indicator */}
      <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />

      {/* Floating pill navigation */}
      <header className="navbar-wrap">
        <nav
          className={`navbar-pill ${isOverNavy ? 'navbar-pill--navy' : ''}`}
          aria-label="Primary navigation"
        >
          <a
            href="#home"
            className="navbar-brand"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
          >
            Shrey &amp; Yashvi
          </a>

          <ul className="navbar-links">
            {weddingData.navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`navbar-link ${activeId === item.id ? 'navbar-link--active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="navbar-mobile-toggle"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={20} />
          </button>
        </nav>
      </header>

      {/* Mobile full-screen drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                width: '44px',
                height: '44px',
                borderRadius: '4px',
                border: '1px solid rgba(244, 239, 229, 0.35)',
                background: 'transparent',
                color: 'var(--color-ivory)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={22} />
            </button>

            <p className="eyebrow" style={{ marginBottom: '0.5rem' }}>
              3 January 2027
            </p>

            {weddingData.navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="mobile-drawer-link"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back to Top control */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            className="back-to-top"
            onClick={() => scrollToSection('home')}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            aria-label="Back to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
