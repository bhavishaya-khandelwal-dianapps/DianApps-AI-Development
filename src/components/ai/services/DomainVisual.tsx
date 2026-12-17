import type { Visual } from "@/content/ai/services";

/**
 * Decorative, domain-specific diagrams for Section 06. All values are
 * illustrative and labelled as such; the meaning is carried by the card text.
 */
export function DomainVisual({ kind }: { kind: Visual }) {
  const V = visuals[kind];
  return (
    <figure className="svc-visual" data-kind={kind} aria-hidden="true">
      <V />
      <figcaption className="svc-visual-cap">Illustrative</figcaption>
    </figure>
  );
}

/* 01 — value × feasibility scoring matrix */
function Matrix() {
  const dots = [
    [62, 128, 0],
    [96, 150, 0],
    [128, 104, 0],
    [176, 140, 0],
    [214, 88, 1],
    [248, 52, 2],
    [150, 60, 0],
    [270, 118, 0],
  ] as const;
  return (
    <svg viewBox="0 0 320 190" className="w-full">
      <rect x="40" y="16" width="264" height="148" rx="6" className="svc-fill-soft" />
      <rect x="172" y="16" width="132" height="74" rx="6" className="svc-fill-hot" />
      <path d="M172 16v148M40 90h264" className="svc-stroke" strokeDasharray="3 5" />
      <path d="M40 16v148h264" className="svc-stroke-strong" fill="none" />
      <text x="34" y="20" textAnchor="end" className="svc-t">value</text>
      <text x="304" y="180" textAnchor="end" className="svc-t">feasibility</text>
      <text x="296" y="32" textAnchor="end" className="svc-t svc-t-hot">pilot first</text>
      {dots.map(([x, y, k], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={k ? 7 : 5}
          className={k === 2 ? "svc-dot-signal ai-pulse" : k === 1 ? "svc-dot-blue" : "svc-dot"}
        />
      ))}
      <path d="M248 52 L214 88" className="svc-stroke" strokeDasharray="2 4" />
    </svg>
  );
}

/* 02 — prompt → grounded completion */
function Prompt() {
  return (
    <div className="ai-code rounded-[14px] bg-black/30 p-4 text-[0.74rem] text-white/80 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] sm:p-5">
      <p>
        <span className="tok-c"># prompt</span>
      </p>
      <p>
        <span className="tok-k">system</span>: <span className="tok-s">&quot;Answer only from the cited policy.&quot;</span>
      </p>
      <p>
        <span className="tok-k">user</span>: <span className="tok-s">&quot;Can unused leave carry over?&quot;</span>
      </p>
      <p className="my-2 flex items-center gap-2 text-cyan">
        <span className="h-px flex-1 bg-gradient-to-r from-cyan/60 to-transparent" />
        <span className="tok-f">completion</span>
      </p>
      <p className="text-white">
        Yes, up to the limit in the leave policy, if approved by your manager.{" "}
        <span className="rounded bg-violet/25 px-1 text-violet-300">[1]</span>
        <span className="ai-caret ml-1 text-cyan/80" />
      </p>
      <p className="mt-2">
        <span className="tok-c">source</span> <span className="tok-n">hr/leave-policy.pdf</span>
        <span className="tok-c"> · grounded · eval passed</span>
      </p>
    </div>
  );
}

/* 03 — agent graph: plan → tools → check → approval */
function Agents() {
  const tools = [
    { y: 34, t: "search" },
    { y: 90, t: "crm.update" },
    { y: 146, t: "email.draft" },
  ];
  return (
    <svg viewBox="0 0 340 180" className="w-full">
      {tools.map((n) => (
        <g key={n.t}>
          <path d={`M88 90 C 120 90, 118 ${n.y}, 150 ${n.y}`} className="svc-edge ai-flow-slow" />
          <path d={`M232 ${n.y} C 262 ${n.y}, 252 90, 268 90`} className="svc-edge ai-flow-slow" />
          <rect x="150" y={n.y - 14} width="82" height="28" rx="14" className="svc-node" />
          <text x="191" y={n.y + 4} textAnchor="middle" className="svc-t svc-mono">
            {n.t}
          </text>
        </g>
      ))}
      <rect x="14" y="68" width="74" height="44" rx="10" className="svc-node-strong" />
      <text x="51" y="94" textAnchor="middle" className="svc-t svc-t-inv">planner</text>
      <rect x="268" y="68" width="60" height="44" rx="10" className="svc-node" />
      <text x="298" y="87" textAnchor="middle" className="svc-t">check</text>
      <text x="298" y="101" textAnchor="middle" className="svc-t svc-t-hot">approve</text>
      <circle cx="326" cy="70" r="5" className="svc-dot-signal ai-pulse" />
    </svg>
  );
}

