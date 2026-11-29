/**
 * "Fit text": an SVG whose viewBox matches the text's natural size, so the
 * text scales smoothly with the width of its container. Mirrors the way the
 * reference renders its headline and tagline.
 */
export default function FitText({ vb, className = '', style, lines, label, children }) {
  const [w, h] = vb;
  const content = lines ?? [children];
  return (
    <svg className={`fit ${className}`} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label ?? content.join(' ')}>
      <foreignObject width="100%" height="100%">
        {content.map((line, i) => (
          <p key={i} className="fit__p" style={style} aria-hidden="true">
            {line}
          </p>
        ))}
      </foreignObject>
    </svg>
  );
}
