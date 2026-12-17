import { Fragment, type ReactNode } from "react";

/**
 * Tiny TypeScript-ish highlighter for the illustrative code on the AI page.
 * Pure and deterministic, so it renders identically on server and client.
 * Emits the `.tok-*` classes defined in ai.css.
 */
const KEYWORDS = new Set([
  "const", "let", "await", "async", "return", "if", "else", "function", "export", "import", "from",
  "new", "throw", "try", "catch", "for", "of", "in", "type", "interface", "describe", "it", "expect",
  "true", "false", "null", "undefined", "typeof", "class", "extends",
]);

const TOKEN =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b\d[\d_.]*\b)|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*)/gm;

export function highlight(line: string): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of line.matchAll(TOKEN)) {
    const idx = m.index ?? 0;
    const [full, comment, str, num, fn, word] = m;
    if (idx > last) out.push(line.slice(last, idx));
    let cls = "";
    if (comment) cls = "tok-c";
    else if (str) cls = "tok-s";
    else if (num) cls = "tok-n";
    else if (fn) cls = KEYWORDS.has(fn) ? "tok-k" : "tok-f";
    else if (word && KEYWORDS.has(word)) cls = "tok-k";
    out.push(cls ? <span key={i++} className={cls}>{full}</span> : <Fragment key={i++}>{full}</Fragment>);
    last = idx + full.length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}
