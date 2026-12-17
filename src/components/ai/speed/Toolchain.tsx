import Image from "next/image";
import { siClaude, siCursor, siGithubactions, siGithubcopilot, siJest } from "simple-icons";
import { claims } from "@/content/ai/claims";
import { toolchain } from "@/content/ai/speed";

const ICONS = {
  cursor: siCursor,
  copilot: siGithubcopilot,
  claude: siClaude,
  jest: siJest,
  actions: siGithubactions,
} as const;

/**
 * Logos of tools in the AI-assisted engineering space. Wording is gated on
 * `claims.aiToolchainInHouse`: until marketing confirms it, the strip does not
 * say DianApps uses these tools.
 */
export function Toolchain() {
  const copy = claims.aiToolchainInHouse ? toolchain.inHouse : toolchain.generic;
  return (
    <div className="sp-toolchain grid gap-5 lg:grid-cols-12 lg:items-center lg:gap-10">
      <div className="lg:col-span-4">
        <p className="ai-kbd text-[var(--color-text)]">{copy.label}</p>
        <p className="mt-2 text-[0.85rem] leading-relaxed text-[var(--fg-muted)]">{copy.note}</p>
      </div>
      <ul className="flex flex-wrap gap-2.5 lg:col-span-8 lg:justify-end">
        {toolchain.items.map((t) => (
          <li key={t.name} className="ai-chip !min-h-[44px] bg-white !px-4 !text-[0.88rem] text-[var(--color-text)]">
            {t.icon === "openai" ? (
              <Image src="/assets/partners/openai.svg" alt="" width={18} height={18} className="h-[18px] w-[18px]" />
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
                <path d={ICONS[t.icon].path} />
              </svg>
            )}
            {t.name}
            {"sub" in t ? <span className="text-[var(--fg-muted)]">· {t.sub}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
