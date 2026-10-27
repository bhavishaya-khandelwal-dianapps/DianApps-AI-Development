import { partners, partnersIntro } from "@/content/home";
import { PartnerEcosystem } from "./PartnerEcosystem";

export function Partners() {
  return (
    <section id="partners" aria-labelledby="partners-title" className="theme-ink-2 grain section relative overflow-hidden">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(60%_60%_at_30%_60%,black,transparent)]" />
      <div className="shell relative">
        <div className="mb-12 grid gap-8 lg:grid-cols-12" data-reveal>
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6 text-white/60">Technology partnerships</p>
            <h2 id="partners-title" className="h2">
              {partnersIntro.title}
            </h2>
          </div>
          <p className="lede self-end lg:col-span-4 lg:col-start-9">
            Pick a partner to see how we build with their platform.
          </p>
        </div>
        <div data-reveal>
          <PartnerEcosystem items={partners} />
        </div>
      </div>
    </section>
  );
}
