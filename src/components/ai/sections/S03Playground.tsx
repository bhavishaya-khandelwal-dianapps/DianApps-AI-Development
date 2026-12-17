import { demos, playground, type DemoIntro } from "@/content/ai/playground";
import { SectionHead } from "@/components/ai/shared/SectionHead";
import { PlaygroundTabs } from "@/components/ai/playground/PlaygroundTabs";

/** Server-rendered description for one demo; passed into the client tabs so it stays in the HTML. */
function Intro({ d }: { d: DemoIntro }) {
  return (
    <div className="mb-6 grid gap-5 md:mb-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5">
        <p className="ai-kbd text-blue-300">{d.kicker}</p>
        <h3 className="h3 mt-3 text-white">{d.title}</h3>
      </div>
      <div className="lg:col-span-7">
        <p className="text-[1rem] leading-relaxed text-mist">{d.summary}</p>
        <ul className="mt-4 grid gap-2 text-[0.9rem] text-white/85 sm:grid-cols-3 sm:gap-4">
          {d.points.map((p) => (
            <li key={p} className="flex gap-2.5 sm:block">
              <span className="pg-bullet mt-2 sm:mb-2 sm:mt-0 sm:block" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * Section 03 — AI engineering playground. Four local simulations behind
 * WAI-ARIA tabs. Shell, headline, tab list and every demo description are
 * server-rendered; each demo is a lazily loaded client chunk.
 */
export function Playground() {
  return (
    <section id="playground" aria-labelledby="playground-title" className="theme-ink grain section relative overflow-hidden">
      <div aria-hidden="true" className="ai-glow" style={{ ["--gx" as string]: "18%", ["--gy" as string]: "6%" }} />
      <div
        aria-hidden="true"
        className="grid-lines pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(60%_40%_at_50%_20%,black,transparent)]"
      />
      <div className="shell relative">
        <SectionHead
          id="playground-title"
          eyebrow={playground.eyebrow}
          act={playground.act}
          title={playground.title}
          lede={playground.lede}
        />
        <PlaygroundTabs
          tabs={demos.map((d) => ({ id: d.id, label: d.tab }))}
          intros={demos.map((d) => (
            <Intro key={d.id} d={d} />
          ))}
        />
      </div>
    </section>
  );
}
