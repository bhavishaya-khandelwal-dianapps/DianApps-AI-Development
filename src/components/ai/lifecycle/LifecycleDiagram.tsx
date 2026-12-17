/**
 * Production AI architecture, assembled stage by stage. Each <g> belongs to
 * the stage that introduces it; `stateOf(n)` returns past | current | future.
 * With no active stage (static mode) everything is shown as the final state.
 */

type State = "past" | "current" | "future";

function Box({
  x,
  y,
  w,
  h,
  label,
  sub,
  strong,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  strong?: boolean;
}) {
  const cy = y + h / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} className={strong ? "lc-box lc-box-strong" : "lc-box"} />
      <text x={x + w / 2} y={sub ? cy - 2 : cy + 4} textAnchor="middle" className="lc-t">
        {label}
      </text>
      {sub ? (
        <text x={x + w / 2} y={cy + 12} textAnchor="middle" className="lc-t-sub">
          {sub}
        </text>
      ) : null}
    </g>
  );
}

export function LifecycleDiagram({ stateOf }: { stateOf: (n: number) => State | undefined }) {
  const G = (n: number, children: React.ReactNode) => (
    <g className="lc-g" data-state={stateOf(n)}>
      {children}
    </g>
  );

  return (
    <svg viewBox="0 0 448 512" className="lc-svg w-full" role="img" aria-labelledby="lc-diagram-title lc-diagram-desc">
      <title id="lc-diagram-title">Production AI architecture</title>
      <desc id="lc-diagram-desc">
        Use-case scorecard; data sources feeding an ingestion pipeline and vector store; orchestration with the model;
        an evaluation harness; an API gateway serving apps and business systems; and monitoring with a drift and
        retraining loop back to the model.
      </desc>
      <defs>
        <marker id="lc-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 8 4 0 8z" className="lc-arrowhead" />
        </marker>
      </defs>

      {/* Layer guides */}
      <g className="lc-guides" aria-hidden="true">
        <text x="16" y="88" className="lc-t-sub">data</text>
        <text x="316" y="140" className="lc-t-sub">evaluation</text>
        <text x="16" y="448" className="lc-t-sub">operations</text>
      </g>

      {G(1, <>
        <Box x={130} y={14} w={180} h={46} label="Use-case scorecard" sub="problem · users · value" />
        <rect x={322} y={24} width={100} height={26} rx={13} className="lc-pill" />
        <text x={372} y={41} textAnchor="middle" className="lc-t-sub lc-t-on">success metric</text>
        <path d="M310 37 H322" className="lc-edge" />
      </>)}

      {G(2, <>
        <Box x={16} y={96} w={120} h={28} label="CRM / ERP" />
        <Box x={16} y={132} w={120} h={28} label="Documents" />
        <Box x={16} y={168} w={120} h={28} label="Data warehouse" />
        <path d="M76 196 V224" className="lc-edge" markerEnd="url(#lc-arrow)" />
        <Box x={16} y={226} w={120} h={38} label="Ingestion pipeline" sub="clean · embed" />
      </>)}

      {G(3, <>
        <path d="M76 264 V298" className="lc-edge" markerEnd="url(#lc-arrow)" />
        <Box x={16} y={300} w={120} h={38} label="Vector store" sub="embeddings" />
        <path d="M220 60 V94" className="lc-edge lc-edge-soft" markerEnd="url(#lc-arrow)" />
        <Box x={166} y={96} w={120} h={44} label="Model" sub="LLM / ML" strong />
        <path d="M226 188 V142" className="lc-edge" markerEnd="url(#lc-arrow)" />
        <Box x={166} y={190} w={120} h={46} label="Orchestration" sub="agents · tools" />
        <path d="M136 319 H150 V213 H164" className="lc-edge" markerEnd="url(#lc-arrow)" />
      </>)}

      {G(4, <>
        <Box x={316} y={150} w={108} h={76} label="Eval harness" sub="tests · metrics" />
        <path d="M286 112 H300 V168 H314" className="lc-edge lc-edge-soft" markerEnd="url(#lc-arrow)" />
        <path d="M286 213 H314" className="lc-edge lc-edge-soft" markerEnd="url(#lc-arrow)" />
      </>)}

      {G(5, <>
        <path d="M226 236 V298" className="lc-edge" markerEnd="url(#lc-arrow)" />
        <Box x={166} y={300} w={120} h={38} label="API gateway" sub="auth · rate limits" />
        <path d="M226 338 V358 H146 V378" className="lc-edge" markerEnd="url(#lc-arrow)" />
        <path d="M226 358 H306 V378" className="lc-edge" markerEnd="url(#lc-arrow)" />
        <Box x={86} y={380} w={120} h={34} label="Web & mobile apps" />
        <Box x={246} y={380} w={120} h={34} label="Business systems" />
      </>)}

      {G(6, <>
        <path d="M146 414 V452 M306 414 V452" className="lc-edge lc-edge-soft" />
        <Box x={16} y={454} w={408} h={42} label="Monitoring · drift · cost" sub="quality · latency · usage" strong />
        <path d="M424 475 H438 V80 H270 V94" className="lc-edge lc-loop ai-flow-slow" markerEnd="url(#lc-arrow)" />
        <text x="430" y="300" className="lc-t-sub lc-t-on" transform="rotate(-90 430 300)" textAnchor="middle">
          retrain loop
        </text>
      </>)}
    </svg>
  );
}
