/**
 * Illustrative, self-animating mini-UIs for each service (CSS keyframes only).
 * They remount on selection, so every entrance replays. Content is mock UI, not client data.
 */

const d = (s: number) => ({ animationDelay: `${s}s` }) as React.CSSProperties;

function Win({ title, children, className = "" }: { title?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`bcard sv-in ${className}`}>
      {title && (
        <div className="flex items-center gap-1.5 border-b border-white/8 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="mono ml-2 truncate text-[10px] text-white/55">{title}</span>
        </div>
      )}
      {children}
    </div>
  );
}

const Check = ({ delay }: { delay: number }) => (
  <span className="sv-pop grid h-4 w-4 flex-none place-items-center rounded-full bg-[#06d6a0] text-[8px] text-white" style={d(delay)}>
    ✓
  </span>
);

function AiPreview() {
  return (
    <div className="grid h-full grid-cols-5 gap-4">
      <Win title="assistant · enterprise knowledge" className="col-span-3">
        <div className="space-y-2.5 p-4 text-[11px]">
          <p className="sv-in ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-blue px-3 py-2 text-white" style={d(0.2)}>
            Which contracts renew next quarter and need legal review?
          </p>
          <div className="sv-in flex flex-wrap gap-1.5" style={d(0.8)}>
            {["search_documents", "crm.lookup", "policy.check"].map((t, i) => (
              <span key={t} className="mono sv-in rounded-md border border-[#A194FF]/40 bg-[#A194FF]/10 px-2 py-0.5 text-[9.5px] text-[#C9C2FF]" style={d(0.9 + i * 0.35)}>
                ⚙ {t}
              </span>
            ))}
          </div>
          <div className="sv-in rounded-2xl rounded-bl-sm bg-white/[0.06] p-3" style={d(2.1)}>
            <p className="text-white/85">3 contracts renew in Q1. Two include non-standard clauses:</p>
            <div className="mt-2 space-y-1.5">
              {[["Vendor MSA — auto-renewal", "86%"], ["Data processing addendum", "74%"]].map(([t, c], i) => (
                <div key={t} className="sv-in flex items-center gap-2" style={d(2.5 + i * 0.3)}>
                  <span className="h-1.5 w-1.5 bg-signal" />
                  <span className="flex-1 text-white/75">{t}</span>
                  <span className="mono text-[9.5px] text-[#7FE0A3]">{c} match</span>
                </div>
              ))}
            </div>
            <p className="sv-in mt-2 text-[9.5px] text-white/50" style={d(3.2)}>Sources: 12 documents · cited</p>
          </div>
        </div>
      </Win>
      <div className="col-span-2 flex flex-col gap-4">
        <Win title="orchestration">
          <div className="space-y-2 p-3 text-[10px]">
            {["Planner", "Retriever", "Reviewer"].map((a, i) => (
              <div key={a} className="sv-in flex items-center gap-2 rounded-lg bg-white/[0.05] px-2 py-1.5" style={d(0.6 + i * 0.5)}>
                <span className="h-2 w-2 rounded-sm" style={{ background: ["#A194FF", "#4DB5FF", "#38D3C3"][i] }} />
                <span className="flex-1 text-white/80">{a} agent</span>
                <Check delay={1.2 + i * 0.6} />
              </div>
            ))}
          </div>
        </Win>
        <Win title="evals" className="flex-1">
          <div className="flex h-[calc(100%-2rem)] items-end gap-1.5 p-3">
            {[40, 55, 52, 68, 74, 81, 88].map((h, i) => (
              <span key={i} className="sv-grow flex-1 origin-bottom rounded-t bg-gradient-to-t from-[#A194FF]/30 to-[#A194FF]" style={{ height: `${h}%`, ...d(0.4 + i * 0.12) }} />
            ))}
          </div>
        </Win>
      </div>
    </div>
  );
}

function Phone({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <div className={`bcard sv-in !rounded-[30px] p-1.5 ${className}`} style={d(delay)}>
      <div className="relative h-full overflow-hidden rounded-[25px] bg-[#0b1030]">
        <div className="mx-auto mt-2 h-4 w-16 rounded-full bg-black/70" />
        {children}
      </div>
    </div>
  );
}

