import { ProcessConveyor } from "./ProcessConveyor";
import { ProcessProps } from "./ProcessProps";

export type ConveyorItem = { n: string; title: string; text: string };

/** Last word of a card title gets the accent treatment ("Initialization & *Strategy*"). */
function splitTitle(t: string) {
  const i = t.lastIndexOf(" ");
  return i < 0 ? ["", t] : [t.slice(0, i), t.slice(i + 1)];
}

/**
 * Pinned "conveyor" section (used by Our Process and Why DianApps): a centred
 * headline stays put while the cards travel up a diagonal over floating tech
 * tiles. Mobile and reduced motion show the cards as a grid.
 */
export function ConveyorSection({
  id,
  eyebrow,
  title,
  sub,
  items,
  showSub = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  sub: string;
  items: ConveyorItem[];
  /** Keep the sub line under the headline while the cards travel (desktop) */
  showSub?: boolean;
}) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className="process-section relative text-text">
      <ProcessConveyor count={items.length}>
        <div className="process-frame">
          {/* Title — stays put while the cards travel */}
          <div className={`process-head shell relative z-[200] pt-[clamp(88px,10vw,128px)] text-center lg:pt-[calc(var(--nav-h)+40px)] ${showSub ? "has-sub" : ""}`}>
            <p className="eyebrow mb-5 justify-center text-muted">{eyebrow}</p>
            <h2 id={titleId} data-conveyor-title className="h2 mx-auto max-w-[20ch]">
              {title}
            </h2>
            <p data-conveyor-title className="process-intro-sub lede mx-auto mt-5 max-w-[40rem]">
              {sub}
            </p>
          </div>

          {/* Tech tiles live in their own plane so cards always paint above them */}
          <div className="process-props">
            <ProcessProps />
          </div>

          <div data-stage className="process-stage">
            <ol className="process-list shell">
              {items.map((s) => {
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
              / {String(items.length).padStart(2, "0")}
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
