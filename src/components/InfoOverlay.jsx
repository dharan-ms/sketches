import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import closeSrc from '../assets/svg/label-close.svg';
import { Scribble } from './LabelLink.jsx';

const SLIDE = { type: 'spring', stiffness: 280, damping: 27 };

function CloseButton({ onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      type="button"
      className="close"
      aria-label="Close"
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      {hover && <Scribble name="letterista" className="scribble--close" />}
      <img src={closeSrc} alt="" draggable="false" />
    </button>
  );
}

/** Slide-in biography panel. Closes with the button, a click outside, or Esc. */
export default function InfoOverlay({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <div id="overlay" data-cursor="arrow">
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              className="overlay__backdrop"
              onClick={onClose}
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            />
            <motion.aside
              key="panel"
              className="overlay__panel"
              role="dialog"
              aria-modal="true"
              aria-label="More info"
              initial={{ x: '-104%' }}
              animate={{ x: 0 }}
              exit={{ x: '-104%' }}
              transition={SLIDE}
            >
              <CloseButton onClick={onClose} />
              <div className="overlay__text">
                <p>
                  I'm Dharan, a Developer, UI/UX Designer, and Applied AI Engineer passionate about building
                  intelligent, scalable, and visually compelling digital experiences. My interests span Full-Stack
                  Development, Generative AI, Machine Learning, LLM Integration, AI Automation, API Development, and
                  Human-Centered Design. I combine creativity, engineering, and emerging technologies to transform
                  complex ideas into innovative, real-world solutions.
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
