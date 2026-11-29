import { useState } from 'react';
import { motion } from 'framer-motion';
import { SKETCH } from '../lib/sketch.js';

/** Tilt on hover: a quick spring with a hint of overshoot, like the reference. */
const TILT = { type: 'spring', stiffness: 450, damping: 33 };
/** Hand lettering (e.g. "CALL NOW!") pops in from half size with a springy settle. */
const POP = { type: 'spring', stiffness: 500, damping: 38 };

/** Position/size of an overlay, as percentages of the artwork's box. */
function place(o) {
  return {
    left: `${o.cx}%`,
    top: `${o.cy}%`,
    width: `${o.w}%`,
    height: `${o.h}%`,
  };
}

/**
 * An artwork that behaves like the reference's sketchbook pieces:
 *  - hovering tilts it by a degree or two (each piece has its own angle);
 *  - clicking draws red marker scribbles over it (some pieces also pop in a
 *    line of pink lettering); clicking again rubs everything out.
 *
 * `id` selects the piece in `lib/sketch.js`. Overlay geometry is stored as
 * percentages of the piece's box, so it stays put at every screen size.
 */
export default function Sketch({ id, className = '', style, children }) {
  const spec = SKETCH[id];
  const strokes = spec.strokes ?? [];
  const interactive = strokes.length > 0 || Boolean(spec.text);
  const [phase, setPhase] = useState('idle'); // idle | on | off
  const [hidden, setHidden] = useState(false);

  const toggle = () => {
    if (!interactive) return;
    if (phase === 'on') {
      setPhase('off');
    } else {
      setHidden(false);
      setPhase('on');
    }
  };

  // Scribbles sit behind the artwork when the reference stacks them lower.
  const level = (z) => (z >= spec.imgZ ? Math.max(z, 1) : -1);
  const draw = { duration: spec.dur ?? 0.62, ease: [0.42, 0, 0.58, 1] };

  const rootProps = interactive
    ? {
        onClick: toggle,
        onKeyDown: (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
          }
        },
        tabIndex: 0,
        role: 'button',
        'aria-pressed': phase === 'on',
      }
    : {};

  return (
    <motion.div
      className={`sketch ${className}`}
      style={spec.clip ? { overflow: 'hidden', ...style } : style}
      initial={false}
      animate={{ rotate: spec.rest }}
      whileHover={{ rotate: spec.hover }}
      transition={TILT}
      {...rootProps}
    >
      {children}

      {phase !== 'idle' &&
        strokes.map((s, i) => (
          <span
            key={i}
            className="sketch__ink"
            aria-hidden="true"
            style={{
              ...place(s),
              transform: `translate(-50%, -50%) rotate(${s.rot}deg)`,
              zIndex: level(s.z),
              visibility: hidden ? 'hidden' : 'visible',
            }}
          >
            <svg viewBox={s.vb} width="100%" height="100%">
              <motion.path
                d={s.d}
                stroke="var(--pink)"
                strokeWidth={s.sw}
                strokeLinejoin="round"
                strokeLinecap="round"
                fill="transparent"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: phase === 'on' ? 1 : 0 }}
                transition={draw}
                onAnimationComplete={() => {
                  if (phase === 'off') setHidden(true);
                }}
              />
            </svg>
          </span>
        ))}

      {phase === 'on' && spec.text && (
        <motion.span
          className="sketch__ink"
          aria-hidden="true"
          style={{ ...place(spec.text), zIndex: Math.max(spec.text.z, 1) }}
          initial={{ opacity: 0, scale: 0.5, rotate: 0, x: '-50%', y: '-50%' }}
          animate={{ opacity: 1, scale: 1, rotate: spec.text.rot, x: '-50%', y: '-50%' }}
          transition={POP}
        >
          <svg viewBox={spec.text.vb} width="100%" height="100%" preserveAspectRatio="xMidYMid meet" overflow="visible">
            <path d={spec.text.d} fill="var(--pink)" />
          </svg>
        </motion.span>
      )}
    </motion.div>
  );
}
