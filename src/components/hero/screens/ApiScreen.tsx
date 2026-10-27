import { Pill, Window, t } from "./shared";

// Architecture diagram drawn at 1:1 pixels (540×340) so HTML boxes, SVG
// connectors and the motion-path packets share one coordinate space.
const BW = 112;
const BH = 34;
type Box = { id: string; x: number; y: number; label: string; tone: "client" | "edge" | "svc" | "data"; t: number };

const COL = [8, 146, 284, 422];
const BOXES: Box[] = [
  { id: "web", x: COL[0], y: 52, label: "Web app", tone: "client", t: 0.02 },
  { id: "ios", x: COL[0], y: 142, label: "iOS app", tone: "client", t: 0.05 },
  { id: "and", x: COL[0], y: 232, label: "Android app", tone: "client", t: 0.08 },
  { id: "gw", x: COL[1], y: 142, label: "API gateway", tone: "edge", t: 0.16 },
  { id: "auth", x: COL[2], y: 22, label: "Auth", tone: "svc", t: 0.26 },
  { id: "ord", x: COL[2], y: 102, label: "Orders", tone: "svc", t: 0.29 },
  { id: "pay", x: COL[2], y: 182, label: "Payments", tone: "svc", t: 0.32 },
  { id: "srch", x: COL[2], y: 262, label: "Search", tone: "svc", t: 0.35 },
  { id: "pg", x: COL[3], y: 52, label: "PostgreSQL", tone: "data", t: 0.44 },
  { id: "rds", x: COL[3], y: 142, label: "Redis cache", tone: "data", t: 0.47 },
  { id: "q", x: COL[3], y: 232, label: "Event queue", tone: "data", t: 0.5 },
];
const byId = Object.fromEntries(BOXES.map((b) => [b.id, b]));

const EDGES: [string, string][] = [
  ["web", "gw"],
  ["ios", "gw"],
  ["and", "gw"],
  ["gw", "auth"],
  ["gw", "ord"],
  ["gw", "pay"],
  ["gw", "srch"],
  ["auth", "pg"],
  ["ord", "pg"],
  ["auth", "rds"],
  ["srch", "rds"],
  ["ord", "q"],
  ["pay", "q"],
];

function edgePath(a: Box, b: Box) {
  const x1 = a.x + BW;
  const y1 = a.y + BH / 2;
  const x2 = b.x;
  const y2 = b.y + BH / 2;
  const mx = (x1 + x2) / 2;
  return `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
}

const TONE = {
  client: "border-white/15 bg-white/[0.05] text-white/80",
  edge: "border-[#F06F15]/60 bg-[#3d2414] text-[#ffb27a]",
  svc: "border-[#8ea6ff]/40 bg-[#1c2552] text-[#c9d3ff]",
  data: "border-[#6ee7a1]/35 bg-[#13291f] text-[#a7f0c4]",
};

const ENDPOINTS = [
  { m: "GET", p: "/v1/orders", ms: 38, t: 0.55 },
  { m: "POST", p: "/v1/payments", ms: 112, t: 0.6 },
  { m: "GET", p: "/v1/search", ms: 64, t: 0.65 },
  { m: "POST", p: "/v1/auth/token", ms: 21, t: 0.7 },
  { m: "PATCH", p: "/v1/orders/:id", ms: 45, t: 0.75 },
];

export function ApiScreen() {
  return (
    <Window title="System architecture · staging" right={<Pill>● all services healthy</Pill>}>
      <div className="flex h-full">
        <div className="relative flex-1 px-4 pt-4">
          <div className="mono mb-1 flex text-[9px] uppercase tracking-[0.16em] text-white/30">
            {["Clients", "Edge", "Services", "Data"].map((h, i) => (
              <span key={h} className="absolute" style={{ left: 16 + COL[i] }}>
                {h}
              </span>
            ))}
          </div>
          <div className="relative mt-5 h-[340px] w-[540px]">
            <svg width="540" height="340" className="absolute inset-0" aria-hidden="true">
              {EDGES.map(([a, b]) => (
                <path
                  key={a + b}
                  d={edgePath(byId[a], byId[b])}
                  pathLength={1}
                  fill="none"
                  stroke="#8ea6ff"
                  strokeOpacity="0.35"
                  strokeWidth="1.3"
                  className="sp-draw"
                  style={t(byId[b].t - 0.04)}
                />
              ))}
            </svg>
            {/* Request packets riding the connectors */}
            {EDGES.map(([a, b], i) => (
              <span
                key={`p${a}${b}`}
                className="lt-packet sp-in"
                style={{ ...t(byId[b].t + 0.08), offsetPath: `path('${edgePath(byId[a], byId[b])}')`, "--o": (i * 37) % 100 } as React.CSSProperties}
              />
            ))}
            {BOXES.map((b) => (
              <div
                key={b.id}
                className={`sp-in mono absolute flex items-center justify-center rounded-lg border text-[10.5px] ${TONE[b.tone]}`}
                style={{ ...t(b.t), left: b.x, top: b.y, width: BW, height: BH }}
              >
                {b.label}
              </div>
            ))}
          </div>
        </div>

        <aside className="w-[252px] shrink-0 border-l border-white/[0.07] bg-[#0b1129] p-4">
          <p className="mono text-[9px] uppercase tracking-[0.16em] text-white/30">Requests</p>
          <ul className="mt-3 space-y-2">
            {ENDPOINTS.map((e) => (
              <li key={e.p} className="sp-in mono flex items-center gap-2 rounded-md bg-white/[0.04] px-2.5 py-2 text-[10px]" style={t(e.t)}>
                <span className={`w-10 ${e.m === "GET" ? "text-[#6ee7a1]" : e.m === "POST" ? "text-[#ff9a52]" : "text-[#a9b8ff]"}`}>{e.m}</span>
                <span className="flex-1 truncate text-white/70">{e.p}</span>
                <span className="text-white/40">{e.ms} ms</span>
              </li>
            ))}
          </ul>
          <div className="sp-in mt-4 rounded-lg border border-white/[0.07] p-3" style={t(0.8)}>
            <p className="text-[10.5px] text-white/45">p95 latency</p>
            <p className="mt-1 text-[20px] font-semibold text-white">
              <span data-count="84" data-t="0.8">
                84
              </span>
              <span className="ml-0.5 text-[12px] text-white/40">ms</span>
            </p>
            <span className="mt-2 block h-1 overflow-hidden rounded-full bg-white/[0.07]">
              <span className="sp-grow block h-full w-[42%] bg-[#6ee7a1]" style={t(0.82)} />
            </span>
          </div>
        </aside>
      </div>
    </Window>
  );
}
