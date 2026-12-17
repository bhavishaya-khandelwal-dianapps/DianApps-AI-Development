"use client";

import { useId, useRef, useState } from "react";
import { validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";
import { ArrowRight } from "@/components/ui/icons";

type Status = "idle" | "submitting" | "success" | "error";

const empty: ContactInput = { name: "", email: "", phone: "", company: "", message: "", website: "" };

const fields: { key: keyof ContactInput; label: string; type?: string; required?: boolean; auto?: string; area?: boolean; full?: boolean }[] = [
  { key: "name", label: "Full name", required: true, auto: "name" },
  { key: "email", label: "Work email", type: "email", required: true, auto: "email" },
  { key: "phone", label: "Phone (with country code)", type: "tel", auto: "tel" },
  { key: "company", label: "Company", auto: "organization" },
  { key: "message", label: "Brief project overview", required: true, area: true, full: true },
];

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const id = useId();

  const update = (k: keyof ContactInput, v: string) => {
    const next = { ...values, [k]: v };
    setValues(next);
    if (touched[k]) setErrors(validateContact(next));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateContact(values);
    setErrors(errs);
    setTouched({ name: true, email: true, phone: true, company: true, message: true });
    if (Object.keys(errs).length) {
      const first = fields.find((f) => errs[f.key]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first.key}"]`)?.focus();
      return;
    }
    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
      // Static hosting (GitHub Pages preview) has no /api route to receive the form.
      setServerMsg("This is a static preview, so online submissions aren’t connected and your message was not sent. Please reach out through your DianApps contact directly.");
      setStatus("error");
      return;
    }
    setStatus("submitting");
    setServerMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: ContactErrors };
      if (res.ok && data.ok) {
        setStatus("success");
        return;
      }
      if (data.errors) setErrors(data.errors);
      setServerMsg(
        data.error === "not_configured"
          ? "Online submissions aren’t connected yet on this build, so your message was not sent. Please reach out through your DianApps contact directly."
          : data.error === "validation"
            ? "Please check the highlighted fields."
            : "We couldn’t send your message right now. Please try again in a moment.",
      );
      setStatus("error");
    } catch {
      setServerMsg("Network error — please check your connection and try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="flex min-h-[420px] flex-col justify-center rounded-[24px] border border-white/10 bg-ink-2 p-10">
        <span className="h-4 w-4 bg-signal" aria-hidden="true" />
        <p className="h3 mt-8">Thanks — your requirements are with our team.</p>
        <p className="lede mt-4">We’ll review what you shared and come back to you about next steps.</p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="rounded-[24px] border border-white/10 bg-ink-2 p-6 sm:p-10" aria-describedby={`${id}-note`}>
      <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        {fields.map((f) => {
          const err = touched[f.key] ? errors[f.key] : undefined;
          const common = {
            id: `${id}-${f.key}`,
            name: f.key,
            value: values[f.key],
            required: f.required,
            autoComplete: f.auto,
            "aria-invalid": err ? true : undefined,
            "aria-describedby": err ? `${id}-${f.key}-err` : undefined,
            onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => update(f.key, e.target.value),
            onBlur: () => {
              setTouched((t) => ({ ...t, [f.key]: true }));
              setErrors(validateContact(values));
            },
            className:
              "peer w-full rounded-xl border bg-white/[0.03] px-4 pb-3 pt-6 text-white outline-none transition-colors placeholder-transparent focus:border-signal focus:bg-white/[0.06] " +
              (err ? "border-[#ff8a7a]" : "border-white/15"),
            placeholder: f.label,
          };
          return (
            <div key={f.key} className={`relative ${f.full ? "sm:col-span-2" : ""}`}>
              {f.area ? <textarea {...common} rows={5} className={`${common.className} resize-y`} /> : <input {...common} type={f.type ?? "text"} />}
              <label
                htmlFor={common.id}
                className="pointer-events-none absolute left-4 top-2 text-xs text-white/55 transition-all peer-placeholder-shown:top-[1.15rem] peer-placeholder-shown:text-[0.95rem] peer-focus:top-2 peer-focus:text-xs peer-focus:text-signal-300"
              >
                {f.label}
                {f.required && <span aria-hidden="true"> *</span>}
              </label>
              {err && (
                <p id={`${id}-${f.key}-err`} className="mt-1.5 text-sm text-[#ffb3a8]">
                  {err}
                </p>
              )}
            </div>
          );
        })}
        {/* Honeypot */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={`${id}-website`}>Website</label>
          <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => update("website", e.target.value)} />
        </div>
      </div>

      {status === "error" && serverMsg && (
        <p role="alert" className="mt-6 rounded-xl border border-[#ff8a7a]/40 bg-[#ff8a7a]/10 px-4 py-3 text-sm text-[#ffd2cb]">
          {serverMsg}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id={`${id}-note`} className="text-sm text-white/55">
          Every engagement starts with an NDA. Fields marked * are required.
        </p>
        <button type="submit" className="btn" disabled={status === "submitting"} aria-busy={status === "submitting"}>
          <span>{status === "submitting" ? "Sending…" : "Share Your Requirements"}</span>
          <span className="btn-arrow">
            {status === "submitting" ? (
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
            ) : (
              <ArrowRight size={14} />
            )}
          </span>
        </button>
      </div>
    </form>
  );
}
