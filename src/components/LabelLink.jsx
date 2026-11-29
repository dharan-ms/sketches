import { useState } from 'react';
import { SCRIBBLES } from '../lib/scribbles.js';
import { motion } from 'framer-motion';

/**
 * A hand-lettered label (SVG artwork) that gets a marker scribble drawn over
 * it on hover. The labels are purely visual here: they do not link anywhere.
 */
export function Scribble({ name, className = '' }) {
  const s = SCRIBBLES[name];
  return (
    <svg className={`scribble ${className}`} viewBox={s.viewBox} aria-hidden="true">
      <motion.path
        d={s.d}
        stroke="var(--pink)"
        strokeWidth={s.strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="transparent"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.4, ease: [0.42, 0, 0.58, 1] }}
      />
    </svg>
  );
}

export default function LabelLink({ name, src, glyph, label, as: Tag = 'span', onClick, ...rest }) {
  const [hover, setHover] = useState(false);
  const interactive = Tag === 'button';
  const isLink = Tag === 'a';
  const focusable = interactive || isLink;
  const a11y = interactive
    ? { type: 'button', 'aria-label': label }
    : isLink
      ? { 'aria-label': label }
      : { role: 'img', 'aria-label': label };
  return (
    <Tag
      className={`lbl lbl--${name}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={focusable ? () => setHover(true) : undefined}
      onBlur={focusable ? () => setHover(false) : undefined}
      onClick={onClick}
      {...a11y}
      {...rest}
    >
      {hover && <Scribble name={name} />}
      {glyph === 'x' ? (
        <span className="lbl__art lbl__art--x" aria-hidden="true">
          X
        </span>
      ) : (
        <img className="lbl__art" src={src} alt="" draggable="false" />
      )}
    </Tag>
  );
}
