import { Pill, Window, t } from "./shared";

const KPIS = [
  { label: "Active users", value: 8973, unit: "", t: 0.08 },
  { label: "Orders today", value: 1284, unit: "", t: 0.14 },
  { label: "Avg. response", value: 101, unit: "ms", t: 0.2 },
];

// Area chart, 0..520 × 0..150
const LINE = "M0 118 C40 112 60 96 96 100 S150 74 190 80 S250 58 290 64 S352 40 392 46 S460 22 520 18";

const ACTIVITY = [
  { t: 0.5, dot: "#6ee7a1", s: "Order #10482 delivered" },
  { t: 0.58, dot: "#a9b8ff", s: "New sign-up · Enterprise plan" },
  { t: 0.66, dot: "#ff9a52", s: "Refund approved by agent" },
  { t: 0.74, dot: "#6ee7a1", s: "Inventory synced · 3 stores" },
  { t: 0.82, dot: "#a9b8ff", s: "Weekly report generated" },
];

export function DashboardScreen() {
  return (
    <Window url="app.yourproduct.com/overview">
      <div className="flex h-full">
        <nav className="flex w-[52px] shrink-0 flex-col items-center gap-3 border-r border-white/[0.07] bg-[#0b1129] py-4">
          <span className="h-6 w-6 rounded-md bg-[#F06F15]" />
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`h-5 w-5 rounded-md ${i === 0 ? "bg-white/25" : "bg-white/[0.08]"}`} />
          ))}
        </nav>
        <div className="flex min-w-0 flex-1 flex-col gap-3.5 p-5">
          <div className="sp-in flex items-center justify-between" style={t(0)}>
            <div>
              <p className="text-[17px] font-semibold tracking-[-0.01em] text-white">Operations overview</p>
              <p className="text-[10.5px] text-white/40">Demo workspace · last 24 hours</p>
            </div>
            <Pill tone="blue">● Live</Pill>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {KPIS.map((k) => (
              <div key={k.label} className="sp-in rounded-xl border border-white/[0.07] bg-white/[0.03] p-3.5" style={t(k.t)}>
                <p className="text-[10.5px] text-white/45">{k.label}</p>
                <p className="mt-1.5 text-[24px] font-semibold tracking-[-0.02em] text-[#a9b8ff]">
                  <span data-count={k.value} data-t={k.t}>
                    {k.value.toLocaleString("en-US")}
                  </span>
                  <span className="ml-0.5 text-[13px] text-white/40">{k.unit}</span>
                </p>
              </div>
            ))}
          </div>

          <div className="grid min-h-0 flex-1 grid-cols-[1.55fr_1fr] gap-3">
            <div className="sp-in rounded-xl border border-white/[0.07] bg-white/[0.03] p-3.5" style={t(0.24)}>
              <div className="flex items-center justify-between">
                <p className="text-[11.5px] text-white/70">Throughput</p>
                <p className="mono text-[9.5px] text-white/35">req / min</p>
              </div>
              <svg viewBox="0 0 520 150" className="mt-2 h-[150px] w-full" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="lt-area" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#F06F15" stopOpacity="0.35" />
                    <stop offset="1" stopColor="#F06F15" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[30, 70, 110].map((y) => (
                  <line key={y} x1="0" x2="520" y1={y} y2={y} stroke="white" strokeOpacity="0.06" />
                ))}
                <path d={`${LINE} L520 150 L0 150 Z`} fill="url(#lt-area)" className="sp-in" style={t(0.5)} />
                <path d={LINE} pathLength={1} fill="none" stroke="#F06F15" strokeWidth="2.5" className="sp-draw" style={t(0.28)} />
              </svg>
            </div>
            <div className="sp-in rounded-xl border border-white/[0.07] bg-white/[0.03] p-3.5" style={t(0.4)}>
              <p className="text-[11.5px] text-white/70">Recent activity</p>
              <ul className="mt-2.5 space-y-2.5">
                {ACTIVITY.map((a) => (
                  <li key={a.s} className="sp-in flex items-center gap-2 text-[10.5px] text-white/65" style={t(a.t)}>
                    <i className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: a.dot }} />
                    {a.s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Window>
  );
}
