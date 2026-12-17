/**
 * Quiet echo of the hero motif: lines of code on the left resolve into a small
 * node graph on the right, ending in the orange outcome pixel. Static SVG with
 * two slow dashed flows (stopped under reduced motion by ai.css).
 */
const code = [
  [0, 220], [24, 160], [24, 260], [48, 120], [48, 200], [24, 240], [0, 140],
  [0, 210], [24, 180], [48, 150], [24, 230], [0, 110],
] as const;

const nodes = [
  { x: 760, y: 120 }, { x: 760, y: 230 }, { x: 760, y: 340 },
  { x: 900, y: 170 }, { x: 900, y: 290 },
  { x: 1040, y: 230 },
];
const edges: [number, number][] = [
  [0, 3], [0, 4], [1, 3], [1, 4], [2, 3], [2, 4], [3, 5], [4, 5],
];

export function ClosingVisual({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 460" preserveAspectRatio="xMaxYMid meet" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ai-close-fade" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#a9afc9" stopOpacity="0.05" />
          <stop offset="0.55" stopColor="#8ea6ff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#b7adff" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      {/* code */}
      <g>
        {code.map(([indent, w], i) => (
          <rect key={i} x={80 + indent} y={60 + i * 30} width={w} height="7" rx="3.5" fill="url(#ai-close-fade)" />
        ))}
      </g>

      {/* code lines bend into the graph's input layer */}
      <g fill="none" stroke="#8ea6ff" strokeOpacity="0.22" strokeWidth="1">
        {code.map(([indent, w], i) => {
          const sx = 80 + indent + w + 12;
          const sy = 63.5 + i * 30;
          const t = nodes[Math.min(2, Math.floor(i / 4))];
          return <path key={i} d={`M${sx} ${sy} C ${sx + 200} ${sy}, ${t.x - 180} ${t.y}, ${t.x - 10} ${t.y}`} />;
        })}
      </g>

      {/* graph */}
      <g fill="none" stroke="#b7adff" strokeOpacity="0.35" strokeWidth="1.2">
        {edges.map(([a, b], k) => (
          <path
            key={k}
            d={`M${nodes[a].x} ${nodes[a].y} L${nodes[b].x} ${nodes[b].y}`}
            className={k >= 6 ? "ai-flow-slow" : undefined}
            strokeOpacity={k >= 6 ? 0.7 : undefined}
          />
        ))}
      </g>
      {nodes.slice(0, 5).map((n, k) => (
        <circle key={k} cx={n.x} cy={n.y} r="7" fill="#0c1130" stroke="#8ea6ff" strokeOpacity="0.7" />
      ))}
      <rect x={nodes[5].x - 9} y={nodes[5].y - 9} width="18" height="18" rx="2" fill="#f06f15" className="ai-pulse" />
    </svg>
  );
}
