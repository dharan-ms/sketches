import Sketch from './Sketch.jsx';

/**
 * Image with a fixed aspect ratio. The picture fills the box and is cropped
 * with `object-fit: cover`, exactly like the reference layout.
 *
 * Pass `sketch` (an id from lib/sketch.js) to make the piece interactive:
 * it tilts on hover and gets a marker scribble when clicked.
 */
export default function Pic({ src, ar, alt = '', className = '', style, priority = false, sketch }) {
  const img = <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" draggable="false" />;
  if (sketch) {
    return (
      <Sketch id={sketch} className={`pic ${className}`} style={{ aspectRatio: ar, ...style }}>
        {img}
      </Sketch>
    );
  }
  return (
    <div className={`pic ${className}`} style={{ aspectRatio: ar, ...style }}>
      {img}
    </div>
  );
}
