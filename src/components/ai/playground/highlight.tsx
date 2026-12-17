const TOKENS = /("(?:[^"\\]|\\.)*")|(\b(?:true|false|null)\b)|(\b\d[\d_.]*\b)|([A-Za-z_][\w.]*)(?=\()/g;

/** Tiny highlighter for the JSON-ish tool calls shown in demo logs. */
export function Code({ code, className = "" }: { code: string; className?: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of code.matchAll(TOKENS)) {
    const i = m.index ?? 0;
    if (i > last) out.push(code.slice(last, i));
    const cls = m[1] ? "tok-s" : m[2] ? "tok-k" : m[3] ? "tok-n" : "tok-f";
    out.push(
      <span key={i} className={cls}>
        {m[0]}
      </span>,
    );
    last = i + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return <pre className={`ai-code pg-pre ${className}`}>{out}</pre>;
}
