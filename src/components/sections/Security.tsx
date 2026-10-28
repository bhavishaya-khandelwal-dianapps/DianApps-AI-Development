import { security } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { TrustLayers } from "./TrustLayers";

export function Security() {
  return (
    <section id="security" aria-labelledby="security-title" className="theme-ink grain section">
      <div className="shell">
        <div className="mb-[var(--head-gap)] grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow mb-6 text-white/60">Security & trust</p>
            <h2 id="security-title" className="h2">
              {security.title}
            </h2>
          </div>
          <p className="lede self-end lg:col-span-5" data-reveal>
            {security.sub}
          </p>
        </div>
        <div data-reveal>
          <TrustLayers pillars={security.pillars} />
        </div>

        <aside aria-labelledby="security-cta" className="relative mt-[var(--block-gap)] overflow-hidden rounded-[28px] border border-white/10 bg-ink-2 p-8 sm:p-12 lg:p-16" data-reveal>
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-20 h-[420px] w-[520px] rounded-full bg-blue/40 blur-[100px]" />
          <div className="relative grid gap-10 lg:grid-cols-12">
            <h3 id="security-cta" className="h2 !text-[clamp(2rem,3.8vw,3.5rem)] lg:col-span-7">
              {security.cta.title}
            </h3>
            <div className="self-end lg:col-span-5">
              <p className="lede">{security.cta.text}</p>
              <ButtonLink href="#contact" className="mt-8">
                {security.cta.button}
              </ButtonLink>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
