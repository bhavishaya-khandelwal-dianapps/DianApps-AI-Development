import { whatIsAi } from "@/content/ai/evolution";

/**
 * "What Is AI Development?" SEO block, verbatim from the content doc.
 * A real table on desktop; each row becomes a labelled card below md (CSS).
 */
export function WhatIsAi() {
  const [, what, when, timeline, output] = whatIsAi.columns;
  return (
    <div className="ev-what grid gap-10 border-t border-[var(--rule)] pt-[var(--head-gap)] xl:grid-cols-12 xl:gap-12">
      <div className="xl:col-span-4" data-reveal>
        <div className="xl:sticky xl:top-[calc(var(--nav-h)+32px)]">
          <p className="eyebrow text-[var(--fg-muted)]">Four ways in</p>
          <h3 className="h3 mt-5" id="what-is-ai-development">
            {whatIsAi.title}
          </h3>
          <p className="mt-5 text-[1.02rem] leading-relaxed text-[var(--fg-muted)]">{whatIsAi.body}</p>
        </div>
      </div>

      <div className="xl:col-span-8" data-reveal>
        {/* Explicit roles keep table semantics when rows are restyled as cards on mobile */}
        <table role="table" className="ev-table" aria-labelledby="what-is-ai-development">
          <thead role="rowgroup">
            <tr role="row">
              {whatIsAi.columns.map((c) => (
                <th role="columnheader" key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {whatIsAi.rows.map((r, i) => (
              <tr role="row" key={r.approach}>
                <th role="rowheader" scope="row">
                  <span className="ev-table__idx mono" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {r.approach}
                </th>
                <td role="cell" data-label={what}>{r.what}</td>
                <td role="cell" data-label={when}>{r.when}</td>
                <td role="cell" data-label={timeline}>
                  <span className="ev-table__time mono">{r.timeline}</span>
                </td>
                <td role="cell" data-label={output} className="ev-table__out">
                  {r.output}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
