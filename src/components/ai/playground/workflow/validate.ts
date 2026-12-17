import type { NodeKind } from "@/content/ai/playground";

export type WfNode = { uid: number; kind: NodeKind; config?: string };
export type Issue = { level: "error" | "warn"; text: string; uid?: number };

const MODEL: NodeKind[] = ["llm", "agent"];

/** Design-review rules for the workflow builder. Errors block a run; warnings don't. */
export function validate(nodes: WfNode[]): Issue[] {
  if (!nodes.length) return [];
  const issues: Issue[] = [];
  const kinds = nodes.map((n) => n.kind);
  const idx = (k: NodeKind) => kinds.indexOf(k);
  const count = (k: NodeKind) => kinds.filter((x) => x === k).length;

  if (!kinds.includes("input")) issues.push({ level: "error", text: "Workflow needs an Input step to start from." });
  if (!kinds.includes("output")) issues.push({ level: "error", text: "Workflow needs an Output step to deliver a result." });
  if (count("input") > 1) issues.push({ level: "error", text: "Use a single Input step; merge triggers upstream." });
  if (count("output") > 1) issues.push({ level: "error", text: "Use a single Output step at the end of the flow." });
  if (idx("input") > 0) issues.push({ level: "error", text: "Input must be the first step.", uid: nodes[idx("input")].uid });
  const lastOut = kinds.lastIndexOf("output");
  if (lastOut !== -1 && lastOut !== nodes.length - 1)
    issues.push({ level: "error", text: "Output must be the last step.", uid: nodes[lastOut].uid });

  nodes.forEach((n, i) => {
    const before = kinds.slice(0, i);
    const after = kinds.slice(i + 1);
    if (n.kind === "vector" && !before.includes("embedding"))
      issues.push({
        level: "error",
        uid: n.uid,
        text: "Vector Search needs an Embedding step before it: the query must be embedded to search the index.",
      });
    if (n.kind === "vector" && !after.some((k) => MODEL.includes(k)))
      issues.push({
        level: "warn",
        uid: n.uid,
        text: "Retrieved chunks are not used: add an LLM after Vector Search to generate a grounded answer.",
      });
    if (n.kind === "embedding" && !after.includes("vector") && !after.includes("database"))
      issues.push({
        level: "warn",
        uid: n.uid,
        text: "Embedding output goes nowhere: follow it with Vector Search (query) or Database (index).",
      });
    if (n.kind === "agent") {
      const out = lastOut === -1 ? nodes.length : lastOut;
      if (!kinds.slice(i + 1, out).includes("approval"))
        issues.push({
          level: "warn",
          uid: n.uid,
          text: "AI Agent can take actions: add Human Approval before Output.",
        });
    }
    if (n.kind === "approval" && !before.some((k) => MODEL.includes(k)))
      issues.push({
        level: "warn",
        uid: n.uid,
        text: "Human Approval has nothing to review yet: place it after an LLM or AI Agent.",
      });
  });

  if (!kinds.some((k) => MODEL.includes(k)) && nodes.length > 1)
    issues.push({ level: "warn", text: "No model step: this is a plain data pipeline. Add an LLM or AI Agent." });

  return issues;
}
