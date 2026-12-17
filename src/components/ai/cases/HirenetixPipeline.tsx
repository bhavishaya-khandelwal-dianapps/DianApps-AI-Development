"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { AiCase } from "@/content/ai/cases";
import { pipelineSample as S } from "@/content/ai/cases";
import { useInView } from "@/components/ai/shared/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";

const LAST = S.stages.length - 1;
/** Extra ticks the finished state is held before the loop restarts. */
const HOLD = 2;
const STEP_MS = 1700;

/**
 * Real Hirenetix visual plus an animated, simulated resume pipeline. The
 * server (and reduced motion) render the completed state; when visible and
 * motion is allowed it loops from upload to recruiter review. Users can pause
 * or jump to a stage.
 */
export function HirenetixPipeline({ c }: { c: AiCase }) {
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: "-10% 0px" });
  const reduced = useReducedMotion();
  const [tick, setTick] = useState(LAST);
  const [playing, setPlaying] = useState(true);
  const running = playing && inView && !reduced;
  const stage = Math.min(tick, LAST);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setTick((t) => (t + 1) % (S.stages.length + HOLD)), STEP_MS);
    return () => window.clearInterval(id);
  }, [running]);

  const on = (n: number) => (stage >= n ? "true" : "false");

  return (
    <div className="grid gap-4 sm:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] sm:items-stretch">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--ai-radius-sm)] bg-[linear-gradient(90deg,#ffffff,#e5e7ff)] sm:aspect-auto">
        <Image
          src={c.image.src}
          alt={c.image.alt}
          width={c.image.w}
          height={c.image.h}
          sizes="(min-width: 1024px) 22vw, 40vw"
          className="ai-case-shot h-full w-full object-cover"
        />
      </div>

      <div
        ref={ref}
        role="group"
        aria-label="Simulated resume-processing pipeline with sample data"
        className="ai-case-float flex flex-col rounded-[var(--ai-radius-sm)] bg-ink-2/95 p-4 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)] sm:p-5"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="ai-kbd text-mist">Resume pipeline</p>
          {reduced ? null : (
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause pipeline animation" : "Play pipeline animation"}
              className="ai-kbd -my-2 min-h-[44px] rounded-full px-3 text-[0.64rem] text-mist hover:text-white"
            >
              {playing ? "Pause" : "Play"}
            </button>
          )}
        </div>

        <ol className="mt-3 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
          {S.stages.map((s, i) => (
            <li key={s}>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setTick(i);
                }}
                aria-current={stage === i ? "step" : undefined}
                data-done={on(i)}
                className="ai-hx-stage flex min-h-[44px] w-full flex-col justify-center rounded-lg px-2 py-1.5 text-left"
              >
                <span className="mono text-[0.58rem] text-mist">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[0.68rem] font-semibold leading-tight">{s}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-4 grid flex-1 gap-3 text-[0.78rem]">
          {/* Upload + parsing */}
          <div className="ai-hx-doc relative overflow-hidden rounded-lg bg-white/[0.05] p-3" data-parsing={stage === 1 ? "true" : "false"}>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="grid h-9 w-8 place-items-center rounded bg-white/10 text-[0.55rem] font-semibold text-mist">
                PDF
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold text-white">{S.resume.name}</p>
                <p className="truncate text-mist">
                  {S.resume.role} · {S.resume.file}
                </p>
              </div>
              <span className="ai-kbd ml-auto shrink-0 text-[0.6rem] text-mist">{stage >= 1 ? "Parsed" : "Uploaded"}</span>
            </div>
            <span aria-hidden="true" className="ai-hx-scan" />
          </div>

          {/* Skill extraction */}
          <div className="ai-hx-reveal" data-on={on(2)}>
            <p className="ai-kbd text-[0.6rem] text-mist">Extracted skills</p>
            <ul className="mt-1.5 flex flex-wrap gap-1.5">
              {S.skills.map((k, i) => (
                <li
                  key={k}
                  className="ai-hx-chip rounded-full bg-violet/20 px-2.5 py-1 text-[0.7rem] text-violet-300"
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  {k}
                </li>
              ))}
            </ul>
          </div>

          {/* Matching */}
          <div className="ai-hx-reveal" data-on={on(3)}>
            <div className="flex items-baseline justify-between gap-2">
              <p className="ai-kbd text-[0.6rem] text-mist">Match · {S.job}</p>
              <p className="text-[0.7rem] text-white/90">
                {S.score}/100 <span className="text-mist">sample</span>
              </p>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="ai-hx-score h-full rounded-full bg-gradient-to-r from-blue-300 to-cyan" style={{ ["--w" as string]: `${S.score}%` }} />
            </div>
          </div>

          {/* Evaluation */}
          <ul className="ai-hx-reveal grid gap-1" data-on={on(4)}>
            {S.checks.map((k) => (
              <li key={k} className="flex items-center gap-2 text-white/85">
                <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5 text-cyan">
                  <path d="m3 8.5 3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
                {k}
              </li>
            ))}
          </ul>

          {/* Human step */}
          <div className="ai-hx-reveal flex items-center justify-between gap-3 rounded-lg p-3 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.2)]" data-on={on(5)}>
            <p className="leading-tight">
              <span className="font-semibold text-white">Recruiter review</span>
              <span className="block text-mist">The hiring decision stays with a person</span>
            </p>
            <span aria-hidden="true" className="flex shrink-0 gap-1.5">
              <span className="rounded-full bg-white px-2.5 py-1 text-[0.66rem] font-semibold text-ink">Shortlist</span>
              <span className="rounded-full px-2.5 py-1 text-[0.66rem] text-mist shadow-[inset_0_0_0_1px_rgb(255_255_255/0.2)]">Hold</span>
            </span>
          </div>
        </div>

        <p className="mt-4 text-[0.66rem] text-mist" aria-live={playing ? "off" : "polite"}>
          <span className="text-white/80">
            Stage {stage + 1} of {S.stages.length}: {S.stages[stage]}.
          </span>{" "}
          Simulated with sample data — no candidate data is processed.
        </p>
      </div>
    </div>
  );
}
