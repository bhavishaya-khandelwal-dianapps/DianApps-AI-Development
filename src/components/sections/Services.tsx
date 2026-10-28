import { services, servicesCta, servicesIntro } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { ServiceIndex } from "./ServiceIndex";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="theme-ink section">
      <div className="shell">
        <div className="mb-[var(--head-gap)] grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow mb-6 text-white/60">Core services · 08</p>
            <h2 id="services-title" className="h2">
              {servicesIntro.title}
            </h2>
          </div>
          <p className="lede self-end lg:col-span-4 lg:col-start-9" data-reveal>
            {servicesIntro.sub}
          </p>
        </div>

        <div data-reveal>
          <ServiceIndex items={services} />
        </div>

        <aside
          aria-labelledby="services-cta"
          className="mt-[var(--block-gap)] grid gap-10 border-t border-white/12 pt-12 lg:grid-cols-12"
          data-reveal
        >
          <h3 id="services-cta" className="h3 !text-[clamp(1.75rem,3vw,2.75rem)] lg:col-span-6">
            {servicesCta.title}
          </h3>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="lede">{servicesCta.text}</p>
            <ButtonLink href="#contact" className="mt-8">
              {servicesCta.button}
            </ButtonLink>
          </div>
        </aside>
      </div>
    </section>
  );
}
