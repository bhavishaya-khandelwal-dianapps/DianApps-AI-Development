/**
 * Shared bits for the laptop screen states. Every screen is drawn at the
 * display's design size (828×500) and reveals itself from `--sp` (0 → 1,
 * that screen's scroll progress, set by LaptopHero). Elements opt in with:
 *   .sp-in   fade/rise once --sp passes --t
 *   .sp-grow scaleX from 0 → 1 after --t
 *   .sp-draw SVG stroke draw (pathLength=1) after --t
 * Static/mobile rendering leaves --sp at 1, i.e. the finished state.
 * All content is illustrative demo UI.
 */

export const t = (v: number) => ({ "--t": v }) as React.CSSProperties;

export function Window({ title, url, children, right }: { title?: string; url?: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col bg-[#0a0f24] text-[12px] text-white/80">
      <div className="flex h-[34px] shrink-0 items-center gap-3 border-b border-white/[0.07] bg-[#0d1330] px-3.5">
        <span className="flex gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        {url ? (
          <span className="mono ml-2 flex-1 rounded-md bg-white/[0.06] px-3 py-1 text-[10.5px] text-white/50">{url}</span>
        ) : (
          <span className="mono ml-2 flex-1 text-[10.5px] text-white/45">{title}</span>
        )}
        {right}
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}

export function Pill({ children, tone = "green" }: { children: React.ReactNode; tone?: "green" | "orange" | "blue" }) {
  const c = { green: "bg-[#1f3d2e] text-[#6ee7a1]", orange: "bg-[#3d2414] text-[#ff9a52]", blue: "bg-[#1c2552] text-[#a9b8ff]" }[tone];
  return <span className={`mono inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[9.5px] ${c}`}>{children}</span>;
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`h-3.5 w-3.5 ${className}`} aria-hidden="true">
      <circle cx="8" cy="8" r="7.5" fill="#1f3d2e" />
      <path d="M4.8 8.2l2.1 2.1 4.3-4.6" fill="none" stroke="#6ee7a1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
