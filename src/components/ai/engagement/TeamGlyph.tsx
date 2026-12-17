import type { ModelId } from "@/content/ai/engagement";

/**
 * Small, decorative team-composition glyphs. Squares are people; the orange
 * square is the DianApps "outcome pixel". Not data: purely illustrative.
 */
export function TeamGlyph({ id, className = "" }: { id: ModelId; className?: string }) {
  const sq = (x: number, y: number, k: string, cls: string) => <rect key={k} x={x} y={y} width="9" height="9" rx="2" className={cls} />;
  return (
    <svg viewBox="0 0 120 36" className={`h-10 w-auto ${className}`} aria-hidden="true" focusable="false">
      {id === "fixed" ? (
        <>
          {/* a bounded team, a fixed path, one defined deliverable */}
          <rect x="1" y="4" width="46" height="28" rx="6" className="fill-none stroke-current opacity-30" strokeDasharray="3 3" />
          {[0, 1, 2, 3].map((i) => sq(8 + (i % 2) * 14, 9 + Math.floor(i / 2) * 12, `f${i}`, "fill-blue"))}
          <path d="M50 18 H96" className="stroke-current opacity-40" strokeWidth="1.5" />
          {[62, 74, 86].map((x) => (
            <circle key={x} cx={x} cy="18" r="2.5" className="fill-current opacity-50" />
          ))}
          {sq(104, 13.5, "o", "fill-signal")}
        </>
      ) : id === "dedicated" ? (
        <>
          {/* 2-5 specialists, continuous over a long roadmap */}
          {[0, 1, 2, 3, 4].map((i) => sq(4 + i * 14, 6, `d${i}`, i < 2 ? "fill-blue" : "fill-blue opacity-35"))}
          <path d="M4 27 H112" className="stroke-current opacity-30" strokeWidth="1.5" />
          <path d="M106 23 L112 27 L106 31" className="fill-none stroke-current opacity-50" strokeWidth="1.5" />
          {[20, 44, 68, 92].map((x) => (
            <path key={x} d={`M${x} 24 V30`} className="stroke-current opacity-30" strokeWidth="1.5" />
          ))}
        </>
      ) : (
        <>
          {/* your team, with specialists slotted in */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) =>
            sq(4 + i * 15, 13.5, `p${i}`, i === 2 || i === 4 ? "fill-blue" : "fill-none stroke-current opacity-35"),
          )}
          <path d="M2 8 H112 M2 28 H112" className="stroke-current opacity-15" strokeWidth="1" />
        </>
      )}
    </svg>
  );
}
