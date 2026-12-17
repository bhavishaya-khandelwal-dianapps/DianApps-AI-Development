/**
 * Section 04: Engineering at AI speed (AI-assisted software engineering).
 * Headline and key message are from the section brief; everything else is page
 * copy written for this section. No figures or productivity claims: the
 * editor views are illustrative mockups, labelled as such in the UI.
 */

export const speedHead = {
  eyebrow: "AI-assisted engineering",
  act: "Act 02 · Data & intelligence",
  title: "More Than Coding.\nA Smarter Way to Engineer Software.",
  lede: "AI now assists every stage of the software development lifecycle: writing code, generating tests, explaining failures, answering questions about a codebase and preparing reviews. The engineering discipline stays the same. Engineers set direction, review every change and decide what ships.",
};

export const keyMessage = ["AI doesn't replace software engineering.", "It amplifies engineering capabilities."] as const;

export type LineKind = "ghost" | "add" | "del" | "new" | "hl";
export type CodeLine = { c: string; k?: LineKind };
export type PanelTone = "ok" | "err" | "ai" | "muted" | "user" | "ref";
export type PanelRow = { t: string; tone?: PanelTone };

export type Capability = {
  id: string;
  name: string;
  short: string;
  human: string;
  tabs: { name: string; active?: boolean; badge?: string }[];
  status: string;
  /** First line number shown in the gutter (default 1). */
  start?: number;
  lines: CodeLine[];
  panel: { title: string; kind: "hint" | "terminal" | "chat" | "review"; rows: PanelRow[] };
};

