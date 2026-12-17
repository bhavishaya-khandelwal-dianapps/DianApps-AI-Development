"use client";

import type { Layer } from "@/content/ai/ecosystem";
import { techById } from "@/content/ai/ecosystem";
import { Chevron } from "@/components/ui/icons";
import { TechGlyph } from "./TechGlyph";

type Props = {
  layer: Layer;
  open: boolean;
  onToggle: () => void;
  shown: string | null;
  pinned: string | null;
  related: Set<string>;
  traced: string | null;
  onHover: (id: string | null) => void;
  onPin: (id: string) => void;
  registerTile: (id: string, el: HTMLButtonElement | null) => void;
};

/** One band of the architecture: header button (expands details) + technology tiles. */
export function LayerSlab({ layer, open, onToggle, shown, pinned, related, traced, onHover, onPin, registerTile }: Props) {
  const panelId = `eco-${layer.id}-details`;
  const shownHere = shown ? layer.techs.find((t) => t.id === shown) : undefined;
  const dimmed = Boolean(shown || traced);

  return (
    <li className="eco-slab" data-open={open || undefined} data-layer={layer.id}>
      <div className="eco-slab-row">
        <button
          type="button"
          className="eco-slab-head"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="eco-ldot" aria-hidden="true" />
          <span className="ai-kbd text-mist">{layer.index}</span>
          <span className="flex min-w-0 flex-col items-start text-left">
            <span className="text-[1.05rem] font-semibold leading-tight text-white">{layer.name}</span>
            <span className="mt-1 text-[0.82rem] leading-snug text-mist">{layer.short}</span>
          </span>
          <Chevron className="eco-chev ml-auto shrink-0 text-mist" size={12} />
        </button>

        <ul className="eco-tiles" aria-label={`${layer.name} technologies`}>
          {layer.techs.map((t) => {
            const state =
              traced === t.id
                ? "trace"
                : shown === t.id
                  ? "active"
                  : related.has(t.id)
                    ? "related"
                    : dimmed
                      ? "dim"
                      : undefined;
            return (
              <li key={t.id}>
                <button
                  type="button"
                  ref={(el) => registerTile(t.id, el)}
                  className="eco-tile"
                  data-state={state}
                  data-text-only={t.mark ? undefined : true}
                  aria-pressed={pinned === t.id}
                  aria-describedby={`eco-p-${t.id}`}
                  onMouseEnter={() => onHover(t.id)}
                  onMouseLeave={() => onHover(null)}
                  onFocus={() => onHover(t.id)}
                  onBlur={() => onHover(null)}
                  onClick={() => onPin(t.id)}
                >
                  <TechGlyph mark={t.mark} />
                  <span>{t.name}</span>
                </button>
                <span id={`eco-p-${t.id}`} hidden>
                  {t.purpose}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Small screens: the purpose of the selected technology appears inside its own layer */}
      {shownHere ? (
        <p className="eco-inline ai-enter lg:hidden">
          <strong className="text-white">{shownHere.name}.</strong> {shownHere.purpose}
          {related.size ? (
            <span className="mt-1 block text-[0.78rem] text-mist">
              Connects with {[...related].map((id) => techById[id]?.name).filter(Boolean).join(", ")}
            </span>
          ) : null}
        </p>
      ) : null}

      <div id={panelId} className="eco-details" inert={!open} role="region" aria-label={`${layer.name} layer details`}>
        <div className="min-h-0 overflow-hidden">
          <div className="eco-details-inner">
            <div>
              <p className="ai-kbd mb-2 text-cyan">What this layer does</p>
              <p className="text-[0.92rem] leading-relaxed text-white/85">{layer.does}</p>
            </div>
            <div>
              <p className="ai-kbd mb-2 text-cyan">Decisions made here</p>
              <ul className="space-y-1.5 text-[0.9rem] text-white/85">
                {layer.decisions.map((d) => (
                  <li key={d} className="flex gap-2">
                    <span aria-hidden="true" className="mt-[0.55em] h-1 w-1 shrink-0 bg-cyan" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