function MobilePreview() {
  return (
    <div className="flex h-full items-center justify-center gap-6">
      <Phone className="h-[92%] w-[200px] -rotate-3" delay={0.1}>
        <div className="p-4">
          <p className="sv-in text-[10px] text-white/50" style={d(0.5)}>Step 2 of 3</p>
          <p className="sv-in mt-1 text-[15px] font-semibold leading-tight text-white" style={d(0.6)}>What brings you here today?</p>
          <div className="mt-4 space-y-2">
            {["Track my health", "Book a consult", "Manage a plan"].map((t, i) => (
              <div key={t} className={`sv-in rounded-xl border px-3 py-2.5 text-[10.5px] ${i === 1 ? "border-[#6F8DFF] bg-[#6F8DFF]/15 text-white" : "border-white/10 text-white/70"}`} style={d(0.9 + i * 0.2)}>
                {t}
              </div>
            ))}
          </div>
          <div className="sv-in mt-5 rounded-full bg-[#6F8DFF] py-2.5 text-center text-[10.5px] font-semibold text-white" style={d(1.7)}>
            Continue
          </div>
        </div>
      </Phone>
      <Phone className="h-[100%] w-[210px] rotate-2" delay={0.35}>
        <div className="p-4">
          <p className="sv-in text-[10px] text-white/50" style={d(0.8)}>Today</p>
          <p className="sv-in text-[15px] font-semibold text-white" style={d(0.9)}>Hi, welcome back</p>
          <div className="sv-in mt-3 rounded-2xl bg-gradient-to-br from-[#6F8DFF] to-blue p-3" style={d(1.1)}>
            <p className="text-[9.5px] text-white/75">Next appointment</p>
            <p className="text-[12px] font-semibold text-white">Tue, 10:30 · Video call</p>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {["Steps", "Sleep", "Water", "Heart"].map((t, i) => (
              <div key={t} className="sv-in rounded-xl bg-white/[0.06] p-2" style={d(1.4 + i * 0.15)}>
                <p className="text-[9px] text-white/50">{t}</p>
                <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-white/10">
                  <span className="sv-bar block h-full rounded-full bg-[#6F8DFF]" style={{ width: `${[72, 58, 40, 85][i]}%`, ...d(1.7 + i * 0.15) }} />
                </span>
              </div>
            ))}
          </div>
          <div className="sv-pop absolute inset-x-3 bottom-4 flex items-center gap-2 rounded-xl bg-white px-2.5 py-2 text-[9.5px] font-semibold text-ink shadow-lg" style={d(2.6)}>
            <span className="h-2 w-2 rounded-full bg-signal" /> Reminder set for Tuesday
          </div>
        </div>
      </Phone>
    </div>
  );
}

