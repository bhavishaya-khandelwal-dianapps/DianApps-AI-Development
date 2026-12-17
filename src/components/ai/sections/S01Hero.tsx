import Image from "next/image";
import { hero } from "@/content/ai/hero";
import { partnerStrip } from "@/content/ai/claims";
import { ButtonLink } from "@/components/ui/Button";
import { HeroEvolution } from "@/components/ai/hero/HeroEvolution";

/** Section 01 — Evolution hero. Copy is server-rendered; only the canvas is a client island. */
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="ai-hero-title"
      className="theme-ink grain relative overflow-hidden pb-10 pt-[calc(var(--nav-h)+clamp(32px,5svh,72px))]"
    >
      <div aria-hidden="true" className="ai-glow" style={{ ["--gx" as string]: "78%", ["--gy" as string]: "8%" }} />
      <div
        aria-hidden="true"
        className="grid-lines pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_60%_at_50%_70%,black,transparent)]"
      />

      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <h1 id="ai-hero-title" className="lg:col-span-8" data-reveal>
            <span className="eyebrow mb-7 flex text-mist">{hero.eyebrow}</span>
            <span className="sr-only">: </span>
            <span className="display block !text-[clamp(2.5rem,4.9vw,4.75rem)]">
              {hero.title[0]} <span className="ai-h-accent">{hero.title[1]}</span>
            </span>
          </h1>
          <div className="lg:col-span-4 lg:pb-2" data-reveal>
            <p className="lede">{hero.lede}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {hero.ctas.map((c) => (
                <ButtonLink key={c.label} href={c.href} variant={c.variant}>
                  {c.label}
                </ButtonLink>
              ))}
            </div>
          </div>
        </div>

        {/* Evolution stage: tall on phones (stages run top→bottom), wide band on desktop */}
        <div className="relative mt-12 h-[640px] sm:h-[580px] md:h-[clamp(340px,44svh,460px)] lg:mt-12" data-reveal>
          <HeroEvolution />
        </div>

        <div className="mt-12 grid gap-8 border-t border-white/10 pt-8 lg:grid-cols-12 lg:items-center">
          <p className="text-[0.95rem] leading-relaxed text-mist lg:col-span-6">{hero.sub}</p>
          <div className="lg:col-span-6">
            <p className="ai-kbd mb-4 text-mist lg:text-right">{partnerStrip.label}</p>
            <ul className="flex flex-wrap gap-3 lg:justify-end">
              {partnerStrip.items.map((p) => (
                <li key={p.name} className="ai-chip !min-h-[44px] !px-4 !text-[0.9rem] text-white/90">
                  <Image src={p.logo} alt="" width={p.w} height={p.h} className="h-5 w-auto" />
                  {p.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
