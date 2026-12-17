import { SectionHead } from "@/components/ai/shared/SectionHead";
import { StatBoard } from "@/components/ai/excellence/StatBoard";
import { ProblemFixLedger } from "@/components/ai/excellence/ProblemFixLedger";
import { AwardsShowcase } from "@/components/sections/AwardsShowcase";
import { ButtonLink } from "@/components/ui/Button";
import { awards } from "@/content/home";
import { awardsHead, excellenceHead, stats, whyChoose } from "@/content/ai/excellence";

/** Section 10 — Engineering excellence: stats, problem → fix ledger, real award badges. */
export function Excellence() {
  return (
    <section id="why-dianapps" aria-labelledby="ai-excellence-title" className="theme-white section relative">
      <div className="shell">
        <SectionHead id="ai-excellence-title" eyebrow={excellenceHead.eyebrow} title={excellenceHead.title} />

        <StatBoard stats={stats} />

        <div className="mt-[var(--block-gap)] grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+32px)]" data-reveal>
              <h3 id="ai-why-title" className="h3">
                {whyChoose.title}
              </h3>
              <p className="mt-5 leading-relaxed text-[var(--fg-muted)]">{whyChoose.sub}</p>
              <ButtonLink href={whyChoose.cta.href} className="mt-8">
                {whyChoose.cta.label}
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-8">
            <ProblemFixLedger cards={whyChoose.cards} />
          </div>
        </div>

        <div className="mt-[var(--block-gap)]">
          <h3 className="h3 mb-8 max-w-[24ch]" data-reveal>
            {awardsHead.title}
          </h3>
          <AwardsShowcase badges={awards.badges} />
        </div>
      </div>
    </section>
  );
}