function WebPreview() {
  return (
    <div className="relative h-full">
      <Win title="https://yourbrand.com" className="h-full">
        <div className="p-5">
          <div className="sv-in flex items-center justify-between" style={d(0.3)}>
            <span className="h-3 w-16 rounded bg-white/70" />
            <span className="flex gap-3">
              {[0, 1, 2].map((k) => (
                <span key={k} className="h-1.5 w-8 rounded bg-white/25" />
              ))}
            </span>
          </div>
          <div className="mt-8 grid grid-cols-2 items-center gap-6">
            <div>
              <span className="sv-type block text-[22px] font-semibold leading-tight tracking-tight text-white" style={d(0.6)}>
                Faster sites that
              </span>
              <span className="sv-type block text-[22px] font-semibold leading-tight tracking-tight text-[#4DB5FF]" style={d(1.1)}>
                convert better.
              </span>
              <span className="sv-in mt-3 block h-1.5 w-[90%] rounded bg-white/20" style={d(1.5)} />
              <span className="sv-in mt-1.5 block h-1.5 w-[70%] rounded bg-white/20" style={d(1.6)} />
              <span className="sv-in mt-4 inline-block rounded-full bg-[#4DB5FF] px-4 py-2 text-[10px] font-semibold text-ink" style={d(1.8)}>
                Get started
              </span>
            </div>
            <div className="sv-in relative aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-br from-[#4DB5FF]/40 via-blue/40 to-ink-3" style={d(1.2)}>
              <span className="absolute bottom-3 left-3 right-3 h-10 rounded-lg bg-white/15 backdrop-blur" />
              <span className="absolute right-4 top-4 h-8 w-8 rounded-full bg-signal/80" />
            </div>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[0, 1, 2].map((k) => (
              <span key={k} className="sv-in h-14 rounded-xl bg-white/[0.06]" style={d(2 + k * 0.15)} />
            ))}
          </div>
        </div>
      </Win>
      <div className="sv-pop absolute -bottom-3 right-6 rounded-2xl border border-white/10 bg-ink-2 p-3 shadow-2xl" style={d(2.6)}>
        <p className="mono mb-2 text-[9px] uppercase tracking-[0.14em] text-white/55">Core Web Vitals</p>
        <div className="flex gap-3">
          {["LCP", "INP", "CLS"].map((m, i) => (
            <span key={m} className="flex items-center gap-1.5 text-[10px] text-white/85">
              <Check delay={2.9 + i * 0.25} />
              {m}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function SalesforcePreview() {
  const cols = [
    ["Prospect", ["Northwind", "Globex"]],
    ["Proposal", ["Initech"]],
    ["Closed won", ["Umbrella"]],
  ] as const;
  return (
    <div className="grid h-full grid-cols-5 gap-4">
      <Win title="Sales Cloud · Pipeline" className="col-span-3">
        <div className="relative grid grid-cols-3 gap-2 p-3">
          {cols.map(([c, items], ci) => (
            <div key={c} className="space-y-2">
              <p className="text-[9px] uppercase tracking-wider text-white/45">{c}</p>
              {items.map((it, i) => (
                <div key={it} className="sv-in rounded-lg border border-white/8 bg-white/[0.05] p-2" style={d(0.3 + ci * 0.2 + i * 0.15)}>
                  <p className="text-[10px] font-medium text-white">{it}</p>
                  <span className="mt-1.5 block h-1 w-2/3 rounded bg-white/15" />
                </div>
              ))}
            </div>
          ))}
          <div className="sv-deal absolute left-3 top-[118px] w-[calc((100%-2.5rem)/3)] rounded-lg border border-[#38D3C3]/70 bg-[#38D3C3]/20 p-2 shadow-[0_10px_30px_-10px_#38D3C3]">
            <p className="text-[10px] font-semibold text-white">Acme Corp</p>
            <p className="text-[8.5px] text-[#9CEFE4]">Moving to Closed won</p>
          </div>
        </div>
      </Win>
      <div className="col-span-2 flex flex-col gap-4">
        <Win title="Customer 360">
          <div className="p-3">
            <div className="sv-in flex items-center gap-2" style={d(0.6)}>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#38D3C3] text-[10px] font-bold text-ink">AC</span>
              <span>
                <span className="block text-[11px] font-semibold text-white">Acme Corp</span>
                <span className="block text-[9px] text-white/50">Enterprise · 3 open cases</span>
              </span>
            </div>
            {["Email sync", "ERP orders", "Support history"].map((t, i) => (
              <div key={t} className="sv-in mt-2 flex items-center gap-2 text-[10px] text-white/75" style={d(1 + i * 0.3)}>
                <Check delay={1.2 + i * 0.3} />
                {t} connected
              </div>
            ))}
          </div>
        </Win>
        <Win title="Flow automation" className="flex-1">
          <div className="flex items-center gap-1.5 p-3 text-[9.5px] text-white/80">
            {["Lead in", "Score", "Assign", "Notify"].map((t, i) => (
              <span key={t} className="contents">
                <span className="sv-in rounded-md bg-white/[0.07] px-2 py-1" style={d(1.8 + i * 0.25)}>
                  {t}
                </span>
                {i < 3 && <span className="sv-in text-[#38D3C3]" style={d(1.9 + i * 0.25)}>→</span>}
              </span>
            ))}
          </div>
        </Win>
      </div>
    </div>
  );
}

function CloudPreview() {
  return (
    <Win title="production · multi-region" className="h-full">
      <div className="relative grid h-[calc(100%-2rem)] grid-cols-[1fr_1.2fr_2fr_1fr] items-center gap-4 p-5">
        <div className="sv-in space-y-2 text-center" style={d(0.2)}>
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-white/[0.07] text-[18px]">👥</div>
          <p className="text-[10px] text-white/70">Users</p>
        </div>
        <div className="sv-in rounded-xl border border-[#A8E2FF]/40 bg-[#A8E2FF]/10 p-3 text-center" style={d(0.5)}>
          <p className="text-[10.5px] font-semibold text-white">Load balancer</p>
          <p className="mono mt-1 text-[9px] text-[#A8E2FF]">healthy</p>
        </div>
        <div className="rounded-xl border border-white/10 p-3">
          <p className="mb-2 text-[9px] uppercase tracking-wider text-white/45">Containers</p>
          <div className="grid grid-cols-3 gap-1.5">
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <span key={k} className="sv-pop h-9 rounded-md bg-gradient-to-br from-[#A8E2FF]/50 to-blue/40" style={d(0.8 + k * (k > 1 ? 0.45 : 0.15))} />
            ))}
          </div>
          <p className="mono mt-2 text-[9px] text-white/55">
            replicas <span className="sv-in text-white" style={d(1)}>2</span> → <span className="sv-in text-[#7FE0A3]" style={d(3)}>6</span>
          </p>
        </div>
        <div className="sv-in space-y-2" style={d(1.1)}>
          {["Primary DB", "Replica", "Cache"].map((t) => (
            <div key={t} className="rounded-lg bg-white/[0.06] px-2 py-1.5 text-[9.5px] text-white/80">
              {t}
            </div>
          ))}
        </div>
        <span className="sv-packet pointer-events-none absolute left-[14%] top-1/2 h-2 w-2 rounded-full bg-signal shadow-[0_0_12px_#F06F15]" />
      </div>
    </Win>
  );
}

function AwsPreview() {
  const svc = ["CloudFront", "API Gateway", "Lambda", "Bedrock", "S3", "RDS", "DynamoDB", "CloudWatch"];
  return (
    <div className="grid h-full grid-cols-5 gap-4">
      <Win title="AWS account · architecture" className="col-span-3">
        <div className="grid grid-cols-4 gap-2 p-4">
          {svc.map((s, i) => (
            <div key={s} className="sv-lit flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] text-center" style={d(0.3 + i * 0.22)}>
              <span className="h-5 w-5 rounded-md bg-gradient-to-br from-[#FF9900] to-[#F06F15]" />
              <span className="text-[9px] leading-tight text-white/80">{s}</span>
            </div>
          ))}
        </div>
      </Win>
      <div className="col-span-2 flex flex-col gap-4">
        <Win title="Well-architected review">
          <div className="space-y-2 p-3 text-[10px] text-white/80">
            {["Security", "Reliability", "Performance", "Cost"].map((t, i) => (
              <div key={t} className="flex items-center gap-2">
                <Check delay={1.8 + i * 0.3} />
                {t}
              </div>
            ))}
          </div>
        </Win>
        <Win title="Monthly spend" className="flex-1">
          <svg viewBox="0 0 200 70" className="h-[calc(100%-2rem)] w-full p-3" preserveAspectRatio="none">
            <path className="sv-draw" d="M0 12 C 40 14, 60 20, 90 30 S 150 50, 200 52" fill="none" stroke="#C9D1FF" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeDasharray="260" style={d(1)} />
          </svg>
        </Win>
      </div>
    </div>
  );
}

function StaffPreview() {
  const people = [
    ["AK", "Senior React Engineer", ["React", "TypeScript"], "#6F8DFF"],
    ["RS", "Go Backend Engineer", ["Go", "Kafka"], "#F06F15"],
    ["MJ", "ML Engineer", ["Python", "LLMs"], "#A194FF"],
    ["PT", "DevOps Engineer", ["AWS", "Terraform"], "#38D3C3"],
  ] as const;
  return (
    <div className="grid h-full grid-cols-5 gap-4">
      <Win title="your-team / sprint-14" className="col-span-3">
        <div className="space-y-2 p-3">
          {people.map(([i, r, sk, c], k) => (
            <div key={i} className="sv-in flex items-center gap-3 rounded-xl bg-white/[0.05] p-2.5" style={d(0.3 + k * 0.4)}>
              <span className="grid h-8 w-8 place-items-center rounded-full text-[10px] font-bold text-ink" style={{ background: c }}>
                {i}
              </span>
              <span className="flex-1">
                <span className="block text-[11px] font-medium text-white">{r}</span>
                <span className="mt-1 flex gap-1">
                  {sk.map((s) => (
                    <span key={s} className="mono rounded bg-white/[0.08] px-1.5 py-0.5 text-[8.5px] text-white/70">
                      {s}
                    </span>
                  ))}
                </span>
              </span>
              <span className="sv-pop rounded-full bg-[#7FE0A3]/15 px-2 py-0.5 text-[8.5px] text-[#7FE0A3]" style={d(0.8 + k * 0.4)}>
                joined
              </span>
            </div>
          ))}
        </div>
      </Win>
      <div className="col-span-2 flex flex-col gap-4">
        <Win title="onboarding">
          <div className="space-y-2 p-3 text-[10px] text-white/80">
            {["NDA signed", "Repo & CI access", "Jira + Slack", "First PR merged"].map((t, i) => (
              <div key={t} className="flex items-center gap-2">
                <Check delay={2 + i * 0.35} />
                {t}
              </div>
            ))}
          </div>
        </Win>
        <Win title="velocity" className="flex-1">
          <div className="flex h-[calc(100%-2rem)] items-end gap-2 p-3">
            {[30, 42, 55, 63, 78].map((h, i) => (
              <span key={i} className="sv-grow flex-1 origin-bottom rounded-t bg-gradient-to-t from-[#7FE0A3]/25 to-[#7FE0A3]" style={{ height: `${h}%`, ...d(1.5 + i * 0.15) }} />
            ))}
          </div>
        </Win>
      </div>
    </div>
  );
}

function CustomPreview() {
  const nodes = [
    ["ERP", 12, 18],
    ["CRM", 78, 14],
    ["Payments", 8, 74],
    ["IoT devices", 76, 76],
    ["Data warehouse", 42, 88],
  ] as const;
  return (
    <div className="grid h-full grid-cols-5 gap-4">
      <div className="bcard sv-in relative col-span-3 overflow-hidden">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {nodes.map(([n, x, y], i) => (
            <line key={n} className="sv-draw" x1="50" y1="48" x2={x + 8} y2={y + 3} stroke="#E8E1D2" strokeOpacity="0.45" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeDasharray="80" style={d(0.5 + i * 0.2)} />
          ))}
        </svg>
        <div className="sv-pop absolute left-1/2 top-[48%] grid h-20 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-signal/60 bg-ink shadow-[0_0_40px_-8px_#F06F15]" style={d(0.2)}>
          <span className="text-center">
            <span className="mx-auto mb-1 block h-2 w-2 bg-signal" />
            <span className="text-[10.5px] font-semibold text-white">Your platform</span>
          </span>
        </div>
        {nodes.map(([n, x, y], i) => (
          <span key={n} className="sv-pop absolute rounded-lg border border-white/12 bg-ink-3 px-2 py-1 text-[9.5px] text-white/85" style={{ left: `${x}%`, top: `${y}%`, ...d(1 + i * 0.25) }}>
            {n}
          </span>
        ))}
      </div>
      <Win title="workflow.ts" className="col-span-2">
        <pre className="mono p-3 text-[9.5px] leading-[1.8] text-white/70">
          {[
            ["on", "(order.created)"],
            ["  .validate", "(rules)"],
            ["  .sync", "(erp, crm)"],
            ["  .charge", "(payments)"],
            ["  .notify", "(customer)"],
          ].map(([a, b], i) => (
            <span key={i} className="sv-type block" style={d(0.6 + i * 0.45)}>
              <span className="text-[#82AAFF]">{a}</span>
              {b}
            </span>
          ))}
          <span className="sv-in mt-2 block text-[#7FE0A3]" style={d(3.1)}>
            ✓ 5 systems in sync
          </span>
        </pre>
      </Win>
    </div>
  );
}

export const previews: Record<string, () => React.JSX.Element> = {
  "ai-services": AiPreview,
  "mobile-application-services": MobilePreview,
  "website-development": WebPreview,
  "salesforce-services": SalesforcePreview,
  "cloud-solutions": CloudPreview,
  "aws-services": AwsPreview,
  "staff-augmentation": StaffPreview,
  "custom-services": CustomPreview,
};
