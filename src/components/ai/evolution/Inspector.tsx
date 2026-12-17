import { foundation, kindLabel, type ArchNode, type Track } from "@/content/ai/evolution";
import { ArrowRight } from "@/components/ui/icons";
import { highlight } from "./highlight";

type Props = {
  id: string;
  track: Track;
  node: ArchNode;
  index: number;
  announce: boolean;
  onStep: (dir: 1 | -1) => void;
  className?: string;
  style?: React.CSSProperties;
};

const nameOf = (id: string) => foundation.items.find((f) => f.id === id)?.name ?? id;

/** Detail panel for the selected stage: what it does, what it is built on, and a short code sample. */
export function Inspector({ id, track, node, index, announce, onStep, className = "", style }: Props) {
  return (
    <aside id={id} className={`theme-ink-2 ev-inspector ${className}`} style={style} aria-label="Stage details">
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 md:px-6">
        <p className="ai-kbd truncate text-mist">
          {track.id === "ai" ? "AI engineering" : "Traditional"} · {String(index + 1).padStart(2, "0")}/
          {String(track.nodes.length).padStart(2, "0")}
        </p>
        <span className="ai-chip !min-h-[26px] shrink-0 !text-[0.72rem] text-white/80">
          <span className="ev-kind-dot" data-kind={node.kind} aria-hidden="true" />
          {kindLabel[node.kind]}
        </span>
      </div>

      <div className="px-5 pb-5 pt-6 md:px-6">
        <div aria-live={announce ? "polite" : "off"} aria-atomic="true">
          <h3 key={node.id} className="ai-enter text-[1.4rem] font-semibold leading-tight tracking-[-0.02em] text-white">
            {node.label}: <span className="text-blue-300">{node.title}</span>
          </h3>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-mist">{node.body}</p>
        </div>

        <p className="ai-kbd mt-5 text-mist/80">Built on</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {node.uses.map((u) => (
            <li key={u} className="ai-chip text-white/85">
              {nameOf(u)}
            </li>
          ))}
        </ul>
      </div>

      <figure className="ev-code mx-3 mb-3 md:mx-4 md:mb-4">
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-2.5">
          <span className="mono truncate text-[0.74rem] text-white/75">{node.file}</span>
          <span className="ai-kbd shrink-0 !text-[0.62rem] text-mist/70">TypeScript</span>
        </div>
        <pre key={node.id} className="ai-code overflow-x-auto px-0 py-3 text-white/90">
          <code>
            {node.code.map((line, i) => (
              <span key={i} className="ev-ln" style={{ animationDelay: `${i * 45}ms` }}>
                <span className="ev-ln__n" aria-hidden="true">
                  {i + 1}
                </span>
                <span>{highlight(line)}</span>
              </span>
            ))}
          </code>
        </pre>
        <figcaption className="border-t border-white/[0.07] px-4 py-2 text-[0.72rem] text-mist/70">
          Illustrative code. Clients such as <span className="mono">model</span> and{" "}
          <span className="mono">vectorStore</span> are placeholders.
        </figcaption>
      </figure>

      <div className="flex items-center justify-between gap-3 px-5 pb-5 md:px-6">
        <button type="button" className="ev-step-btn" onClick={() => onStep(-1)} aria-label="Previous stage">
          <ArrowRight className="rotate-180" />
        </button>
        <p className="text-center text-[0.8rem] text-mist">Select a stage, or step through both systems</p>
        <button type="button" className="ev-step-btn" onClick={() => onStep(1)} aria-label="Next stage">
          <ArrowRight />
        </button>
      </div>
    </aside>
  );
}