export const capabilities: Capability[] = [
  {
    id: "coding",
    name: "AI-assisted Coding",
    short: "Context-aware suggestions that follow your types, naming and existing helpers, from one line to a whole function.",
    human: "Engineers accept, edit or reject every suggestion. Nothing reaches the codebase without them.",
    tabs: [{ name: "invoice.ts", active: true }, { name: "tax.ts" }, { name: "types.ts" }],
    status: "Suggestion · 3 lines",
    lines: [
      { c: 'import { calculateTax } from "./tax";' },
      { c: 'import type { Customer, LineItem } from "./types";' },
      { c: "" },
      { c: "export function buildInvoice(items: LineItem[], customer: Customer) {" },
      { c: "  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);", k: "ghost" },
      { c: "  const tax = calculateTax(subtotal, customer.region);", k: "ghost" },
      { c: "  return { items, subtotal, tax, total: subtotal + tax };", k: "ghost" },
      { c: "}" },
    ],
    panel: {
      title: "Inline suggestion",
      kind: "hint",
      rows: [
        { t: "Context used: types.ts (LineItem, Customer), tax.ts (calculateTax)", tone: "muted" },
        { t: "Tab  accept   ·   Esc  dismiss   ·   ⌘→  accept word", tone: "user" },
      ],
    },
  },
  {
    id: "tests",
    name: "Automated Test Generation",
    short: "Test drafts generated from the code under test, including edge cases the happy path never reaches.",
    human: "Generated tests are drafts. Engineers decide what the correct behaviour is and add the domain cases.",
    tabs: [{ name: "invoice.ts" }, { name: "invoice.test.ts", active: true, badge: "new" }],
    status: "Generating tests · 3 cases",
    lines: [
      { c: 'import { buildInvoice } from "./invoice";', k: "new" },
      { c: "", k: "new" },
      { c: 'describe("buildInvoice", () => {', k: "new" },
      { c: '  it("adds tax for the customer\'s region", () => {', k: "new" },
      { c: '    const inv = buildInvoice([{ unitPrice: 100, qty: 2 }], { region: "CA" });', k: "new" },
      { c: "    expect(inv.total).toBe(inv.subtotal + inv.tax);", k: "new" },
      { c: "  });", k: "new" },
      { c: '  it("returns zero for an empty cart", () => {', k: "new" },
      { c: '    expect(buildInvoice([], { region: "CA" }).total).toBe(0);', k: "new" },
      { c: "  });", k: "new" },
      { c: '  it("rejects negative quantities", () => {', k: "new" },
      { c: '    expect(() => buildInvoice([{ unitPrice: 10, qty: -1 }], { region: "CA" })).toThrow();', k: "new" },
      { c: "  });", k: "new" },
      { c: "});", k: "new" },
    ],
    panel: {
      title: "Terminal · jest",
      kind: "terminal",
      rows: [
        { t: "$ npx jest src/billing/invoice.test.ts", tone: "muted" },
        { t: "  ✓ adds tax for the customer's region", tone: "ok" },
        { t: "  ✓ returns zero for an empty cart", tone: "ok" },
        { t: "  ✕ rejects negative quantities", tone: "err" },
        { t: "A generated edge case found a missing guard. Bug or intended? The engineer decides.", tone: "ai" },
      ],
    },
  },
  {
    id: "debugging",
    name: "Intelligent Debugging",
    short: "Stack traces explained against the actual codebase, with a likely root cause and a proposed fix.",
    human: "A suggested fix is a proposal. Engineers confirm the root cause and add a regression test.",
    tabs: [{ name: "tax.ts", active: true }, { name: "invoice.ts" }],
    status: "1 error · fix proposed",
    lines: [
      { c: "const TAX_RATES: Record<string, { rate: number }> = {" },
      { c: '  CA: { rate: 0.0725 },' },
      { c: '  NY: { rate: 0.04 },' },
      { c: "};" },
      { c: "" },
      { c: "export function calculateTax(amount: number, region?: string) {" },
      { c: "  return amount * TAX_RATES[region].rate;", k: "del" },
      { c: "  const entry = region ? TAX_RATES[region] : undefined;", k: "add" },
      { c: "  if (!entry) throw new UnknownRegionError(region);", k: "add" },
      { c: "  return amount * entry.rate;", k: "add" },
      { c: "}" },
    ],
    panel: {
      title: "Terminal · stack trace",
      kind: "terminal",
      rows: [
        { t: "TypeError: Cannot read properties of undefined (reading 'rate')", tone: "err" },
        { t: "    at calculateTax (src/billing/tax.ts:7:38)", tone: "muted" },
        { t: "    at buildInvoice (src/billing/invoice.ts:6:15)", tone: "muted" },
        { t: "Likely cause: customers imported before the regions migration have no region, so the lookup returns undefined. Proposed fix shown in the editor.", tone: "ai" },
      ],
    },
  },
  {
    id: "codebase",
    name: "Codebase Intelligence",
    short: "Plain-language questions about a codebase, answered with references to the exact files and lines.",
    human: "Answers cite their sources so engineers can verify them. Asking a question changes nothing.",
    tabs: [{ name: "tax.ts", active: true }, { name: "retry-invoices.ts" }],
    status: "Indexed workspace · read-only",
    start: 6,
    lines: [
      { c: "export function calculateTax(amount: number, region?: string) {", k: "hl" },
      { c: "  const entry = region ? TAX_RATES[region] : undefined;" },
      { c: "  if (!entry) throw new UnknownRegionError(region);" },
      { c: "  return amount * entry.rate;" },
      { c: "}" },
    ],
    panel: {
      title: "Ask the codebase",
      kind: "chat",
      rows: [
        { t: "Where is invoice tax calculated, and what calls it?", tone: "user" },
        { t: "In calculateTax(), src/billing/tax.ts:6. It has three callers:", tone: "ai" },
        { t: "src/billing/invoice.ts:6 · buildInvoice()", tone: "ref" },
        { t: "src/api/invoices/route.ts:41 · POST handler", tone: "ref" },
        { t: "src/jobs/retry-invoices.ts:18 · retryFailed()", tone: "ref" },
        { t: "Note: retryFailed() catches every error, so a tax failure there would be silent.", tone: "ai" },
      ],
    },
  },
  {
    id: "review",
    name: "AI-assisted Documentation and Code Review",
    short: "Documentation drafted from the code, and likely issues flagged on a pull request before a person reviews it.",
    human: "AI comments are suggestions, never approvals. A code owner approves the merge and branch protection enforces it.",
    tabs: [{ name: "PR #214 · Handle unknown tax regions", active: true }],
    status: "Checks: tests · lint · build",
    lines: [
      { c: "/**", k: "add" },
      { c: " * Calculates tax for an amount in the customer's region.", k: "add" },
      { c: " * @throws UnknownRegionError when the region has no configured rate.", k: "add" },
      { c: " */", k: "add" },
      { c: "export function calculateTax(amount: number, region?: string) {" },
      { c: "  const entry = region ? TAX_RATES[region] : undefined;" },
      { c: "  if (!entry) throw new UnknownRegionError(region);" },
    ],
    panel: {
      title: "Review comment · AI suggestion",
      kind: "review",
      rows: [
        { t: "src/jobs/retry-invoices.ts:18", tone: "ref" },
        { t: "calculateTax() can now throw UnknownRegionError, but retryFailed() catches every error and only logs it. Consider handling it explicitly so affected invoices are flagged for follow-up.", tone: "ai" },
        { t: "Docs: JSDoc added for calculateTax · changelog entry drafted", tone: "muted" },
        { t: "Merge blocked until 1 approving review from a code owner", tone: "user" },
      ],
    },
  },
];

