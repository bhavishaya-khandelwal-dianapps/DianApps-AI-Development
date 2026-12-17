import { CountUp } from "@/components/ui/CountUp";
import type { Stat } from "@/content/ai/excellence";

function Figure({ s, big = false }: { s: Stat; big?: boolean }) {
  return (
    <>
      <dt className="sr-only">{s.label}</dt>
      <dd className="flex h-full flex-col">
        <p
          className={`flex items-baseline font-semibold leading-[0.9] tracking-[-0.055em] ${
            big ? "text-[clamp(5.5rem,13vw,12rem)]" : "text-[clamp(3rem,5vw,4.75rem)]"
          }`}
        >
          <CountUp value={s.value} />
          <span className="text-blue">{s.suffix}</span>
        </p>
        <p aria-hidden="true" className={`mt-3 max-w-[22ch] text-[var(--fg-muted)] ${big ? "text-lg" : "text-[0.95rem]"}`}>
          {s.label}
        </p>
      </dd>
    </>
  );
}

/** Editorial stat board: one oversized lead figure, the rest on a ruled grid. */
export function StatBoard({ stats }: { stats: Stat[] }) {
  const [lead, ...rest] = stats;
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-[var(--rule)] pt-8 sm:grid-cols-3 lg:grid-cols-[minmax(0,1.7fr)_repeat(3,minmax(0,1fr))] lg:items-end lg:gap-x-8 lg:pt-10">
      <div className="col-span-2 sm:col-span-3 lg:col-span-1" data-reveal>
        <Figure s={lead} big />
      </div>
      {rest.map((s) => (
        <div key={s.label} className="border-l border-[var(--rule)] pl-5" data-reveal>
          <Figure s={s} />
        </div>
      ))}
    </dl>
  );
}
