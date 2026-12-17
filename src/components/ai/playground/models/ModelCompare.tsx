"use client";

import { criteria, type ModelOption } from "@/content/ai/playground";

const SIZE = 300;
const C = SIZE / 2;
const R = 104;
const TONES = ["pg-tone-a", "pg-tone-b"] as const;

function point(axis: number, value: number) {
  const a = (Math.PI * 2 * axis) / criteria.length - Math.PI / 2;
  const r = (R * value) / 5;
  return [C + r * Math.cos(a), C + r * Math.sin(a)] as const;
}

function Radar({ options }: { options: ModelOption[] }) {
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="mx-auto h-auto w-full max-w-[340px] overflow-visible" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((ring) => (
        <polygon
          key={ring}
          points={criteria.map((_, i) => point(i, ring).join(",")).join(" ")}
          className="pg-radar-ring"
        />
      ))}
      {criteria.map((c, i) => {
        const [x, y] = point(i, 5);
        const [lx, ly] = point(i, 6.15);
        return (
          <g key={c.id}>
            <line x1={C} y1={C} x2={x} y2={y} className="pg-radar-ring" />
            <text x={lx} y={ly} textAnchor={Math.abs(lx - C) < 4 ? "middle" : lx > C ? "start" : "end"} dominantBaseline="middle" className="pg-radar-label">
              {c.label}
            </text>
          </g>
        );
      })}
      {options.map((o, k) => (
        <polygon
          key={o.id}
          points={criteria.map((c, i) => point(i, o.ratings[c.id]).join(",")).join(" ")}
          className={`pg-radar-shape ${TONES[k]}`}
        />
      ))}
    </svg>
  );
}

export function ModelCompare({ options }: { options: ModelOption[] }) {
  if (options.length < 2) {
    return (
      <div className="pg-empty grid min-h-[220px] place-content-center text-center">
        <p className="text-[0.95rem] font-semibold text-white">
          {options.length === 0 ? "Pick two options to compare" : "Pick one more option to compare"}
        </p>
        <p className="mt-1 text-[0.85rem] text-mist">Use the Compare buttons in the ranking.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-12 md:items-start">
      <div className="md:col-span-5">
        <Radar options={options} />
        <ul className="mt-3 flex flex-wrap justify-center gap-3 text-[0.8rem]">
          {options.map((o, k) => (
            <li key={o.id} className="flex items-center gap-2 text-white/85">
              <span className={`pg-swatch ${TONES[k]}`} aria-hidden="true" />
              {o.label}
            </li>
          ))}
        </ul>
      </div>
      <div className="min-w-0 md:col-span-7">
        <table className="pg-table w-full text-[0.82rem]">
          <caption className="sr-only">Illustrative relative ratings from 1 to 5 for the two selected options</caption>
          <thead>
            <tr>
              <th scope="col" className="text-left">
                Criterion
              </th>
              {options.map((o, k) => (
                <th key={o.id} scope="col" className="text-left">
                  <span className={`pg-swatch mr-1.5 ${TONES[k]}`} aria-hidden="true" />
                  <span className="sr-only">{o.label}</span>
                  <span aria-hidden="true">{k === 0 ? "A" : "B"}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {criteria.map((c) => (
              <tr key={c.id}>
                <th scope="row" className="text-left font-normal text-white/85">
                  {c.label}
                </th>
                {options.map((o, k) => (
                  <td key={o.id}>
                    <span className="flex items-center gap-2">
                      <span className={`pg-mini ${TONES[k]}`} aria-hidden="true">
                        <i style={{ width: `${o.ratings[c.id] * 20}%` }} />
                      </span>
                      <span className="mono text-mist">{o.ratings[c.id]}/5</span>
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {options.map((o, k) => (
            <div key={o.id} className="pg-note">
              <p className="flex items-center gap-2 text-[0.86rem] font-semibold text-white">
                <span className={`pg-swatch ${TONES[k]}`} aria-hidden="true" />
                {o.label}
              </p>
              <p className="mt-2 text-[0.8rem] leading-snug text-white/80">
                <span className="pg-t-ok">Strength · </span>
                {o.strengths}
              </p>
              <p className="mt-1.5 text-[0.8rem] leading-snug text-white/80">
                <span className="pg-t-warn">Tradeoff · </span>
                {o.tradeoffs}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
