import { Window, t } from "./shared";

// Illustrative code: an API route handing support tickets to an agent.
const CODE = [
  'import { createAgent } from "@/lib/agents";',
  'import { orders, tickets } from "@/lib/db";',
  "",
  "// Resolves order issues end to end",
  "export const triage = createAgent({",
  '  name: "order-triage",',
  "  tools: [orders.lookup, tickets.update],",
  "  guardrails: { pii: \"redact\", review: true },",
  "});",
  "",
  "export async function POST(req: Request) {",
  "  const ticket = await req.json();",
  "  const result = await triage.run(ticket);",
  "  return Response.json(result);",
  "}",
];

const TOKEN = /(\/\/.*$)|("[^"]*")|\b(import|from|export|const|async|function|await|return|true)\b|\b([A-Z][A-Za-z]+)\b|([a-zA-Z_]+)(?=\()/g;

function highlight(line: string) {
  const out: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index));
    const cls = m[1] ? "text-white/35 italic" : m[2] ? "text-[#a5e0a0]" : m[3] ? "text-[#c792ea]" : m[4] ? "text-[#ffcb6b]" : "text-[#82aaff]";
    out.push(
      <span key={m.index} className={cls}>
        {m[0]}
      </span>,
    );
    last = m.index + m[0].length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

const TREE = [
  { d: 0, n: "app", dir: true },
  { d: 1, n: "api", dir: true },
  { d: 2, n: "triage", dir: true },
  { d: 3, n: "route.ts", active: true },
  { d: 1, n: "dashboard", dir: true },
  { d: 0, n: "lib", dir: true },
  { d: 1, n: "agents.ts" },
  { d: 1, n: "db.ts" },
  { d: 0, n: "tests", dir: true },
  { d: 1, n: "triage.test.ts" },
];

const TERM = [
  { t: 0.62, c: "text-white/80", s: "$ npm test" },
  { t: 0.7, c: "text-[#6ee7a1]", s: "✓ triage › resolves a delayed order (182 ms)" },
  { t: 0.74, c: "text-[#6ee7a1]", s: "✓ triage › redacts personal data (94 ms)" },
  { t: 0.8, c: "text-white/80", s: "$ git push origin feat/order-triage" },
  { t: 0.88, c: "text-[#a9b8ff]", s: "→ Pull request opened · all checks passing" },
];

export function CodeScreen() {
  return (
    <Window title="order-triage — app/api/triage/route.ts">
      <div className="flex h-full">
        {/* File tree */}
        <div className="w-[168px] shrink-0 border-r border-white/[0.07] bg-[#0b1129] px-3 py-3">
          <p className="mono mb-2 text-[9px] uppercase tracking-[0.16em] text-white/30">Explorer</p>
          {TREE.map((f) => (
            <p
              key={f.n}
              className={`mono flex items-center gap-1.5 rounded py-[3px] text-[10.5px] ${f.active ? "bg-white/[0.07] text-white" : "text-white/50"}`}
              style={{ paddingLeft: 4 + f.d * 10 }}
            >
              <span className={f.dir ? "text-[#8ea6ff]" : "text-[#F06F15]"}>{f.dir ? "▸" : "•"}</span>
              {f.n}
            </p>
          ))}
        </div>

        {/* Editor + terminal */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-[30px] items-end gap-px border-b border-white/[0.07] bg-[#0b1129] px-2">
            <span className="mono rounded-t-md bg-[#0a0f24] px-3 py-1.5 text-[10.5px] text-white">route.ts</span>
            <span className="mono px-3 py-1.5 text-[10.5px] text-white/40">agents.ts</span>
          </div>
          <div className="mono flex-1 py-2.5 text-[11.5px] leading-[19px]">
            {CODE.map((line, i) => (
              <div key={i} className="sp-in flex" style={t(0.03 + i * 0.034)}>
                <span className="w-9 shrink-0 pr-3 text-right text-white/20">{i + 1}</span>
                <span className="whitespace-pre text-white/80">{highlight(line)}</span>
              </div>
            ))}
          </div>
          <div className="h-[132px] shrink-0 border-t border-white/[0.07] bg-[#080c1d] px-4 py-2.5">
            <p className="mono mb-1.5 text-[9px] uppercase tracking-[0.16em] text-white/30">Terminal</p>
            {TERM.map((l) => (
              <p key={l.s} className={`sp-in mono text-[10.5px] leading-[19px] ${l.c}`} style={t(l.t)}>
                {l.s}
              </p>
            ))}
          </div>
        </div>
      </div>
    </Window>
  );
}
