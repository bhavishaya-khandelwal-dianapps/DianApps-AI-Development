import { hero, heroCapabilities } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { HeroBackdrop } from "@/components/hero/HeroBackdrop";
import { LaptopHero } from "@/components/hero/LaptopHero";
import { Laptop } from "@/components/hero/Laptop";
import { EcosystemNodes } from "@/components/hero/EcosystemNodes";
import { CodeScreen } from "@/components/hero/screens/CodeScreen";
import { DashboardScreen } from "@/components/hero/screens/DashboardScreen";
import { ApiScreen } from "@/components/hero/screens/ApiScreen";
import { AgentsScreen } from "@/components/hero/screens/AgentsScreen";
import { CloudScreen } from "@/components/hero/screens/CloudScreen";
import { ClientStrip } from "./ClientStrip";
import { BlurWords } from "@/components/motion/BlurWords";

const SCREENS = [CodeScreen, DashboardScreen, ApiScreen, AgentsScreen, CloudScreen];

/**
 * Hero. Desktop (motion allowed): a pinned sequence where a closed laptop
 * slides in, opens, and walks through five engineering screens before the
 * ecosystem around it connects (LaptopHero). Otherwise: copy, then the open
 * laptop showing the product dashboard, then the capability list.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-section theme-paper grain relative isolate overflow-hidden">
      <LaptopHero>
        <HeroBackdrop />

        <div className="hero-layout shell">
          <div data-copy className="hero-copy">
            <p className="eyebrow mb-6 text-muted">{hero.eyebrow}</p>
            <BlurWords as="h1" id="hero-title" play="load" delay={0.15} text={hero.title} className="display hero-title max-w-[15ch]" />
            <p className="lede mt-7 max-w-[34rem]">{hero.sub}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href={hero.cta.href}>{hero.cta.label}</ButtonLink>
              <ButtonLink href="#services" variant="ghost">
                Explore Services
              </ButtonLink>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="lt-stage">
              <div className="lt-glow" />
              <Laptop>
                {SCREENS.map((Screen, i) => (
                  <div key={i} data-screen className="lt-screen">
                    <Screen />
                  </div>
                ))}
              </Laptop>
            </div>
          </div>

          {/* What each screen shows; one at a time in the sequence, a list otherwise */}
          <ol className="hero-caps">
            {heroCapabilities.map((c) => (
              <li key={c.n} data-caption className="hero-cap">
                <span className="mono text-[11px] tracking-[0.16em] text-signal">
                  {c.n} <span className="text-muted/60">/ 0{heroCapabilities.length}</span>
                </span>
                <span className="block text-[1.05rem] font-semibold text-text">{c.title}</span>
                <span className="block text-[0.9rem] leading-relaxed text-muted">{c.text}</span>
              </li>
            ))}
            <li aria-hidden="true" className="hero-segs">
              {heroCapabilities.map((c) => (
                <span key={c.n} data-seg className="hero-seg" />
              ))}
            </li>
          </ol>

          <div data-copy className="hero-strip">
            <ClientStrip />
          </div>
        </div>

        <EcosystemNodes />
      </LaptopHero>
    </section>
  );
}
