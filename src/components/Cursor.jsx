import { useEffect, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import brushSrc from '../assets/svg/cursor-brush.svg';
import arrowSrc from '../assets/svg/cursor-arrow.svg';

/**
 * Custom cursor: a marker pen by default, a plain arrow inside the info panel
 * (any element can opt in with `data-cursor="arrow"`). Only used for real
 * mouse input; touch devices keep the native behaviour.
 */
export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const [kind, setKind] = useState('brush');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      x.set(e.clientX);
      y.set(e.clientY);
      const holder = e.target instanceof Element ? e.target.closest('[data-cursor]') : null;
      setKind(holder?.dataset.cursor === 'arrow' ? 'arrow' : 'brush');
      setVisible(true);
      document.body.classList.add('cursor-none');
    };
    const onLeave = () => setVisible(false);
    window.addEventListener('pointermove', onMove);
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.body.classList.remove('cursor-none');
    };
  }, [x, y]);

  return (
    <motion.div
      className="cursor"
      aria-hidden="true"
      style={{ x, y, opacity: visible ? 1 : 0 }}
    >
      <img src={kind === 'arrow' ? arrowSrc : brushSrc} alt="" draggable="false" />
    </motion.div>
  );
}
