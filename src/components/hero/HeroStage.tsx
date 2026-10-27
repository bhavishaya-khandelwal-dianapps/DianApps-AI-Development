import { HeroBackdrop } from "./HeroBackdrop";

/** Hero shell: backdrop + section semantics. Layout lives in Hero.tsx. */
export function HeroStage({ children }: { children: React.ReactNode }) {
  return (
    <section aria-labelledby="hero-title" className="theme-ink grain relative isolate overflow-hidden">
      <HeroBackdrop />
      {children}
    </section>
  );
}