export type PipeStage = { name: string; ai: string; human: string; gate?: string };

export const pipeline: { title: string; note: string; stages: PipeStage[] } = {
  title: "Where AI assists, and where engineers stay in control",
  note: "AI accelerates the work inside each stage. The decisions between stages stay with people.",
  stages: [
    { name: "Requirements", ai: "Summarises tickets and flags ambiguous acceptance criteria", human: "Product owners and engineers agree the scope" },
    { name: "AI-assisted Planning", ai: "Drafts technical plans and task breakdowns from the codebase", human: "Engineers choose the design and the trade-offs" },
    { name: "Coding", ai: "Inline suggestions, refactors and boilerplate", human: "Engineers write, accept or reject every change" },
    { name: "Testing", ai: "Generates test drafts and edge cases", human: "Engineers define correct behaviour; CI runs the suite" },
    { name: "Review", ai: "Flags risks and drafts documentation before review", human: "A code owner reviews and approves the merge", gate: "Approval gate" },
    { name: "Deployment", ai: "Summarises changes and drafts release notes", human: "Releases pass CI/CD checks and a person signs off", gate: "Release gate" },
  ],
};

export const comparison = {
  title: "Traditional engineering vs AI-assisted engineering",
  note: "The same disciplines, with a faster loop between idea, code and feedback. The last row is the one that matters most.",
  columns: ["", "Traditional engineering", "AI-assisted engineering"] as const,
  rows: [
    {
      aspect: "Writing code",
      trad: "Engineers write every line and look up APIs in documentation.",
      ai: "Engineers direct, review and refine suggestions that already follow the codebase's patterns.",
    },
    {
      aspect: "Testing",
      trad: "Tests are written by hand, and coverage depends on the time available.",
      ai: "Test drafts are generated from the code; engineers add the domain edge cases.",
    },
    {
      aspect: "Debugging",
      trad: "Reproduce, read logs and trace the failure by hand.",
      ai: "Stack traces are explained against the codebase, with a proposed fix to verify.",
    },
    {
      aspect: "Understanding a codebase",
      trad: "Reading code and asking the people who wrote it.",
      ai: "Asking questions in plain language and getting answers with file references.",
    },
    {
      aspect: "Documentation & review",
      trad: "Docs drift from the code; reviewers start from a blank page.",
      ai: "Docs are drafted from the code, and likely issues are flagged before human review.",
    },
    {
      aspect: "Accountability",
      trad: "Engineers own every decision.",
      ai: "Engineers still own every decision.",
      same: true,
    },
  ],
};

export const toolchain = {
  /** Wording when `claims.aiToolchainInHouse` is false (default). */
  generic: {
    label: "The modern AI-assisted toolchain",
    note: "Representative tools in this space, shown for context. Names and logos belong to their owners.",
  },
  /** Wording once marketing confirms in-house use (`claims.aiToolchainInHouse = true`). */
  inHouse: {
    label: "The toolchain DianApps engineers use",
    note: "DianApps engineers work with these AI-assisted tools every day, inside the same review, testing and CI/CD discipline as any other code.",
  },
  items: [
    { name: "Cursor", icon: "cursor" },
    { name: "GitHub Copilot", icon: "copilot" },
    { name: "Claude", icon: "claude" },
    { name: "OpenAI", icon: "openai" },
    { name: "Automated testing", icon: "jest", sub: "Jest" },
    { name: "CI/CD", icon: "actions", sub: "GitHub Actions" },
  ] as const,
};
