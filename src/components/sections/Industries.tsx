import { industries, industriesIntro } from "@/content/home";
import { IndustryExplorer } from "./IndustryExplorer";

export function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-title" className="theme-paper section">
      <div className="shell">
        <div className="mb-[var(--head-gap)] grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow mb-6 text-muted">Industries · 14</p>
            <h2 id="industries-title" className="h2">
              {industriesIntro.title}
            </h2>
          </div>
          <p className="lede self-end lg:col-span-4 lg:col-start-9" data-reveal>
            {industriesIntro.sub}
          </p>
        </div>
        <div data-reveal>
          <IndustryExplorer items={industries} />
        </div>
      </div>
    </section>
  );
}
