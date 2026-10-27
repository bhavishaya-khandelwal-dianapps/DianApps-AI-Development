/**
 * The connected ecosystem around the laptop for the final hero beat: labelled
 * nodes with connector lines into the device. Revealed by `--eco` (0 → 1),
 * staggered per node with `--t`. Desktop sequence only; decorative.
 */

const NODES = [
  { label: "Web apps", x: 11, y: 26, to: [40, 34], t: 0 },
  { label: "Mobile apps", x: 7, y: 50, to: [38, 50], t: 0.12 },
  { label: "Data & analytics", x: 12, y: 72, to: [40, 66], t: 0.24 },
  { label: "AI agents", x: 89, y: 26, to: [60, 34], t: 0.06 },
  { label: "APIs & services", x: 93, y: 50, to: [62, 50], t: 0.18 },
  { label: "Cloud", x: 88, y: 72, to: [60, 66], t: 0.3 },
];

export function EcosystemNodes() {
  return (
    <div aria-hidden="true" className="lt-eco">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {NODES.map((n) => {
          const [tx, ty] = n.to;
          const mx = (n.x + tx) / 2;
          return (
            <path
              key={n.label}
              d={`M${n.x} ${n.y} C${mx} ${n.y} ${mx} ${ty} ${tx} ${ty}`}
              pathLength={1}
              className="lt-eco-line"
              style={{ "--t": n.t } as React.CSSProperties}
            />
          );
        })}
      </svg>
      {NODES.map((n) => (
        <span key={n.label} className="lt-eco-node" style={{ left: `${n.x}%`, top: `${n.y}%`, "--t": n.t } as React.CSSProperties}>
          <i />
          {n.label}
        </span>
      ))}
    </div>
  );
}
