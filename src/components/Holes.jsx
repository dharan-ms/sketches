/** Binder holes down the left edge (a row across the top on phones). */
export default function Holes() {
  return (
    <div className="holes" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <div className="hole" key={i} />
      ))}
    </div>
  );
}
