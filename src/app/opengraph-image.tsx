import { ImageResponse } from "next/og";
import { MARK_D_PATH } from "@/components/ui/Logo";

export const alt = "DianApps — AI-Native Apps And Platforms for Next-Gen Agentic Ecosystems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#060816", color: "white", padding: 72, flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34, fontWeight: 600 }}>
          <svg width="44" height="53" viewBox="0 0 30 36">
            <path d={MARK_D_PATH} fill="#ffffff" />
            <rect x="25.5" y="20.25" width="4.5" height="4.5" fill="#F06F15" />
          </svg>
          DianApps
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 22, letterSpacing: 4, color: "#a9afc9", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 14, height: 14, background: "#F06F15" }} />
            AI-First Digital Product Engineering Partner
          </div>
          <div style={{ fontSize: 76, lineHeight: 1.02, letterSpacing: -3, marginTop: 24, fontWeight: 600, maxWidth: 980 }}>
            AI-Native Apps And Platforms for Next-Gen Agentic Ecosystems
          </div>
        </div>
      </div>
    ),
    size,
  );
}
