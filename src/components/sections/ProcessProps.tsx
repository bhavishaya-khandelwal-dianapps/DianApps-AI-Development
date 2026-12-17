import { asset } from "@/lib/asset";
import {
  siClaude,
  siDocker,
  siFigma,
  siFlutter,
  siKotlin,
  siKubernetes,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siSwift,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

/**
 * Floating tech-stack tiles behind the process cards: the tools DianApps
 * builds with, rendered as clean app-icon tiles. Each sits at its own depth
 * and is driven by `--p` (scroll progress) for drift and a gentle tilt.
 */

type Logo = { kind: "si"; icon: SimpleIcon } | { kind: "img"; src: string };

type Tile = {
  name: string;
  logo: Logo;
  x: number; // % of stage
  y: number; // % of stage
  size: number; // px
  z: number; // depth, always behind the active card
  tilt: number; // max Y tilt in degrees across the scroll
  drift: number; // vertical drift in vh across the scroll
  bob: number; // idle float delay (s)
};

const si = (icon: SimpleIcon): Logo => ({ kind: "si", icon });

// Scattered over the whole stage (clear of the headline). The conveyor hides
// any tile a card is currently covering, so tiles only show in empty space.
export const TILES: Tile[] = [
  { name: "Figma", logo: si(siFigma), x: 7, y: 30, size: 76, z: -20, tilt: 24, drift: -3, bob: 0 },
  { name: "Next.js", logo: si(siNextdotjs), x: 18, y: 15, size: 60, z: -60, tilt: 18, drift: 3, bob: 1.7 },
  { name: "Flutter", logo: si(siFlutter), x: 4, y: 54, size: 58, z: -60, tilt: -20, drift: -2, bob: 2.8 },
  { name: "React", logo: si(siReact), x: 16, y: 66, size: 82, z: -20, tilt: -26, drift: -3, bob: 1.1 },
  { name: "Swift", logo: si(siSwift), x: 7, y: 86, size: 64, z: -40, tilt: 20, drift: -3, bob: 2.3 },
  { name: "Salesforce", logo: { kind: "img", src: "/assets/partners/salesforce.svg" }, x: 30, y: 42, size: 60, z: -80, tilt: 16, drift: -2, bob: 1.2 },
  { name: "PostgreSQL", logo: si(siPostgresql), x: 30, y: 88, size: 66, z: -40, tilt: -22, drift: -3, bob: 0.6 },
  { name: "Docker", logo: si(siDocker), x: 45, y: 74, size: 62, z: -60, tilt: -18, drift: -3, bob: 0.4 },
  { name: "Kotlin", logo: si(siKotlin), x: 58, y: 42, size: 56, z: -80, tilt: 24, drift: 2, bob: 0.9 },
  { name: "TypeScript", logo: si(siTypescript), x: 62, y: 92, size: 58, z: -40, tilt: 20, drift: -3, bob: 0.8 },
  { name: "Node.js", logo: si(siNodedotjs), x: 72, y: 36, size: 64, z: -60, tilt: 22, drift: 2, bob: 2.6 },
  { name: "Python", logo: si(siPython), x: 77, y: 62, size: 60, z: -60, tilt: -16, drift: -2, bob: 2.4 },
  { name: "Claude", logo: si(siClaude), x: 83, y: 17, size: 74, z: -20, tilt: -24, drift: 3, bob: 0.3 },
  { name: "AWS", logo: { kind: "img", src: "/assets/partners/aws.svg" }, x: 94, y: 36, size: 80, z: -20, tilt: -20, drift: -2, bob: 1.4 },
  { name: "OpenAI", logo: { kind: "img", src: "/assets/partners/openai.svg" }, x: 92, y: 64, size: 68, z: -40, tilt: 22, drift: -3, bob: 2.0 },
  { name: "Kubernetes", logo: si(siKubernetes), x: 95, y: 88, size: 60, z: -60, tilt: 18, drift: -3, bob: 1.9 },
];

function LogoMark({ logo, name }: { logo: Logo; name: string }) {
  if (logo.kind === "img") {
    // eslint-disable-next-line @next/next/no-img-element -- tiny decorative SVGs
    return <img src={asset(logo.src)} alt="" className="h-[52%] w-[52%] object-contain" draggable={false} data-name={name} />;
  }
  return (
    <svg viewBox="0 0 24 24" className="h-[50%] w-[50%]" fill={`#${logo.icon.hex}`} aria-hidden="true">
      <path d={logo.icon.path} />
    </svg>
  );
}

export function ProcessProps() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]">
      {TILES.map((t) => {
        const far = t.z <= -100;
        return (
          <div
            key={t.name}
            data-tile
            className="absolute will-change-transform"
            style={{
              left: `${t.x}%`,
              top: `${t.y}%`,
              width: t.size,
              height: t.size,
              transform: `translate3d(-50%, calc(-50% + var(--p, 0) * ${t.drift}vh), ${t.z}px) scale(var(--fit, 1)) rotateY(calc((var(--p, 0) - 0.5) * ${t.tilt * 2}deg)) rotateX(calc((var(--p, 0) - 0.5) * ${-t.tilt}deg))`,
              opacity: far ? 0.22 : 0.32,
              filter: far ? "blur(0.6px)" : undefined,
            }}
          >
            <div className="tech-tile motion-safe:animate-[tile-bob_6s_ease-in-out_infinite]" style={{ animationDelay: `-${t.bob}s` }}>
              <LogoMark logo={t.logo} name={t.name} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
