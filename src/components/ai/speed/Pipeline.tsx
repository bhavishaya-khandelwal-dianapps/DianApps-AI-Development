import { pipeline } from "@/content/ai/speed";

function Lock() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <rect x="2" y="5.5" width="8" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.3" />
      <path d="M4 5.5V4a2 2 0 1 1 4 0v1.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

/**
 * SDLC pipeline with two lanes: what AI assists with in each stage (above the
 * rail) and the human decision that closes it (below). Gates are marked.
 */
export function Pipeline() {
  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h3 className="h3 lg:col-span-7">{pipeline.title}</h3>
        <div className="lg:col-span-5">
          <p className="text-[1rem] leading-relaxed text-[var(--fg-muted)]">{pipeline.note}</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.8rem] text-[var(--fg-muted)]" aria-label="Legend">
            <li className="flex items-center gap-2">
              <span className="sp-lane-key sp-lane-key--ai" aria-hidden="true" /> AI assists
            </li>
            <li className="flex items-center gap-2">
              <span className="sp-lane-key" aria-hidden="true" /> Engineers decide
            </li>
            <li className="flex items-center gap-2">
              <span className="sp-gate sp-gate--key" aria-hidden="true">
                <Lock />
              </span>
              Human gate
            </li>
          </ul>
        </div>
      </div>

      <ol className="sp-pipe mt-10">
        {pipeline.stages.map((s, i) => (
          <li key={s.name} className="sp-stage" data-gate={s.gate ? "" : undefined}>
            <div className="sp-stage__head">
              <span className="sp-stage__node mono" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="sp-stage__name">{s.name}</span>
            </div>
            <p className="sp-stage__ai">
              <span className="sp-lane-label">AI assists</span>
              {s.ai}
            </p>
            <p className="sp-stage__human">
              <span className="sp-lane-label">Engineers decide</span>
              {s.human}
              {s.gate ? (
                <span className="sp-gate">
                  <Lock />
                  {s.gate}
                </span>
              ) : null}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