/* 04 — query → ranked chunks → grounded answer */
function Retrieval() {
  const chunks = [
    { w: 0.92, t: "policy.pdf §4" },
    { w: 0.74, t: "handbook.md" },
    { w: 0.51, t: "faq/leave" },
  ];
  return (
    <svg viewBox="0 0 320 190" className="w-full">
      <rect x="10" y="10" width="300" height="30" rx="15" className="svc-node" />
      <text x="26" y="29" className="svc-t svc-mono">query → embed</text>
      <circle cx="292" cy="25" r="4" className="svc-dot-blue ai-pulse" />
      {chunks.map((c, i) => (
        <g key={c.t} transform={`translate(${24 + i * 8} ${54 + i * 34})`}>
          <rect width={272 - i * 16} height="28" rx="6" className={i === 0 ? "svc-node-hot" : "svc-node"} />
          <text x="12" y="18" className="svc-t svc-mono">
            {c.t}
          </text>
          <rect x={140 - i * 8} y="11" width="100" height="6" rx="3" className="svc-fill-soft" />
          <rect x={140 - i * 8} y="11" width={100 * c.w} height="6" rx="3" className="svc-bar" />
        </g>
      ))}
      <path d="M160 156v10" className="svc-stroke-strong" />
      <rect x="64" y="166" width="192" height="20" rx="10" className="svc-node-strong" />
      <text x="160" y="180" textAnchor="middle" className="svc-t svc-t-inv">grounded answer [1][2]</text>
    </svg>
  );
}

/* 05 — detection boxes over an image grid */
function Vision() {
  const cells = Array.from({ length: 6 }, (_, i) => ({ x: 8 + (i % 3) * 104, y: 8 + Math.floor(i / 3) * 88 }));
  const boxes = [
    { c: 0, x: 22, y: 22, w: 48, h: 40, t: "defect" },
    { c: 2, x: 16, y: 18, w: 62, h: 30, t: "OCR" },
    { c: 4, x: 30, y: 16, w: 44, h: 52, t: "pallet" },
  ];
  return (
    <svg viewBox="0 0 320 184" className="w-full">
      {cells.map((c, i) => (
        <g key={i} transform={`translate(${c.x} ${c.y})`}>
          <rect width="96" height="80" rx="6" className="svc-fill-soft" />
          <circle cx={30 + (i % 3) * 14} cy={44} r={16 + (i % 2) * 6} className="svc-shape" />
          <rect x={52} y={22 + (i % 2) * 14} width="30" height="36" rx="3" className="svc-shape" />
        </g>
      ))}
      {boxes.map((b) => {
        const c = cells[b.c];
        return (
          <g key={b.t} transform={`translate(${c.x + b.x} ${c.y + b.y})`}>
            <rect width={b.w} height={b.h} className="svc-box" />
            <rect y="-13" width={b.t.length * 6.4 + 10} height="13" className="svc-box-tag" />
            <text x="5" y="-3.5" className="svc-t svc-t-inv svc-mono">
              {b.t}
            </text>
          </g>
        );
      })}
      <path d="M8 100 H312" className="svc-scan" />
    </svg>
  );
}

/* 06 — integration bus between business systems and the AI platform */
function Bus() {
  const top = ["CRM", "ERP", "Data platform", "Web & mobile"];
  const bottom = ["Model API", "Vector store", "Registry", "Monitoring"];
  return (
    <svg viewBox="0 0 640 170" className="w-full">
      <text x="12" y="16" className="svc-t svc-mono">your systems</text>
      <text x="12" y="166" className="svc-t svc-mono">ai platform</text>
      {top.map((t, i) => (
        <g key={t} transform={`translate(${24 + i * 154} 24)`}>
          <rect width="130" height="34" rx="8" className="svc-node" />
          <text x="65" y="22" textAnchor="middle" className="svc-t">
            {t}
          </text>
          <path d="M65 34v29" className="svc-stroke-strong" />
        </g>
      ))}
      <rect x="12" y="80" width="616" height="10" rx="5" className="svc-fill-soft" />
      <path d="M18 85 H622" className="svc-edge ai-flow" />
      <circle r="5" cy="85" className="svc-dot-blue svc-packet" />
      <circle r="5" cy="85" className="svc-dot-signal svc-packet svc-packet-b" />
      {bottom.map((t, i) => (
        <g key={t} transform={`translate(${24 + i * 154} 112)`}>
          <path d="M65 -22v22" className="svc-stroke-strong" />
          <rect width="130" height="34" rx="8" className={i === 0 ? "svc-node-strong" : "svc-node"} />
          <text x="65" y="22" textAnchor="middle" className={`svc-t ${i === 0 ? "svc-t-inv" : ""}`}>
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

const visuals: Record<Visual, () => React.JSX.Element> = {
  matrix: Matrix,
  prompt: Prompt,
  agents: Agents,
  retrieval: Retrieval,
  vision: Vision,
  bus: Bus,
};
