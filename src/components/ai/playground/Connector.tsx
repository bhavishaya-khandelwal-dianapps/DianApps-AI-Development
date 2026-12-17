export type LinkState = "idle" | "live" | "done" | "error";

/**
 * SVG connector between two pipeline nodes. Only the segment that is carrying
 * work animates (dashed flow); finished segments turn solid.
 */
export function Connector({ dir, state, className = "" }: { dir: "h" | "v"; state: LinkState; className?: string }) {
  const h = dir === "h";
  return (
    <svg
      aria-hidden="true"
      className={`pg-link pg-link-${state} ${h ? "h-3 w-full" : "h-full w-3"} ${className}`}
      viewBox={h ? "0 0 100 12" : "0 0 12 100"}
      preserveAspectRatio="none"
    >
      <line x1={h ? 0 : 6} y1={h ? 6 : 0} x2={h ? 100 : 6} y2={h ? 6 : 100} className="pg-link-base" vectorEffect="non-scaling-stroke" />
      {state !== "idle" ? (
        <line
          x1={h ? 0 : 6}
          y1={h ? 6 : 0}
          x2={h ? 100 : 6}
          y2={h ? 6 : 100}
          className={`pg-link-top ${state === "live" ? "ai-flow" : ""}`}
          vectorEffect="non-scaling-stroke"
        />
      ) : null}
    </svg>
  );
}
