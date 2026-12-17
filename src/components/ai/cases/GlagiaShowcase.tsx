import Image from "next/image";
import type { AiCase } from "@/content/ai/cases";

const TRAITS = [
  { t: "Curiosity", w: "82%" },
  { t: "Empathy", w: "66%" },
  { t: "Structure", w: "48%" },
];

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0 rotate-90 text-mist sm:rotate-0">
      <path d="M4 12h14m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

/** Real Glagia visual plus an illustrative personality → profile → resonance matching flow. */
export function GlagiaShowcase({ c }: { c: AiCase }) {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-[var(--ai-radius-sm)] bg-[linear-gradient(90deg,#fef5f6,#dfedf6)]">
        <Image
          src={c.image.src}
          alt={c.image.alt}
          width={c.image.w}
          height={c.image.h}
          sizes="(min-width: 1024px) 52vw, 100vw"
          className="ai-case-shot h-auto w-full"
        />
      </div>

      <div
        role="img"
        aria-label="Illustrative interface: personality analysis builds an intelligent profile of values and traits, which is matched to roles by resonance rather than keywords"
        className="ai-case-float relative mx-auto -mt-8 flex w-[94%] flex-col items-stretch gap-2 rounded-[var(--ai-radius-sm)] bg-ink-2/95 p-3 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14),0_30px_60px_-30px_rgb(0_0_0/0.8)] backdrop-blur sm:-mt-14 sm:flex-row sm:items-center sm:p-4"
      >
        <div className="flex-1 rounded-lg bg-white/[0.04] p-3">
          <p className="ai-kbd text-[0.64rem] text-mist">Personality analysis</p>
          <ul className="mt-2.5 space-y-2">
            {TRAITS.map((t) => (
              <li key={t.t} className="text-[0.72rem] text-white/85">
                {t.t}
                <span className="mt-1 block h-1 overflow-hidden rounded-full bg-white/10">
                  <span className="ai-case-bar block h-full rounded-full bg-violet-300" style={{ width: t.w }} />
                </span>
              </li>
            ))}
          </ul>
        </div>
        <Arrow />
        <div className="flex-1 rounded-lg bg-white/[0.04] p-3">
          <p className="ai-kbd text-[0.64rem] text-mist">Intelligent profile</p>
          <div className="mt-2.5 flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#e0457b] to-violet text-[0.7rem] font-semibold">
              AR
            </span>
            <span className="text-[0.74rem] leading-tight text-white/90">
              Sample profile
              <span className="block text-mist">Values &amp; traits</span>
            </span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1">
            {["Growth", "Craft", "Autonomy"].map((v) => (
              <span key={v} className="rounded-full bg-white/10 px-2 py-0.5 text-[0.64rem] text-white/85">
                {v}
              </span>
            ))}
          </div>
        </div>
        <Arrow />
        <div className="flex-1 rounded-lg bg-white/[0.04] p-3">
          <p className="ai-kbd text-[0.64rem] text-mist">Resonance match</p>
          <div className="mt-2.5 flex items-center gap-3">
            <svg aria-hidden="true" viewBox="0 0 56 32" className="h-8 w-14 shrink-0">
              <circle cx="20" cy="16" r="13" fill="rgb(224 69 123 / 0.35)" />
              <circle cx="36" cy="16" r="13" fill="rgb(139 123 255 / 0.45)" className="ai-pulse" />
            </svg>
            <span className="text-[0.72rem] leading-tight text-white/90">
              Strong resonance
              <span className="block text-mist">Product Designer</span>
            </span>
          </div>
          <p className="mt-2.5 text-[0.64rem] text-mist">Matched on values, not keywords</p>
        </div>
      </div>
      <p className="ai-kbd mt-3 text-right text-[0.62rem] text-mist">Illustrative interface · sample data</p>
    </div>
  );
}
