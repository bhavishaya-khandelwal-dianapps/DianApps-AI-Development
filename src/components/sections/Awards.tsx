import { awards } from "@/content/home";
import { CountUp } from "@/components/ui/CountUp";
import { AwardsShowcase } from "./AwardsShowcase";

function MarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="marquee group/m relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          className={`flex shrink-0 items-center gap-3 pr-3 ${reverse ? "animate-[marquee-r_48s_linear_infinite]" : "animate-[marquee_44s_linear_infinite]"} group-hover/m:[animation-play-state:paused]`}
        >
          {items.map((a) => (
            <li
              key={a}
              className="flex items-center gap-3 whitespace-nowrap rounded-full border border-[var(--rule)] bg-white/70 px-5 py-3 text-[0.98rem] font-medium transition-colors duration-300 hover:border-signal hover:bg-white"
            >
              <span className="h-2 w-2 bg-signal" />
              {a}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function Awards() {
  const half = Math.ceil(awards.list.length / 2);
  return (
    <section id="awards" aria-labelledby="awards-title" className="theme-paper section relative overflow-hidden">
      {/* Ambient brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(45% 40% at 85% 10%, rgba(240,111,21,0.10), transparent 70%), radial-gradient(50% 45% at 10% 60%, rgba(44,82,190,0.10), transparent 70%)",
        }}
      />
      <div className="shell relative">
        <div className="mb-[var(--head-gap)] grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow mb-6 text-muted">Awards & recognition</p>
            <h2 id="awards-title" className="h2">
              {awards.title}
            </h2>
          </div>
          <div className="flex items-end gap-6 self-end lg:col-span-5" data-reveal>
            <p className="flex items-start text-[clamp(4.5rem,8vw,7.5rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-blue">
              <CountUp value={awards.list.length} />
              {/* Raised like an exponent, where the orange square used to sit */}
              <span className="ml-1 text-[0.42em] font-medium leading-none text-signal">+</span>
            </p>
            <p className="lede max-w-[22rem] pb-1">{awards.sub}</p>
          </div>
        </div>

        <AwardsShowcase badges={awards.badges} />
      </div>

      {/* All recognitions: animated rows for sighted users, real list for assistive tech */}
      <h3 className="sr-only">All recognitions</h3>
      <ol className="sr-only">
        {awards.list.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ol>
      <div aria-hidden="true" className="relative mt-[var(--head-gap)] space-y-3 motion-reduce:hidden">
        <MarqueeRow items={awards.list.slice(0, half)} />
        <MarqueeRow items={awards.list.slice(half)} reverse />
      </div>
      <ul aria-hidden="true" className="shell relative mt-[var(--head-gap)] hidden flex-wrap gap-3 motion-reduce:flex">
        {awards.list.map((a) => (
          <li key={a} className="flex items-center gap-3 rounded-full border border-[var(--rule)] bg-white/70 px-5 py-3 font-medium">
            <span className="h-2 w-2 bg-signal" />
            {a}
          </li>
        ))}
      </ul>
    </section>
  );
}
