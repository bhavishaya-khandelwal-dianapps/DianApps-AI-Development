import { heroEcosystem, type HeroEcosystemId } from "@/content/home";
import { LogoMark } from "@/components/ui/Logo";
import { t } from "./shared";

/**
 * Final screen: the six capabilities wired into a central product core.
 * Drawn at the display's design size (828×492; the map under the app bar is
 * 828×456) so cards, SVG connectors and motion-path packets share one
 * coordinate space. Reveals from `--sp` like the other screens.
 */

const MAP_W = 828;
const MAP_H = 456;
const CARD_W = 212; // must match .eco-node in globals.css
const CARD_H = 132;
const CX = MAP_W / 2;
const CY = MAP_H / 2;
const ROWS = [14, 162, 310];

type Side = "l" | "r";
const SLOTS: Record<HeroEcosystemId, { side: Side; row: number; accent: string; flow?: boolean }> = {
  web: { side: "l", row: 0, accent: "#8ea6ff" },
  mobile: { side: "l", row: 1, accent: "#b69cff" },
  data: { side: "l", row: 2, accent: "#5eead4", flow: true },
  ai: { side: "r", row: 0, accent: "#ffa463", flow: true },
  api: { side: "r", row: 1, accent: "#8ea6ff" },
  cloud: { side: "r", row: 2, accent: "#5eead4" },
};

function geometry(side: Side, row: number) {
  const y = ROWS[row];
  const x = side === "l" ? 16 : MAP_W - 16 - CARD_W;
  // Connector: card's inner edge → a point on the core, fanned by row
  const x1 = side === "l" ? x + CARD_W : x;
  const y1 = y + CARD_H / 2;
  const dx = row === 1 ? 68 : 62;
  const x2 = side === "l" ? CX - dx : CX + dx;
  const y2 = CY + (row - 1) * 32;
  const mx = (x1 + x2) / 2;
  return { x, y, d: `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}` };
}

