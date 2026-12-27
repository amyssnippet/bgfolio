// A nucleus drawn as packed protons and neutrons, with the fragment it emits.
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const fragments = { alpha: 4, cluster: 12, proton: 1, beam: 0 };

function pack(count: number, cx: number, cy: number, step: number) {
  return Array.from({ length: count }, (_, i) => {
    const r = step * Math.sqrt(i + 0.4);
    return {
      x: +(cx + r * Math.cos(i * GOLDEN)).toFixed(1),
      y: +(cy + r * Math.sin(i * GOLDEN)).toFixed(1),
      proton: i % 5 < 2,
    };
  }).reverse();
}

export default function Nucleus({ emits }: { emits: keyof typeof fragments }) {
  const count = fragments[emits];
  const dots = [...pack(64, 100, 95, 7.6), ...pack(count, 262, 95, 7.6)];
  return (
    <svg className="nucleus" viewBox="0 0 320 190" aria-hidden="true">
      {emits === "beam" ? (
        <path d="M320 95H172m16-10-16 10 16 10" className="beam" />
      ) : (
        <path d={`M172 95H${246 - Math.sqrt(count) * 7}`} className="track" />
      )}
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="8.2" className={d.proton || emits === "proton" && i === dots.length - 1 ? "proton" : "neutron"} />
      ))}
    </svg>
  );
}
