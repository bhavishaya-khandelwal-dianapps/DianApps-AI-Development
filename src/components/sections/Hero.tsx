import { hero, heroChapters } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { HeroBackdrop } from "@/components/hero/HeroBackdrop";
import { LaptopHero } from "@/components/hero/LaptopHero";
import { Laptop } from "@/components/hero/Laptop";
import { CodeScreen } from "@/components/hero/screens/CodeScreen";
import { DashboardScreen } from "@/components/hero/screens/DashboardScreen";
import { ApiScreen } from "@/components/hero/screens/ApiScreen";
import { AgentsScreen } from "@/components/hero/screens/AgentsScreen";
import { EcosystemScreen } from "@/components/hero/screens/EcosystemScreen";
import { ClientStrip } from "./ClientStrip";
import { BlurWords } from "@/components/motion/BlurWords";

const SCREENS = [CodeScreen, DashboardScreen, ApiScreen, AgentsScreen, EcosystemScreen];

/**
 * Hero. On load the closed laptop rises in beside the headline and opens by
 * itself. Desktop (motion allowed): scrolling then moves it to the centre and
 * walks through four engineering screens, each titled by a two-word chapter
 * split around the laptop (LaptopHero). The ecosystem screen shows only as
 * the laptop opens. Otherwise: copy, then the laptop opening to
 * the ecosystem screen.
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

          {/* Chapter titles for the four engineering screens: the first word
              left of the laptop, the second right of it, the line beneath.
              Desktop sequence only. */}
          <ol className="hero-chapters">
            {heroChapters.map((c) => (
              <li
                key={c.left + c.right}
                data-chapter
                className="hero-chapter"
                // Longest word (plus the full stop) sets the pair's type size
                style={{ "--len": Math.max(c.left.length, c.right.length + 1) } as React.CSSProperties}
              >
                <span className="hero-word hero-word-l">
                  <span>{c.left}</span>
                </span>{" "}
                <span className="hero-word hero-word-r">
                  <span>{c.right}</span>
                </span>
                <span className="hero-chapter-text">{c.text}</span>
              </li>
            ))}
            <li aria-hidden="true" className="hero-segs">
              {heroChapters.map((c) => (
                <span key={c.left + c.right} data-seg className="hero-seg" />
              ))}
            </li>
          </ol>

          <div data-copy className="hero-strip">
            <ClientStrip />
          </div>
        </div>
      </LaptopHero>
    </section>
  );
}
