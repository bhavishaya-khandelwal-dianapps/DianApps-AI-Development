import { processIntro, processSteps } from "@/content/home";
import { ProcessConveyor } from "./ProcessConveyor";
import { ProcessProps } from "./ProcessProps";

/** Last word of a step title gets the accent treatment ("Initialization & *Strategy*"). */
function splitTitle(t: string) {
  const i = t.lastIndexOf(" ");
  return i < 0 ? ["", t] : [t.slice(0, i), t.slice(i + 1)];
}

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="process-section relative text-text">
      <ProcessConveyor count={processSteps.length}>
        <div className="process-frame">
          {/* Title — stays put while the cards travel */}
          <div className="process-head shell relative z-[200] pt-[clamp(88px,10vw,128px)] text-center lg:pt-[calc(var(--nav-h)+40px)]">
            <p className="eyebrow mb-5 justify-center text-muted">Our process · 06 stages</p>
            <h2 id="process-title" className="h2 mx-auto max-w-[20ch]">
              {processIntro.title}
            </h2>
            <p className="process-intro-sub lede mx-auto mt-5 max-w-[40rem]">{processIntro.sub}</p>
          </div>

          {/* Stage */}
          {/* Tech tiles live in their own plane so cards always paint above them */}
          <div className="process-props">
            <ProcessProps />
          </div>

          <div data-stage className="process-stage">
            <ol className="process-list shell">
              {processSteps.map((s) => {
                const [head, tail] = splitTitle(s.title);
                return (
                  <li key={s.n} data-card className="process-card">
                    <div className="process-card-inner relative overflow-hidden rounded-[18px] border p-6 sm:p-7">
                      <span aria-hidden="true" className="process-gloss" />
                      <p className="mono flex items-center gap-2 text-[11px] text-muted">
                        <span className="h-1.5 w-1.5 bg-signal" />
                        {s.n}
                      </p>
                      <h3 className="mt-7 text-[clamp(1.5rem,2vw,1.9rem)] font-semibold leading-[1.08] tracking-[-0.025em]">
                        {head} <span className="font-light text-signal">{tail}</span>
                      </h3>
                      <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{s.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Progress */}
          <div aria-hidden="true" className="process-progress shell">
            <span className="mono text-[11px] tracking-[0.16em] text-muted">
              <span data-counter className="text-text">
                01
              </span>{" "}
              / {String(processSteps.length).padStart(2, "0")}
            </span>
            <span className="relative h-px w-40 bg-text/15">
              <span data-bar className="absolute inset-0 origin-left bg-signal" style={{ transform: "scaleX(0)" }} />
            </span>
          </div>
        </div>
      </ProcessConveyor>
    </section>
  );
}
