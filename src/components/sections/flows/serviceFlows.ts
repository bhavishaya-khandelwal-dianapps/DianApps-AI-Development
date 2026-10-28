import type { BrandId } from "./brandIcons";

/**
 * One illustrative workflow per service, drawn by ServiceFlow. Nodes sit on a
 * grid: `col` runs in the flow direction, `row` 0–2 places branches (1 is the
 * main line). An edge marked `skip` is the branch this run does not take.
 * Demo content only, not client systems.
 */

export type FlowIcon = BrandId | "if" | "dianapps";

export type FlowNode = {
  id: string;
  label: string;
  icon: FlowIcon;
  col: number;
  row: 0 | 1 | 2;
  trigger?: boolean;
};

export type FlowEdge = { from: string; to: string; skip?: boolean; tag?: string };

export type ServiceFlowData = { prompt: string; nodes: FlowNode[]; edges: FlowEdge[] };

const chain = (...ids: string[]): FlowEdge[] => ids.slice(1).map((to, i) => ({ from: ids[i], to }));

export const serviceFlows: Record<string, ServiceFlowData> = {
  "ai-services": {
    prompt: "When a customer asks a question in Slack, search our docs, let Claude answer and hand off to a person if it isn't sure.",
    nodes: [
      { id: "ask", label: "Question in Slack", icon: "slack", col: 0, row: 1, trigger: true },
      { id: "docs", label: "Search the docs", icon: "notion", col: 1, row: 1 },
      { id: "claude", label: "Claude drafts answer", icon: "claude", col: 2, row: 1 },
      { id: "sure", label: "Confident?", icon: "if", col: 3, row: 1 },
      { id: "reply", label: "Reply in thread", icon: "slack", col: 4, row: 0 },
      { id: "agent", label: "Hand to an agent", icon: "zendesk", col: 4, row: 2 },
      { id: "kb", label: "Save to knowledge base", icon: "notion", col: 5, row: 0 },
    ],
    edges: [...chain("ask", "docs", "claude", "sure"), { from: "sure", to: "reply", tag: "yes" }, { from: "sure", to: "agent", tag: "no", skip: true }, { from: "reply", to: "kb" }],
  },
  "mobile-application-services": {
    prompt: "When a design is approved in Figma, build the Flutter app, test it and ship it to both stores.",
    nodes: [
      { id: "design", label: "Design approved", icon: "figma", col: 0, row: 1, trigger: true },
      { id: "build", label: "Build Flutter app", icon: "flutter", col: 1, row: 1 },
      { id: "test", label: "Run test suite", icon: "githubactions", col: 2, row: 1 },
      { id: "ios", label: "Ship to App Store", icon: "appstore", col: 3, row: 0 },
      { id: "android", label: "Ship to Google Play", icon: "googleplay", col: 3, row: 2 },
      { id: "monitor", label: "Monitor crashes", icon: "firebase", col: 4, row: 1 },
      { id: "notes", label: "Release notes to team", icon: "slack", col: 5, row: 1 },
    ],
    edges: [...chain("design", "build", "test"), { from: "test", to: "ios" }, { from: "test", to: "android" }, { from: "ios", to: "monitor" }, { from: "android", to: "monitor" }, { from: "monitor", to: "notes" }],
  },
  "website-development": {
    prompt: "When content is published in Sanity, rebuild the Next.js site, preview it and go live once it's approved.",
    nodes: [
      { id: "cms", label: "Content published", icon: "sanity", col: 0, row: 1, trigger: true },
      { id: "build", label: "Build the site", icon: "nextdotjs", col: 1, row: 1 },
      { id: "preview", label: "Preview deploy", icon: "vercel", col: 2, row: 1 },
      { id: "ok", label: "Approved?", icon: "if", col: 3, row: 1 },
      { id: "live", label: "Deploy to production", icon: "vercel", col: 4, row: 0 },
      { id: "changes", label: "Request changes", icon: "slack", col: 4, row: 2 },
      { id: "tag", label: "Tag the release", icon: "github", col: 5, row: 0 },
    ],
    edges: [...chain("cms", "build", "preview", "ok"), { from: "ok", to: "live", tag: "yes" }, { from: "ok", to: "changes", tag: "no", skip: true }, { from: "live", to: "tag" }],
  },
  "salesforce-services": {
    prompt: "When a lead fills in the HubSpot form, sync it to Salesforce, score it and send hot leads straight to sales.",
    nodes: [
      { id: "form", label: "Form submitted", icon: "hubspot", col: 0, row: 1, trigger: true },
      { id: "lead", label: "Create lead", icon: "salesforce", col: 1, row: 1 },
      { id: "score", label: "Score with AI", icon: "openai", col: 2, row: 1 },
      { id: "hot", label: "Hot lead?", icon: "if", col: 3, row: 1 },
      { id: "rep", label: "Alert sales rep", icon: "slack", col: 4, row: 0 },
      { id: "nurture", label: "Add to nurture", icon: "mailchimp", col: 4, row: 2 },
      { id: "demo", label: "Book a demo", icon: "salesforce", col: 5, row: 0 },
    ],
    edges: [...chain("form", "lead", "score", "hot"), { from: "hot", to: "rep", tag: "yes" }, { from: "hot", to: "nurture", tag: "no", skip: true }, { from: "rep", to: "demo" }],
  },
  "cloud-solutions": {
    prompt: "On every push to main, build the container, scan it, roll it out to Kubernetes and watch the dashboards.",
    nodes: [
      { id: "push", label: "Push to main", icon: "github", col: 0, row: 1, trigger: true },
      { id: "image", label: "Build image", icon: "docker", col: 1, row: 1 },
      { id: "scan", label: "Security scan", icon: "snyk", col: 2, row: 1 },
      { id: "clean", label: "No issues?", icon: "if", col: 3, row: 1 },
      { id: "roll", label: "Roll out", icon: "kubernetes", col: 4, row: 0 },
      { id: "block", label: "Block & alert", icon: "slack", col: 4, row: 2 },
      { id: "watch", label: "Watch metrics", icon: "grafana", col: 5, row: 0 },
    ],
    edges: [...chain("push", "image", "scan", "clean"), { from: "clean", to: "roll", tag: "yes" }, { from: "clean", to: "block", tag: "no", skip: true }, { from: "roll", to: "watch" }],
  },
  "aws-services": {
    prompt: "When an API request comes in, run it on Lambda, store it in DynamoDB, archive files to S3 and alert on errors.",
    nodes: [
      { id: "api", label: "API request", icon: "amazonapigateway", col: 0, row: 1, trigger: true },
      { id: "fn", label: "Run function", icon: "awslambda", col: 1, row: 1 },
      { id: "db", label: "Store record", icon: "amazondynamodb", col: 2, row: 0 },
      { id: "s3", label: "Archive file", icon: "amazons3", col: 2, row: 2 },
      { id: "watch", label: "Monitor & alert", icon: "amazoncloudwatch", col: 3, row: 1 },
      { id: "oncall", label: "Notify on-call", icon: "slack", col: 4, row: 1 },
    ],
    edges: [{ from: "api", to: "fn" }, { from: "fn", to: "db" }, { from: "fn", to: "s3" }, { from: "db", to: "watch" }, { from: "s3", to: "watch" }, { from: "watch", to: "oncall" }],
  },
  "staff-augmentation": {
    prompt: "Share what you need, we match vetted engineers, you interview them and they join your sprints.",
    nodes: [
      { id: "need", label: "Share requirement", icon: "jira", col: 0, row: 1, trigger: true },
      { id: "match", label: "Match engineers", icon: "dianapps", col: 1, row: 1 },
      { id: "meet", label: "Interview", icon: "zoom", col: 2, row: 1 },
      { id: "fit", label: "Good fit?", icon: "if", col: 3, row: 1 },
      { id: "onboard", label: "Onboard to team", icon: "slack", col: 4, row: 0 },
      { id: "rematch", label: "Rematch", icon: "dianapps", col: 4, row: 2 },
      { id: "ship", label: "Ship in sprints", icon: "github", col: 5, row: 0 },
    ],
    edges: [...chain("need", "match", "meet", "fit"), { from: "fit", to: "onboard", tag: "yes" }, { from: "fit", to: "rematch", tag: "no", skip: true }, { from: "onboard", to: "ship" }],
  },
  "custom-services": {
    prompt: "Bring us an idea: we map it in Miro, write the plan, prototype in Figma, then build and launch it.",
    nodes: [
      { id: "idea", label: "Idea workshop", icon: "miro", col: 0, row: 1, trigger: true },
      { id: "plan", label: "Discovery plan", icon: "notion", col: 1, row: 1 },
      { id: "proto", label: "Prototype", icon: "figma", col: 2, row: 1 },
      { id: "valid", label: "Validated?", icon: "if", col: 3, row: 1 },
      { id: "build", label: "Build", icon: "github", col: 4, row: 0 },
      { id: "iterate", label: "Iterate", icon: "figma", col: 4, row: 2 },
      { id: "launch", label: "Launch", icon: "vercel", col: 5, row: 0 },
    ],
    edges: [...chain("idea", "plan", "proto", "valid"), { from: "valid", to: "build", tag: "yes" }, { from: "valid", to: "iterate", tag: "no", skip: true }, { from: "build", to: "launch" }],
  },
};
