import Image from "next/image";
import type { TechMark } from "@/content/ai/ecosystem";

/** Renders a real technology mark (simple-icons path or partner SVG). Without one, renders nothing. */
export function TechGlyph({ mark, size = 18 }: { mark?: TechMark; size?: number }) {
  if (!mark) return null;
  if (mark.kind === "img")
    return <Image src={mark.src} alt="" width={size} height={size} className="eco-glyph h-[1.1em] w-auto" />;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className="eco-glyph" fill="currentColor">
      <path d={mark.d} />
    </svg>
  );
}
