import { Check, Pill, Window, t } from "./shared";

const STAGES = [
  { s: "Build", d: "1m 42s", t: 0.06 },
  { s: "Test", d: "312 passed", t: 0.16 },
  { s: "Security scan", d: "0 critical", t: 0.26 },
  { s: "Deploy", d: "canary → 100%", t: 0.36 },
];

const REGIONS = [
  { r: "us-east-1", n: 6, t: 0.5 },
  { r: "eu-west-1", n: 4, t: 0.58 },
  { r: "ap-south-1", n: 5, t: 0.66 },
];

const SPARK = "M0 30 L30 28 L60 31 L90 26 L120 29 L150 24 L180 27 L210 22 L240 25 L270 20 L300 23 L330 18 L360 21";

export function CloudScreen() {
  return (
    <Window title="Release v2.4 → production" right={<Pill>● healthy</Pill>}>
      <div className="flex h-full flex-col gap-4 p-5">
        {/* Pipeline */}
        <div className="grid grid-cols-4 gap-2.5">
          {STAGES.map((s, i) => (
            <div key={s.s} className="lt-step relative rounded-xl border border-white/[0.07] bg-white/[0.03] p-3" style={t(s.t)}>
              <div className="flex items-center justify-between">
                <p className="text-[12px] text-white/85">{s.s}</p>
                <span className="relative grid h-4 w-4 place-items-center">
                  <span className="lt-step-wait absolute h-2 w-2 rounded-full border border-white/30" />
                  <span className="lt-step-run absolute h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#ff9a52] border-t-transparent" />
                  <Check className="lt-step-done absolute" />
                </span>
              </div>
              <p className="lt-step-done mono mt-1 text-[10px] text-white/40">{s.d}</p>
              {i < STAGES.length - 1 && <span aria-hidden="true" className="absolute -right-2.5 top-1/2 h-px w-2.5 bg-white/15" />}
            </div>
          ))}
        </div>
        <div className="sp-in" style={t(0.36)}>
          <div className="mono mb-1.5 flex justify-between text-[10px] text-white/45">
            <span>Rolling out to production</span>
            <span>
              <span data-count="100" data-t="0.36">
                100
              </span>
              %
            </span>
          </div>
          <span className="block h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
            <span className="sp-grow block h-full bg-[linear-gradient(90deg,#F06F15,#ff9a52)]" style={{ ...t(0.36), "--rate": 2.4 } as React.CSSProperties} />
          </span>
        </div>

        {/* Regions */}
        <div className="grid grid-cols-3 gap-2.5">
          {REGIONS.map((r) => (
            <div key={r.r} className="sp-in rounded-xl border border-white/[0.07] bg-white/[0.03] p-3" style={t(r.t)}>
              <div className="flex items-center justify-between">
                <p className="mono text-[11px] text-white/80">{r.r}</p>
                <Pill>ok</Pill>
              </div>
              <div className="mt-3 flex gap-1.5">
                {Array.from({ length: 6 }, (_, k) => (
                  <span
                    key={k}
                    className={`h-4 flex-1 rounded-[3px] ${k < r.n ? "sp-in bg-[#6ee7a1]/70" : "bg-white/[0.06]"}`}
                    style={k < r.n ? t(r.t + 0.03 + k * 0.015) : undefined}
                  />
                ))}
              </div>
              <p className="mt-2 text-[10px] text-white/40">{r.n} instances</p>
            </div>
          ))}
        </div>

        {/* Health */}
        <div className="sp-in flex flex-1 items-end gap-5 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3.5" style={t(0.72)}>
          <div className="shrink-0">
            <p className="text-[10.5px] text-white/45">Error rate</p>
            <p className="mt-1 text-[22px] font-semibold text-white">0.02%</p>
          </div>
          <svg viewBox="0 0 360 40" className="h-[52px] flex-1" preserveAspectRatio="none" aria-hidden="true">
            <path d={SPARK} pathLength={1} fill="none" stroke="#6ee7a1" strokeWidth="2" className="sp-draw" style={t(0.74)} />
          </svg>
          <Pill tone="blue">rollback ready</Pill>
        </div>
      </div>
    </Window>
  );
}
