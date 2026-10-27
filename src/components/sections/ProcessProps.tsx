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

// Positions keep clear of the title band and the cards' diagonal path.
export const TILES: Tile[] = [
  { name: "Figma", logo: si(siFigma), x: 7, y: 30, size: 78, z: -60, tilt: 24, drift: -18, bob: 0 },
  { name: "React", logo: si(siReact), x: 16, y: 62, size: 88, z: -40, tilt: -28, drift: -26, bob: 1.1 },
  { name: "Swift", logo: si(siSwift), x: 6, y: 86, size: 66, z: -180, tilt: 20, drift: -34, bob: 2.3 },
  { name: "PostgreSQL", logo: si(siPostgresql), x: 30, y: 88, size: 70, z: -120, tilt: -22, drift: -40, bob: 0.6 },
  { name: "Next.js", logo: si(siNextdotjs), x: 17, y: 14, size: 64, z: -220, tilt: 18, drift: 22, bob: 1.7 },
  { name: "Claude", logo: si(siClaude), x: 84, y: 16, size: 74, z: -80, tilt: -24, drift: 20, bob: 0.3 },
  { name: "Node.js", logo: si(siNodedotjs), x: 70, y: 34, size: 66, z: -200, tilt: 22, drift: 16, bob: 2.6 },
  { name: "AWS", logo: { kind: "img", src: "/assets/partners/aws.svg" }, x: 94, y: 40, size: 84, z: -50, tilt: -20, drift: -14, bob: 1.4 },
  { name: "Kotlin", logo: si(siKotlin), x: 58, y: 16, size: 56, z: -260, tilt: 26, drift: 26, bob: 0.9 },
  { name: "OpenAI", logo: { kind: "img", src: "/assets/partners/openai.svg" }, x: 92, y: 64, size: 70, z: -140, tilt: 22, drift: -24, bob: 2.0 },
  { name: "Docker", logo: si(siDocker), x: 44, y: 70, size: 62, z: -240, tilt: -18, drift: -30, bob: 0.4 },
  { name: "Kubernetes", logo: si(siKubernetes), x: 97, y: 88, size: 60, z: -200, tilt: 18, drift: -36, bob: 1.9 },
  { name: "Flutter", logo: si(siFlutter), x: 4, y: 52, size: 58, z: -260, tilt: -20, drift: -22, bob: 2.8 },
  { name: "Salesforce", logo: { kind: "img", src: "/assets/partners/salesforce.svg" }, x: 31, y: 40, size: 60, z: -280, tilt: 16, drift: -12, bob: 1.2 },
  { name: "Python", logo: si(siPython), x: 76, y: 62, size: 58, z: -300, tilt: -16, drift: -20, bob: 2.4 },
  { name: "TypeScript", logo: si(siTypescript), x: 62, y: 92, size: 58, z: -160, tilt: 20, drift: -38, bob: 0.8 },
];

function LogoMark({ logo, name }: { logo: Logo; name: string }) {
  if (logo.kind === "img") {
    // eslint-disable-next-line @next/next/no-img-element -- tiny decorative SVGs
    return <img src={logo.src} alt="" className="h-[52%] w-[52%] object-contain" draggable={false} data-name={name} />;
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
        const far = t.z <= -200;
        return (
          <div
            key={t.name}
            className="absolute will-change-transform"
            style={{
              left: `${t.x}%`,
              top: `${t.y}%`,
              width: t.size,
              height: t.size,
              transform: `translate3d(-50%, calc(-50% + var(--p, 0) * ${t.drift}vh), ${t.z}px) scale(var(--fit, 1)) rotateY(calc((var(--p, 0) - 0.5) * ${t.tilt * 2}deg)) rotateX(calc((var(--p, 0) - 0.5) * ${-t.tilt}deg))`,
              opacity: far ? 0.55 : 0.95,
              filter: far ? "blur(1.2px)" : undefined,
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
