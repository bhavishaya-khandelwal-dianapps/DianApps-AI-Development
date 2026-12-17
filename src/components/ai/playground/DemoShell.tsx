import { playground } from "@/content/ai/playground";

export type DemoStatus = "idle" | "running" | "waiting" | "done" | "error";

const statusText: Record<DemoStatus, string> = {
  idle: "Ready",
  running: "Running",
  waiting: "Waiting",
  done: "Completed",
  error: "Failed",
};

export function StatusPill({ status, label }: { status: DemoStatus | "queued"; label?: string }) {
  return (
    <span className={`pg-pill pg-s-${status}`}>
      <span className="pg-dot" aria-hidden="true" />
      {label ?? (status === "queued" ? "Queued" : statusText[status])}
    </span>
  );
}

/**
 * Shared frame for every playground demo: title bar with a status pill and
 * controls, the persistent simulation label and a polite live region that
 * announces state changes.
 */
export function DemoShell({
  title,
  status,
  statusLabel,
  message,
  controls,
  toolbar,
  children,
}: {
  title: string;
  status: DemoStatus;
  statusLabel?: string;
  /** Announced through aria-live and shown under the title bar. */
  message: string;
  controls?: React.ReactNode;
  /** Optional second row (options such as scenarios or toggles). */
  toolbar?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="ai-panel pg-shell overflow-hidden">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-white/10 px-4 py-3 md:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="pg-traffic" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <p className="mono truncate text-[0.82rem] text-white/90">{title}</p>
          <StatusPill status={status} label={statusLabel} />
        </div>
        {controls ? <div className="flex w-full flex-wrap gap-2 sm:ml-auto sm:w-auto">{controls}</div> : null}
      </div>
      <div className="flex flex-col gap-2 border-b border-white/10 bg-white/[0.02] px-4 py-2.5 md:flex-row md:items-center md:justify-between md:px-5">
        <p className="ai-kbd flex items-center gap-2 text-mist">
          <span className="pg-sim" aria-hidden="true">
            SIM
          </span>
          {playground.simLabel}
        </p>
        <p role="status" aria-live="polite" className="text-[0.85rem] text-white/80 md:text-right">
          {message}
        </p>
      </div>
      {toolbar ? <div className="border-b border-white/10 px-4 py-3 md:px-5">{toolbar}</div> : null}
      <div className="pg-grid-bg">{children}</div>
    </div>
  );
}

/** Segmented single-choice control built from native radios (keyboard: arrows). */
export function Segmented<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
  disabled,
}: {
  legend: string;
  name: string;
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  disabled?: boolean;
}) {
  return (
    <fieldset className="flex flex-wrap items-center gap-2" disabled={disabled}>
      <legend className="ai-kbd float-left mr-2 text-mist">{legend}</legend>
      {options.map((o) => (
        <label key={o.id} className="pg-seg">
          <input
            type="radio"
            name={name}
            value={o.id}
            checked={value === o.id}
            onChange={() => onChange(o.id)}
            className="sr-only"
          />
          <span>{o.label}</span>
        </label>
      ))}
    </fieldset>
  );
}

/** Pre-sized placeholder shown until a demo chunk has loaded. */
export function DemoSkeleton({ className = "" }: { className?: string }) {
  return (
    <div className={`ai-panel pg-skeleton ${className}`} aria-hidden="true">
      <div className="h-[58px] border-b border-white/10" />
      <div className="h-[44px] border-b border-white/10" />
      <div className="grid gap-4 p-5 md:grid-cols-3">
        <i className="h-24 md:col-span-3" />
        <i className="h-48 md:col-span-2" />
        <i className="h-48" />
      </div>
    </div>
  );
}
