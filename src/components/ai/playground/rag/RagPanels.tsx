"use client";

import { ragStages, ragThreshold, type RagScenario, type RagStageId } from "@/content/ai/playground";

export function RagInspector({ stageId }: { stageId: RagStageId }) {
  const i = ragStages.findIndex((s) => s.id === stageId);
  const s = ragStages[i];
  return (
    <section className="pg-card p-4 md:p-5" aria-labelledby="rag-inspector-title">
      <p className="ai-kbd text-mist">
        Stage {String(i + 1).padStart(2, "0")} / {ragStages.length}
      </p>
      <h4 id="rag-inspector-title" className="mt-1 text-[1.15rem] font-semibold text-white">
        {s.label}
      </h4>
      <dl className="mt-4 grid gap-4 text-[0.88rem]">
        <div>
          <dt className="ai-kbd text-mist">What happens</dt>
          <dd className="mt-1.5 leading-relaxed text-white/85">{s.what}</dd>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <div>
            <dt className="ai-kbd text-mist">Sample input</dt>
            <dd className="pg-code mt-1.5">{s.input}</dd>
          </div>
          <div>
            <dt className="ai-kbd text-mist">Sample output</dt>
            <dd className="pg-code mt-1.5">{s.output}</dd>
          </div>
        </div>
        <div>
          <dt className="ai-kbd text-mist">Technologies involved</dt>
          <dd className="mt-2 flex flex-wrap gap-2">
            {s.tech.map((t) => (
              <span key={t} className="ai-chip text-white/85">
                {t}
              </span>
            ))}
          </dd>
        </div>
      </dl>
    </section>
  );
}

type ResultProps = {
  scenario: RagScenario;
  /** Retrieved chunks are visible once retrieval has run. */
  retrieved: boolean;
  generating: boolean;
  done: boolean;
};

export function RagResult({ scenario, retrieved, generating, done }: ResultProps) {
  const passed = scenario.chunks.filter((c) => c.score >= ragThreshold).length;
  return (
    <section className="pg-card flex flex-col p-4 md:p-5" aria-labelledby="rag-result-title">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 id="rag-result-title" className="text-[1.05rem] font-semibold text-white">
          Retrieved context
        </h4>
        <p className="ai-kbd text-mist">
          top-k 3 · threshold {ragThreshold.toFixed(2)} · sample scores
        </p>
      </div>

      {!retrieved ? (
        <div className="pg-empty mt-4 flex-1">
          <p className="text-[0.9rem] text-white/80">No query has run yet.</p>
          <p className="mt-1 text-[0.82rem] text-mist">
            Press <span className="text-white">Run query</span> to send the question through the pipeline and see which
            passages are retrieved.
          </p>
        </div>
      ) : (
        <ol className="mt-4 grid gap-2.5">
          {scenario.chunks.map((c) => {
            const ok = c.score >= ragThreshold;
            return (
              <li key={c.id} className="pg-chunk ai-enter" data-ok={ok}>
                <div className="flex items-center justify-between gap-3">
                  <span className="mono text-[0.72rem] text-mist">
                    [{c.id}] {c.source}
                  </span>
                  <span className={`mono text-[0.75rem] ${ok ? "text-cyan" : "pg-t-err"}`}>
                    {c.score.toFixed(2)}
                    <span className="sr-only">{ok ? ", above threshold" : ", below threshold"}</span>
                  </span>
                </div>
                <p className="mt-1.5 text-[0.84rem] leading-snug text-white/85">{c.text}</p>
                <div className="pg-score mt-2" aria-hidden="true">
                  <i style={{ width: `${c.score * 100}%` }} />
                  <b style={{ left: `${ragThreshold * 100}%` }} />
                </div>
              </li>
            );
          })}
        </ol>
      )}

      <div className="mt-5 border-t border-white/10 pt-4" aria-live="off">
        <p className="ai-kbd text-mist">Response</p>
        {done ? (
          <div className="ai-enter mt-2">
            <p className="text-[0.95rem] leading-relaxed text-white">
              {scenario.answer.map((seg, i) => (
                <span key={i}>
                  {seg.text}
                  {seg.cite ? (
                    <sup className="pg-cite" aria-label={`source ${seg.cite}`}>
                      [{seg.cite}]
                    </sup>
                  ) : null}
                </span>
              ))}
            </p>
            <p className={`mt-3 flex gap-2 text-[0.8rem] ${passed ? "text-mist" : "pg-t-warn"}`}>
              <span className="pg-dot mt-1.5" aria-hidden="true" />
              {scenario.note}
            </p>
          </div>
        ) : generating ? (
          <p className="mt-2 text-[0.9rem] text-mist">
            Generating from retrieved context <span className="ai-caret" aria-hidden="true" />
          </p>
        ) : (
          <p className="mt-2 text-[0.85rem] text-mist">The grounded answer and its citations appear here.</p>
        )}
      </div>
    </section>
  );
}
