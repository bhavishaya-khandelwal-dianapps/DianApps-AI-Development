/**
 * Custom route-network visual for Logistics (no industry photo exists for it).
 * Decorative SVG on a dark plate; all values are labelled illustrative.
 */
const NODES = [
  { x: 52, y: 238, label: "Warehouse" },
  { x: 170, y: 132, label: "Cross-dock" },
  { x: 300, y: 206, label: "Port" },
  { x: 418, y: 86, label: "Customer" },
];

const ROUTE = "M52 238 C 96 200, 120 150, 170 132 S 250 196, 300 206 S 380 110, 418 86";
const ALT = "M52 238 C 150 260, 260 250, 300 206";
const ALT2 = "M170 132 C 250 80, 340 60, 418 86";

export function LogisticsVisual() {
  return (
    <div
      role="img"
      aria-label="Illustrative logistics route network: shipments move from warehouse to cross-dock, port and customer, with a predicted delay flagged between port and customer"
      className="theme-ink relative h-full w-full overflow-hidden"
    >
      <div aria-hidden="true" className="grid-lines absolute inset-0 opacity-50 [background-size:40px_40px]" />
      <div aria-hidden="true" className="ai-glow" style={{ ["--gx" as string]: "70%", ["--gy" as string]: "20%" }} />
      <svg viewBox="0 0 470 300" className="absolute inset-0 h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <path d={ALT} fill="none" stroke="rgb(255 255 255 / 0.14)" strokeWidth="1.5" />
        <path d={ALT2} fill="none" stroke="rgb(255 255 255 / 0.14)" strokeWidth="1.5" />
        <path d={ROUTE} fill="none" stroke="rgb(142 166 255 / 0.25)" strokeWidth="6" strokeLinecap="round" />
        <path d={ROUTE} fill="none" stroke="var(--color-blue-300)" strokeWidth="2" strokeLinecap="round" className="ai-flow-slow" />
        {/* Predicted exception between port and customer */}
        <circle cx="356" cy="150" r="16" fill="rgb(255 154 82 / 0.16)" className="ai-pulse" />
        <circle cx="356" cy="150" r="5" fill="var(--color-signal-300)" />
        {NODES.map((n) => (
          <g key={n.label}>
            <circle cx={n.x} cy={n.y} r="10" fill="#060816" stroke="rgb(255 255 255 / 0.5)" strokeWidth="1.5" />
            <circle cx={n.x} cy={n.y} r="3.5" fill="#fff" />
            <text
              x={n.x}
              y={n.y + 26}
              textAnchor="middle"
              fill="rgb(238 240 250 / 0.75)"
              style={{ font: "500 10px var(--font-mono)", letterSpacing: "0.08em", textTransform: "uppercase" }}
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
      <div aria-hidden="true" className="absolute bottom-4 right-4 rounded-xl bg-ink/80 px-3.5 py-3 text-[0.78rem] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)] backdrop-blur sm:bottom-5 sm:right-5">
        <p className="ai-kbd text-signal-300">Exception predicted</p>
        <p className="mt-1 font-semibold text-white">ETA window slipping</p>
        <p className="mt-0.5 text-mist">Coordinator notified · illustrative</p>
      </div>
    </div>
  );
}
