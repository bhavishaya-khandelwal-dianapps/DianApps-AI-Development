import { hero } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { HeroStage } from "@/components/hero/HeroStage";
import { BuildScene } from "@/components/hero/BuildScene";
import { ClientStrip } from "./ClientStrip";
import { BlurWords } from "@/components/motion/BlurWords";

export function Hero() {
  return (
    <HeroStage>
      <div className="shell pt-[calc(var(--nav-h)+48px)] pb-10 lg:pt-[calc(var(--nav-h)+64px)] xl:flex xl:min-h-[100svh] xl:flex-col">
        <div className="grid flex-1 items-center gap-10 xl:grid-cols-12 xl:gap-8">
          {/* Copy */}
          <div className="xl:col-span-6">
            <p className="eyebrow mb-6 text-white/75">{hero.eyebrow}</p>
            <BlurWords as="h1" id="hero-title" play="load" delay={0.15} text={hero.title} className="display max-w-[15ch] !text-[clamp(2.4rem,5.4vw,4.6rem)]" />
            <p className="lede mt-7 max-w-[34rem]">{hero.sub}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href={hero.cta.href}>{hero.cta.label}</ButtonLink>
              <ButtonLink href="#services" variant="ghost">
                Explore Services
              </ButtonLink>
            </div>
          </div>

          {/* Live build scene */}
          <div className="relative h-[clamp(320px,62vw,560px)] xl:col-span-6 xl:h-[min(560px,64svh)]">
            <BuildScene />
          </div>
        </div>

        <ClientStrip />
      </div>
    </HeroStage>
  );
}
