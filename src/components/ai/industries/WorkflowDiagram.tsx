import type { FlowStep } from "@/content/ai/industries";

const KIND: Record<FlowStep["kind"], { label: string; cls: string }> = {
  system: { label: "System", cls: "ai-ind-k-system" },
  ai: { label: "AI", cls: "ai-ind-k-ai" },
  rule: { label: "Rule", cls: "ai-ind-k-rule" },
  human: { label: "Human", cls: "ai-ind-k-human" },
};

/** Mini flow diagram: horizontal on md+, vertical on phones. Steps are a real ordered list. */
export function WorkflowDiagram({ steps, label }: { steps: FlowStep[]; label: string }) {
  return (
    <ol aria-label={label} className="ai-ind-flow" style={{ ["--n" as string]: steps.length }}>
      {steps.map((s, i) => {
        const k = KIND[s.kind];
        return (
          <li key={s.label} className="ai-ind-step">
            <span aria-hidden="true" className={`ai-ind-node ${k.cls}`}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <p className="text-[0.95rem] font-semibold leading-snug tracking-[-0.01em]">{s.label}</p>
              <p className="mt-1 text-[0.82rem] leading-snug text-[var(--fg-muted)]">{s.detail}</p>
              <p className={`ai-ind-kind mt-2 ${k.cls}`}>
                <span className="sr-only">Step type: </span>
                {k.label}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
