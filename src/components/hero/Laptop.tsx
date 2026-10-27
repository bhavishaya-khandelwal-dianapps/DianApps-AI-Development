/**
 * CSS 3D laptop: a base (deck + keyboard + trackpad) and a lid hinged on its
 * bottom edge. Pose is driven entirely by CSS variables on an ancestor:
 *   --lid   lid angle (-90deg closed → ~14deg open, leaning back)
 *   --lx/--ly/--ls  position + scale, --cx/--cy/--cz  camera rotation
 *          (negative --cx looks down onto the deck)
 *   --power screen brightness (0 off → 1 on)
 * The display is plain DOM, so screen content stays crisp and clipped.
 */

import { LogoMark } from "@/components/ui/Logo";

const KEY_ROWS = [14, 14, 13, 12, 11];

export function Laptop({ children }: { children: React.ReactNode }) {
  return (
    <div className="lt-body">
      {/* Base */}
      <div className="lt-base">
        <div className="lt-shadow" />
        <div className="lt-deck">
          <div className="lt-keys">
            {KEY_ROWS.map((n, r) => (
              <div key={r} className="lt-key-row">
                {Array.from({ length: n }, (_, k) => (
                  <span key={k} className={`lt-key ${(r === 2 && k === 12) || (r === 3 && k === 11) ? "lt-key-wide" : ""}`} />
                ))}
              </div>
            ))}
            <div className="lt-key-row">
              <span className="lt-key" />
              <span className="lt-key" />
              <span className="lt-key" />
              <span className="lt-key lt-key-space" />
              <span className="lt-key" />
              <span className="lt-key" />
              <span className="lt-key" />
            </div>
          </div>
          <div className="lt-pad" />
        </div>
        <div className="lt-edge lt-edge-front" />
        <div className="lt-edge lt-edge-left" />
        <div className="lt-edge lt-edge-right" />
      </div>

      {/* Lid */}
      <div className="lt-lid">
        <div className="lt-lid-front">
          <span className="lt-cam" />
          <div className="lt-display">
            <div className="lt-screens">{children}</div>
            <div className="lt-off" />
            <div className="lt-glare" />
          </div>
          <span className="lt-brand">
            <LogoMark />
            DianApps
          </span>
        </div>
        <div className="lt-lid-back">
          <LogoMark className="lt-mark" />
        </div>
      </div>
    </div>
  );
}