export function EcosystemScreen() {
  return (
    <div className="eco-screen">
      {/* App bar */}
      <div className="eco-bar">
        <span className="flex items-center gap-2 text-[13px] font-semibold text-white">
          <LogoMark className="h-[15px] w-auto" />
          DianApps
          <span className="font-normal text-white/35">/</span>
          <span className="font-normal text-white/60">Platform</span>
        </span>
        <span className="mono ml-4 rounded-md bg-white/[0.06] px-2.5 py-1 text-[10.5px] text-white/50">ecosystem · production</span>
        <span className="mono ml-auto flex items-center gap-2 rounded-full bg-[#163326] px-2.5 py-1 text-[10.5px] text-[#7ef0b0]">
          <i className="eco-live h-1.5 w-1.5 rounded-full bg-[#6ee7a1]" />
          All systems operational
        </span>
      </div>

      {/* Ecosystem map */}
      <ul className="eco-map">
        {heroEcosystem.map((c, i) => {
          const slot = SLOTS[c.id];
          const g = geometry(slot.side, slot.row);
          const at = 0.12 + i * 0.07;
          return (
            <li key={c.id} className="eco-group" data-side={slot.side} style={{ "--ac": slot.accent } as React.CSSProperties}>
              <svg className="eco-links" viewBox={`0 0 ${MAP_W} ${MAP_H}`} aria-hidden="true">
                <path d={g.d} pathLength={1} className="eco-line sp-draw" style={t(at + 0.1)} />
                {slot.flow && <path d={g.d} pathLength={1} className="eco-flow sp-in" style={t(at + 0.3)} />}
              </svg>
              <span
                aria-hidden="true"
                className="eco-packet sp-in"
                style={{ ...t(at + 0.3), offsetPath: `path('${g.d}')`, animationDelay: `${i * 0.45}s` } as React.CSSProperties}
              />
              <div className="eco-node sp-in" style={{ ...t(at), "--x": `${g.x}px`, "--y": `${g.y}px` } as React.CSSProperties}>
                <span className="eco-head">
                  <span className="eco-icon">
                    <Icon id={c.id} />
                  </span>
                  <span className="eco-label">{c.label}</span>
                </span>
                <span className="eco-mini">
                  <Mini id={c.id} />
                </span>
                <span className="eco-foot mono">{c.status}</span>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Product core */}
      <div className="eco-hub sp-in" style={t(0)}>
        <span className="eco-orbit">
          <i />
        </span>
        <span className="eco-core">
          <LogoMark className="h-[30px] w-auto" />
          <span className="mt-2 text-[14px] font-semibold text-white">Your product</span>
          <span className="mono mt-1 text-[10px] text-white/45">v2.4 · live</span>
        </span>
      </div>
    </div>
  );
}

/* ---- Small capability symbols (16px, stroke) ---- */
function Icon({ id }: { id: HeroEcosystemId }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4">
      {id === "web" && (
        <g {...p}>
          <rect x="1.5" y="2.5" width="13" height="11" rx="2" />
          <path d="M1.5 5.5h13" />
        </g>
      )}
      {id === "mobile" && (
        <g {...p}>
          <rect x="4" y="1.5" width="8" height="13" rx="2" />
          <path d="M7 12h2" />
        </g>
      )}
      {id === "data" && (
        <g {...p}>
          <path d="M2 14h12M4 11V8M8 11V4M12 11V6.5" />
        </g>
      )}
      {id === "ai" && (
        <g {...p}>
          <path d="M8 1.8l1.5 4.1 4.2 1.6-4.2 1.6L8 13.2 6.5 9.1 2.3 7.5l4.2-1.6z" />
        </g>
      )}
      {id === "api" && (
        <g {...p}>
          <path d="M5.5 4L2 8l3.5 4M10.5 4L14 8l-3.5 4" />
        </g>
      )}
      {id === "cloud" && (
        <g {...p}>
          <path d="M4.5 12.5h7a3 3 0 0 0 .4-6 4 4 0 0 0-7.7 1A2.5 2.5 0 0 0 4.5 12.5z" />
        </g>
      )}
    </svg>
  );
}

/* ---- Compact previews, one per capability (184×42) ---- */
function Mini({ id }: { id: HeroEcosystemId }) {
  switch (id) {
    case "web":
      return (
        <span className="flex h-full flex-col overflow-hidden rounded-md border border-white/10 bg-white/[0.03]">
          <span className="flex h-[9px] items-center gap-[3px] border-b border-white/[0.07] px-1.5">
            <i className="h-[3px] w-[3px] rounded-full bg-white/30" />
            <i className="h-[3px] w-[3px] rounded-full bg-white/30" />
            <i className="h-[3px] w-[3px] rounded-full bg-white/30" />
          </span>
          <span className="flex flex-1 gap-1.5 p-1.5">
            <span className="flex flex-1 flex-col gap-1">
              <i className="h-[5px] w-3/4 rounded-sm bg-white/40" />
              <i className="h-[3px] w-1/2 rounded-sm bg-white/15" />
              <i className="mt-auto h-[7px] w-9 rounded-sm bg-[#f06f15]" />
            </span>
            <i className="w-[38%] rounded-sm bg-[var(--ac)] opacity-25" />
          </span>
        </span>
      );
    case "mobile":
      return (
        <span className="flex h-full items-end gap-2">
          {[0, 1].map((k) => (
            <span key={k} className="flex h-full w-[24px] flex-col gap-[3px] rounded-[5px] border border-white/15 bg-white/[0.04] p-[3px]">
              <i className="h-[9px] rounded-[2px] bg-[var(--ac)] opacity-40" />
              <i className="h-[3px] w-3/4 rounded-sm bg-white/25" />
              <i className="h-[3px] w-1/2 rounded-sm bg-white/15" />
            </span>
          ))}
          <span className="mb-1 flex flex-1 flex-col gap-1">
            <span className="flex items-center gap-1.5 rounded-md bg-white/[0.05] px-1.5 py-1">
              <i className="h-[6px] w-[6px] rounded-full bg-[#f06f15]" />
              <i className="h-[3px] flex-1 rounded-sm bg-white/25" />
            </span>
            <span className="flex items-center gap-1.5 rounded-md bg-white/[0.05] px-1.5 py-1">
              <i className="h-[6px] w-[6px] rounded-full bg-[var(--ac)] opacity-60" />
              <i className="h-[3px] w-2/3 rounded-sm bg-white/20" />
            </span>
          </span>
        </span>
      );
    case "data": {
      const bars = [14, 20, 17, 25, 22, 29, 26, 33, 30, 38];
      return (
        <svg viewBox="0 0 184 42" className="h-full w-full" preserveAspectRatio="none">
          {bars.map((h, k) => (
            <rect key={k} x={k * 18.6} y={42 - h} width="11" height={h} rx="2" fill={k === bars.length - 1 ? "#f06f15" : "rgb(94 234 212 / 0.28)"} />
          ))}
          <polyline points={bars.map((h, k) => `${k * 18.6 + 5.5},${38 - h}`).join(" ")} fill="none" stroke="#5eead4" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
    }
    case "ai":
      return (
        <span className="flex h-full items-center gap-1.5 text-[9.5px]">
          <span className="mono rounded-md border border-white/12 bg-white/[0.04] px-1.5 py-1 text-white/55">inbox</span>
          <i className="h-px flex-1 bg-white/20" />
          <span className="eco-agent mono relative rounded-md border border-[#f06f15]/50 bg-[#f06f15]/15 px-2 py-1 text-[#ffc59a]">agent</span>
          <i className="h-px flex-1 bg-white/20" />
          <span className="mono rounded-md border border-white/12 bg-white/[0.04] px-1.5 py-1 text-white/55">erp</span>
        </span>
      );
    case "api":
      return (
        <span className="mono flex h-full flex-col justify-center gap-1 text-[9.5px]">
          {[
            ["GET", "/v1/orders", "38ms", "text-[#6ee7a1]"],
            ["POST", "/v1/payments", "112ms", "text-[#8ea6ff]"],
          ].map(([m, path, ms, c]) => (
            <span key={path} className="flex items-center gap-2 rounded-[5px] bg-white/[0.04] px-1.5 py-[3px]">
              <span className={`w-7 ${c}`}>{m}</span>
              <span className="flex-1 text-white/60">{path}</span>
              <span className="text-white/35">{ms}</span>
            </span>
          ))}
        </span>
      );
    case "cloud":
      return (
        <span className="flex h-full items-center gap-1.5">
          {["us-east", "eu-west", "ap-south"].map((r, n) => (
            <span key={r} className="flex flex-1 flex-col gap-[3px] rounded-md border border-white/10 bg-white/[0.03] p-1.5">
              {[0, 1].map((k) => (
                <span key={k} className="flex items-center gap-1">
                  <i className="eco-led h-[4px] w-[4px] rounded-full bg-[#6ee7a1]" style={{ animationDelay: `${(n * 2 + k) * 0.4}s` }} />
                  <i className="h-[3px] flex-1 rounded-sm bg-white/15" />
                </span>
              ))}
              <span className="mono text-[8px] leading-none text-white/40">{r}</span>
            </span>
          ))}
        </span>
      );
  }
}
