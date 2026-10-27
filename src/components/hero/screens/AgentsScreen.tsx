import { Check, Pill, Window, t } from "./shared";

const STEPS = [
  { s: "Read invoice PDF", d: "Extracted 14 line items", t: 0.12 },
  { s: "Match purchase order in ERP", d: "PO-7731 · 3-way match", t: 0.26 },
  { s: "Check against contract terms", d: "Pricing within tolerance", t: 0.4 },
  { s: "Flag exceptions for review", d: "1 item sent to finance", t: 0.54 },
  { s: "Post to ledger", d: "Journal entry created", t: 0.68 },
];

const LOG = [
  { t: 0.06, s: "trigger  invoice email received" },
  { t: 0.16, s: "tool     pdf.extract → 14 items" },
  { t: 0.3, s: "tool     erp.find_po(\"PO-7731\")" },
  { t: 0.44, s: "check    unit price Δ 0.4% ≤ 2%" },
  { t: 0.58, s: "handoff  finance-review (1 item)" },
  { t: 0.72, s: "tool     ledger.post → JE-20418" },
  { t: 0.82, s: "done     4 of 5 steps automated" },
];

export function AgentsScreen() {
  return (
    <Window title="Agent workflow · invoice-processing" right={<Pill tone="orange">● run #2041</Pill>}>
      <div className="flex h-full">
        <div className="flex-1 p-5">
          <div className="sp-in flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.04] p-3" style={t(0)}>
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#F06F15] text-[13px] font-semibold text-white">AI</span>
            <div>
              <p className="text-[13px] font-medium text-white">Invoice agent</p>
              <p className="text-[10.5px] text-white/45">Triggered by: new invoice in accounts inbox</p>
            </div>
          </div>

          <ol className="relative mt-4 space-y-2.5 pl-9">
            <span aria-hidden="true" className="absolute bottom-4 left-[15px] top-4 w-px bg-white/10" />
            <span aria-hidden="true" className="sp-grow-y absolute bottom-4 left-[15px] top-4 w-px bg-[#6ee7a1]" style={t(0.12)} />
            {STEPS.map((s) => (
              <li key={s.s} className="lt-step relative rounded-lg border border-white/[0.07] bg-white/[0.03] px-3.5 py-2.5" style={t(s.t)}>
                <span className="absolute -left-[28px] top-1/2 grid h-[18px] w-[18px] -translate-y-1/2 place-items-center rounded-full bg-[#0a0f24]">
                  <span className="lt-step-wait absolute h-2 w-2 rounded-full border border-white/30" />
                  <span className="lt-step-run absolute h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#ff9a52] border-t-transparent" />
                  <Check className="lt-step-done absolute" />
                </span>
                <p className="text-[12px] text-white/85">{s.s}</p>
                <p className="lt-step-done mt-0.5 text-[10px] text-white/40">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>

        <aside className="flex w-[268px] shrink-0 flex-col border-l border-white/[0.07] bg-[#080c1d] p-4">
          <p className="mono text-[9px] uppercase tracking-[0.16em] text-white/30">Run log</p>
          <ul className="mono mt-3 space-y-1.5 text-[10px] leading-[16px]">
            {LOG.map((l) => (
              <li key={l.s} className={`sp-in whitespace-pre ${l.s.startsWith("done") ? "text-[#6ee7a1]" : l.s.startsWith("handoff") ? "text-[#ff9a52]" : "text-white/55"}`} style={t(l.t)}>
                {l.s}
              </li>
            ))}
          </ul>
          <div className="sp-in mt-auto rounded-lg border border-[#6ee7a1]/25 bg-[#13291f] p-3" style={t(0.84)}>
            <p className="text-[10.5px] text-[#a7f0c4]">Human in the loop</p>
            <p className="mt-1 text-[11px] leading-snug text-white/70">Exceptions route to a reviewer before anything is posted.</p>
          </div>
        </aside>
      </div>
    </Window>
  );
}
