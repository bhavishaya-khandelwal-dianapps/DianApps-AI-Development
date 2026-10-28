import { metrics } from "@/content/home";
import { CountUp } from "@/components/ui/CountUp";
import { BlurWords } from "@/components/motion/BlurWords";
import { Barcode } from "@/components/motion/Barcode";

// Rising staircase: each stat's bar is taller than the last.
const HEIGHTS = [120, 180, 250, 330];

export function TrackRecord() {
  return (
    <section aria-labelledby="metrics-title" className="theme-blue section relative overflow-hidden !py-[clamp(64px,min(8vw,11svh),128px)]">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="shell relative">
        <BlurWords as="h2" id="metrics-title" text={metrics.title} className="h2 max-w-[18ch]" />

        <dl className="mt-[var(--head-gap)] grid grid-cols-2 items-end gap-x-6 gap-y-14 lg:grid-cols-4 lg:gap-x-8">
          {metrics.items.map((m, i) => {
            const unit = m.suffix.replace("+", "").trim();
            return (
              <div key={m.label} className="flex flex-col justify-end">
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <p className="flex items-baseline text-[clamp(2.75rem,5.4vw,5rem)] font-semibold leading-none tracking-[-0.05em]">
                    <CountUp value={m.value} />
                    {m.suffix.startsWith("+") && <span className="text-white/70">+</span>}
                    {unit && (
                      <span className="ml-2 text-[0.42em] font-medium tracking-[-0.02em]">
                        <BlurWords text={unit} delay={0.6} />
                      </span>
                    )}
                  </p>
                  <p className="mt-3 text-sm text-white/85 sm:text-base" aria-hidden="true">
                    {m.label}
                  </p>
                  <div className="mt-5 h-[110px] lg:h-[var(--bh)]" style={{ "--bh": `${HEIGHTS[i]}px` } as React.CSSProperties}>
                    <Barcode delay={0.15 * i} />
                  </div>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
