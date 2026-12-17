import { comparison, keyMessage } from "@/content/ai/speed";

/** Key message, then a qualitative (number-free) comparison table. */
export function Comparison() {
  const [, tradCol, aiCol] = comparison.columns;
  return (
    <div>
      <div className="border-t border-[var(--rule)] pt-[var(--head-gap)]">
        <p className="sp-statement" data-reveal>
          <span className="sp-statement__a">{keyMessage[0]}</span>{" "}
          <span className="sp-statement__b">{keyMessage[1]}</span>
        </p>
      </div>

      <div className="mt-[var(--head-gap)] grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4" data-reveal>
          <h3 className="h3" id="sp-compare-title">
            {comparison.title}
          </h3>
          <p className="mt-4 text-[0.98rem] leading-relaxed text-[var(--fg-muted)]">
            {comparison.note}
          </p>
        </div>
        <div className="lg:col-span-8" data-reveal>
          {/* Explicit roles keep table semantics when rows are restyled as cards on phones */}
          <table
            role="table"
            className="sp-table"
            aria-labelledby="sp-compare-title"
          >
            <thead role="rowgroup">
              <tr role="row">
                <td role="cell" />
                <th role="columnheader" scope="col">
                  {tradCol}
                </th>
                <th role="columnheader" scope="col" className="sp-table__ai">
                  {aiCol}
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {comparison.rows.map((r) => (
                <tr
                  role="row"
                  key={r.aspect}
                  data-same={"same" in r && r.same ? "" : undefined}
                >
                  <th role="rowheader" scope="row">
                    {r.aspect}
                  </th>
                  <td role="cell" data-label={tradCol}>
                    {r.trad}
                  </td>
                  <td role="cell" data-label={aiCol} className="sp-table__ai">
                    {r.ai}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
