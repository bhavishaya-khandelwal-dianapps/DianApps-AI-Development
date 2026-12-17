import type { NodeKind } from "@/content/ai/playground";

/** Generic line glyphs for workflow node types (UI icons, not product logos). */
const paths: Record<NodeKind, React.ReactNode> = {
  input: (
    <>
      <path d="M3 10h9M8.5 6.5 12 10l-3.5 3.5" />
      <path d="M12 3.5h4.5v13H12" />
    </>
  ),
  database: (
    <>
      <ellipse cx="10" cy="5" rx="6" ry="2.2" />
      <path d="M4 5v10c0 1.2 2.7 2.2 6 2.2s6-1 6-2.2V5M4 10c0 1.2 2.7 2.2 6 2.2s6-1 6-2.2" />
    </>
  ),
  embedding: (
    <>
      <circle cx="5" cy="5" r="1.3" />
      <circle cx="10" cy="5" r="1.3" />
      <circle cx="15" cy="5" r="1.3" />
      <circle cx="5" cy="10" r="1.3" />
      <circle cx="10" cy="10" r="1.3" />
      <circle cx="15" cy="10" r="1.3" />
      <circle cx="5" cy="15" r="1.3" />
      <circle cx="10" cy="15" r="1.3" />
      <circle cx="15" cy="15" r="1.3" />
    </>
  ),
  vector: (
    <>
      <circle cx="8.5" cy="8.5" r="5" />
      <path d="m12.2 12.2 4.3 4.3M6.5 8.5h4M8.5 6.5v4" />
    </>
  ),
  llm: (
    <>
      <path d="M3.5 4.5h13v9h-7l-3.5 3v-3H3.5z" />
      <path d="M6.5 8h7M6.5 10.5h4.5" />
    </>
  ),
  agent: (
    <>
      <circle cx="10" cy="4.5" r="2" />
      <circle cx="4.5" cy="15" r="2" />
      <circle cx="15.5" cy="15" r="2" />
      <path d="M9 6.3 5.5 13.2M11 6.3l3.5 6.9M6.5 15h7" />
    </>
  ),
  approval: (
    <>
      <path d="M10 2.8 4 5v4.6c0 3.6 2.6 6.4 6 7.6 3.4-1.2 6-4 6-7.6V5z" />
      <path d="m7.2 10 2 2 3.8-4" />
    </>
  ),
  output: (
    <>
      <path d="M8 10h9M13.5 6.5 17 10l-3.5 3.5" />
      <path d="M8 3.5H3.5v13H8" />
    </>
  ),
};

export function NodeIcon({ kind, size = 18 }: { kind: NodeKind; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[kind]}
    </svg>
  );
}
