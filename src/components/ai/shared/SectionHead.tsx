type Props = {
  /** Two-line headlines are split on "\n"; the second line takes the accent tone. */
  title: string;
  id: string;
  eyebrow: string;
  /** Act marker for the evolution narrative, e.g. "Act 02 · Data & intelligence". */
  act?: string;
  lede?: React.ReactNode;
  align?: "split" | "stack";
  className?: string;
};

/**
 * Shared AI-page section heading. One H2 per section; the second headline line
 * is rendered in a muted tone so two-sentence headlines read as a turn.
 */
export function SectionHead({ title, id, eyebrow, act, lede, align = "split", className = "" }: Props) {
  const [first, ...rest] = title.split("\n");
  return (
    <header
      className={`mb-[var(--head-gap)] grid gap-8 ${align === "split" ? "lg:grid-cols-12 lg:items-end" : ""} ${className}`}
    >
      <div className={align === "split" ? "lg:col-span-7" : "max-w-[58rem]"} data-reveal>
        <p className="eyebrow mb-6 text-[var(--fg-muted)]">
          {eyebrow}
          {act ? <span className="ai-act">{act}</span> : null}
        </p>
        <h2 id={id} className="h2">
          {first}
          {rest.length ? (
            <>
              {" "}
              <span className="ai-h-accent">{rest.join(" ")}</span>
            </>
          ) : null}
        </h2>
      </div>
      {lede ? (
        <div className={align === "split" ? "lg:col-span-5" : "max-w-[46rem]"} data-reveal>
          <div className="lede">{lede}</div>
        </div>
      ) : null}
    </header>
  );
}
