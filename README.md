# Dr. Shrey & Yashvi — Wedding Invitation Website

A luxury, cinematic React + Vite wedding invitation website for **Dr. Shrey & Yashvi** (Sunday, 3 January 2027), crafted with bespoke fine-art Indian palace & mandir illustrations, Framer Motion transitions, and complete fidelity to the original 5-page wedding invitation.

## Key Features

- **Custom Luxury Artwork (`src/assets/`)**: Seven bespoke painterly illustrations covering the Hero palace courtyard, Opening & Invitation botanical stationery border, Mehndi courtyard, Manglik ceremonial mandap, Haldi & Sangeet courtyard, Midnight Royal Navy Swaminarayan Mandir wedding scene, and Heritage Venue pavilion.
- **Horizontal `CelebrationCarousel` (`src/components/CelebrationCarousel.jsx`)**:
  - Mobile-first horizontal CSS Scroll Snap slider (`88%` slide width with next-slide preview), touch swipe, zero vertical stacking, and `01 / 04` counter.
  - Desktop mouse drag, previous/next arrows, pagination dots, and keyboard Left/Right navigation.
  - Interactive `EventDetailsModal` preserving 100% of verbatim PDF details (blessings lists, siblings host list, full addresses, and host Call/WhatsApp links) without crowding each card.
- **Dedicated Royal Navy Wedding Showcase (`src/components/WeddingDetails.jsx`)**: Deep midnight navy (`#17233F`) and antique gold editorial composition for Sunday, 3 January 2027 at BAPS Swaminarayan Mandir, Sarangpur.
- **Live IST Countdown (`src/components/Countdown.jsx`)**: Locked to India Standard Time (`+05:30`).
- **Venues & Direct Contact**: Full addresses, Google Maps links, and `tel:` / `https://wa.me/` buttons for Anil Patel and Asha Patel.
- **Silent & Accessible**: No background audio; honors `prefers-reduced-motion`.

## Local Development

```bash
npm install
npm run dev
npm run build
npm run preview
```
