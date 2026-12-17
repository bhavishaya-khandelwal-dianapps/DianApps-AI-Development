import { stages, stageDomains, domains, type DomainId, type StageId, type SimStep } from "@/content/ai/security";

export const domainTone: Record<DomainId, string> = {
  design: "var(--color-blue-300)",
  data: "var(--color-cyan)",
  governance: "var(--color-violet-300)",
};

type Props = {
  activeDomain: DomainId;
  /** Stages lit by the current selection (domain, control or simulation). */
  lit: Set<StageId>;
  /** Simulation state per stage, if a run is in progress or finished. */
  sim: Map<StageId, SimStep["status"]> | null;
  current: StageId | null;
};

/**
 * The request path as an ordered list: one row per stage, a spine on the left,
 * and three zone rails on the right showing which domain acts at each stage.
 * Everything after the user sits inside the dashed trust boundary.
 */
export function RequestPath({ activeDomain, lit, sim, current }: Props) {
  const [entry, ...inside] = stages;
  const row = (s: (typeof stages)[number], i: number) => {
    const acts = stageDomains(s.id);
    const status = sim?.get(s.id);
    const on = lit.has(s.id);
    const dim = sim ? !status : !on;
    return (
      <li
        key={s.id}
        className="ai-sec-row"
        data-entry={i === 0 || undefined}
        data-on={on || undefined}
        data-status={status}
        data-current={current === s.id || undefined}
        data-dim={dim || undefined}
      >
        <span className="ai-sec-node" aria-hidden="true">
          {status === "block" ? "×" : status === "skip" ? "–" : status === "pass" ? "✓" : null}
        </span>
        <span className="min-w-0">
          <span className="ai-kbd mr-2 text-mist/70">{String(i).padStart(2, "0")}</span>
          <span className="font-semibold text-white">{s.label}</span>
          <span className="block text-[0.82rem] leading-snug text-mist">{s.note}</span>
        </span>
        <span className="ai-sec-rails" aria-hidden="true">
          {domains.map((d) => (
            <span
              key={d.id}
              className="ai-sec-rail"
              data-acts={acts.includes(d.id) || undefined}
              data-active={d.id === activeDomain || undefined}
              style={{ ["--tone" as string]: domainTone[d.id] }}
            />
          ))}
        </span>
        <span className="sr-only">
          {acts.length ? ` — controls from: ${acts.map((a) => domains.find((d) => d.id === a)!.title).join(", ")}` : ""}
          {status === "block" ? " — blocked" : status === "pass" ? " — passed" : status === "skip" ? " — not required" : ""}
          {!sim && on ? " — highlighted" : ""}
        </span>
      </li>
    );
  };

  return (
    <div className="relative" style={{ ["--tone" as string]: domainTone[activeDomain] }}>
      <div className="mb-4 flex items-end justify-between gap-4 pl-1">
        <p className="ai-kbd text-mist">Request path</p>
        <p className="ai-sec-rails ai-sec-head-rails" aria-hidden="true">
          {domains.map((d) => (
            <span
              key={d.id}
              className="ai-kbd ai-sec-rail-label"
              style={{ color: d.id === activeDomain ? domainTone[d.id] : undefined }}
            >
              {d.short}
            </span>
          ))}
        </p>
      </div>
      <ol className="ai-sec-path" aria-label="Request path, from user to audit log">
        {row(entry, 0)}
        <li className="ai-sec-boundary">
          <span className="ai-kbd absolute -top-[0.6rem] left-4 bg-[#0a0e24] px-2 text-[0.62rem] text-mist">
            Trust boundary
          </span>
          <ol className="ai-sec-path" aria-label="Inside the trust boundary">
            {inside.map((s, k) => row(s, k + 1))}
          </ol>
        </li>
      </ol>
      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 pl-1" aria-hidden="true">
        {domains.map((d) => (
          <li key={d.id} className="flex items-center gap-2 text-[0.78rem] text-mist">
            <span className="h-1.5 w-5 rounded-full" style={{ background: domainTone[d.id], opacity: d.id === activeDomain ? 1 : 0.4 }} />
            {d.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
