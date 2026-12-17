import { agentDatasetRows, agentReport, agentTask, type AgentStepId } from "@/content/ai/playground";

export type StepStatus = "queued" | "running" | "done" | "waiting" | "failed";
export type LogKind = "info" | "plan" | "call" | "result" | "error" | "retry" | "human" | "done";
export type LogEntry = { id: number; t: number; who: string; kind: LogKind; text: string; code?: string };
export type Phase = "idle" | "running" | "awaiting" | "revising" | "completed" | "failed";
export type ToolMode = "healthy" | "recover" | "fail";

export type AgentState = {
  phase: Phase;
  status: Record<AgentStepId, StepStatus>;
  log: LogEntry[];
  themes: boolean;
  report: null | "draft" | "revised";
  approved: boolean;
  message: string;
};

export type Action =
  | { type: "reset"; message: string }
  | { type: "status"; id: AgentStepId; s: StepStatus }
  | { type: "log"; entry: Omit<LogEntry, "id"> }
  | { type: "phase"; phase: Phase; message: string }
  | { type: "themes" }
  | { type: "report"; v: "draft" | "revised" }
  | { type: "approved" };

const queued: AgentState["status"] = {
  request: "queued",
  planner: "queued",
  db: "queued",
  analysis: "queued",
  report: "queued",
  approval: "queued",
};

export const initialAgentState: AgentState = {
  phase: "idle",
  status: queued,
  log: [],
  themes: false,
  report: null,
  approved: false,
  message: "Ready. Start the run to watch the agents plan, call tools and report.",
};

export function agentReducer(state: AgentState, a: Action): AgentState {
  switch (a.type) {
    case "reset":
      return { ...initialAgentState, message: a.message };
    case "status":
      return { ...state, status: { ...state.status, [a.id]: a.s } };
    case "log":
      return { ...state, log: [...state.log, { ...a.entry, id: state.log.length }] };
    case "phase":
      return { ...state, phase: a.phase, message: a.message };
    case "themes":
      return { ...state, themes: true };
    case "report":
      return { ...state, report: a.v };
    case "approved":
      return { ...state, approved: true };
  }
}

export type Cue = { at: number; actions: Action[] };

/** Builds a timeline: `wait` advances wall time (animation) and simulated time (log clock) separately. */
function timeline(t0: number) {
  const cues: Cue[] = [];
  let wall = 0;
  let sim = t0;
  const b = {
    wait(wallMs: number, simMs = wallMs) {
      wall += wallMs;
      sim += simMs;
      return b;
    },
    do(...actions: Action[]) {
      cues.push({ at: wall, actions });
      return b;
    },
    log(who: string, kind: LogKind, text: string, code?: string) {
      cues.push({ at: wall, actions: [{ type: "log", entry: { t: sim, who, kind, text, code } }] });
      return b;
    },
    cues,
  };
  return b;
}

const st = (id: AgentStepId, s: StepStatus): Action => ({ type: "status", id, s });
const SQL = 'sql.query({ table: "feedback", since: "2026-09-01", columns: ["id", "text", "channel"] })';

export function runCues(mode: ToolMode): Cue[] {
  const b = timeline(0)
    .do({ type: "phase", phase: "running", message: "Run started. Planner agent is decomposing the request." }, st("request", "running"))
    .log("user", "info", agentTask)
    .wait(350, 120)
    .do(st("request", "done"), st("planner", "running"))
    .log("planner", "info", "Decomposing request into sub-tasks")
    .wait(700, 1180)
    .log(
      "planner",
      "plan",
      "Plan ready: 4 steps",
      'plan([\n  "fetch feedback since 2026-09-01",\n  "cluster recurring complaints",\n  "rank themes by volume",\n  "draft actionable report"\n])',
    )
    .do(st("planner", "done"), st("db", "running"))
    .wait(300, 40)
    .log("db", "call", "Tool call · read-only credentials", SQL);

  if (mode === "healthy") {
    b.wait(800, 412).log("db", "result", "Tool result", `{ "rows": ${agentDatasetRows}, "latency_ms": 412 }`).do(st("db", "done"));
  } else {
    b.wait(900, 3000)
      .do(st("db", "failed"), { type: "phase", phase: "running", message: "Database tool timed out. Retrying with backoff." })
      .log("db", "error", "Tool timeout", '{ "error": "TIMEOUT", "after_ms": 3000, "attempt": 1 }')
      .wait(250, 10)
      .log("orchestrator", "retry", "Retry scheduled with exponential backoff", "retry({ attempt: 2, max_attempts: 2, backoff_ms: 1000 })")
      .wait(800, 1000)
      .do(st("db", "running"))
      .log("db", "call", "Tool call · attempt 2", SQL);
    if (mode === "fail") {
      b.wait(900, 3000)
        .log("db", "error", "Tool timeout", '{ "error": "TIMEOUT", "after_ms": 3000, "attempt": 2 }')
        .wait(250, 15)
        .log("orchestrator", "error", "Retries exhausted. Run stopped before analysis; no partial report was produced. On-call notified.")
        .do(st("db", "failed"), {
          type: "phase",
          phase: "failed",
          message: "Failed. Database tool timed out twice; the run stopped safely.",
        });
      return b.cues;
    }
    b.wait(700, 388).log("db", "result", "Tool result", `{ "rows": ${agentDatasetRows}, "latency_ms": 388 }`).do(st("db", "done"));
  }

  b.wait(300, 30)
    .do(st("analysis", "running"), { type: "phase", phase: "running", message: "Analysis agent is clustering feedback." })
    .log("analysis", "info", `Clustering ${agentDatasetRows.toLocaleString("en-US")} feedback rows into themes`)
    .wait(900, 2140)
    .log("analysis", "result", "Themes identified", '{ "themes": 4, "top": "Slow checkout on mobile", "mentions": 212 }')
    .do({ type: "themes" }, st("analysis", "done"), st("report", "running"))
    .wait(300, 25)
    .log("report", "info", "Drafting report v1 from 4 themes")
    .wait(800, 1650)
    .do({ type: "report", v: "draft" }, st("report", "done"), st("approval", "waiting"), {
      type: "phase",
      phase: "awaiting",
      message: "Paused for human approval. Review the draft report, then approve or request changes.",
    })
    .log("approval", "human", "Waiting for reviewer. No report is published without sign-off.");
  return b.cues;
}

export function approveCues(t0: number, version: number): Cue[] {
  return timeline(t0)
    .wait(200, 4200)
    .do(st("approval", "done"), { type: "approved" }, {
      type: "phase",
      phase: "completed",
      message: `Completed. Report v${version} approved and shared (simulated).`,
    })
    .log("approval", "done", `Approved by reviewer. Report v${version} finalised and shared.`).cues;
}

export function reviseCues(t0: number): Cue[] {
  return timeline(t0)
    .do(st("approval", "queued"), st("report", "running"), {
      type: "phase",
      phase: "revising",
      message: "Changes requested. Report generator is revising the draft.",
    })
    .log("approval", "human", `Changes requested: “${agentReport.reviewerNote}”`)
    .wait(900, 1900)
    .log("report", "info", "Report v2 drafted with owners, priorities and actions")
    .do({ type: "report", v: "revised" }, st("report", "done"), st("approval", "waiting"), {
      type: "phase",
      phase: "awaiting",
      message: "Revision ready. Review report v2, then approve.",
    }).cues;
}
