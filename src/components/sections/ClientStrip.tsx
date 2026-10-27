import Image from "next/image";
import { hero } from "@/content/home";

function Row({ logos, hidden = false }: { logos: typeof hero.clients; hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-16 pr-16 animate-[marquee_38s_linear_infinite] group-hover/strip:[animation-play-state:paused] motion-reduce:animate-none">
      {logos.map((c) => (
        <li key={c.name} className="flex h-10 items-center">
          <Image
            src={c.src}
            alt={hidden ? "" : c.name}
            width={c.w}
            height={c.h}
            sizes="160px"
            className="logo-mono-light w-auto object-contain transition-opacity duration-300 hover:!opacity-100"
            style={{ height: c.oh }}
          />
        </li>
      ))}
    </ul>
  );
}

/** "Trusted by" strip: count on the left, an endless logo marquee on the right. */
export function ClientStrip() {
  const [count, ...rest] = hero.trustLabel.replace("Trusted By ", "").split(" ");
  const logos = hero.clients;

  return (
    <div className="mt-12 grid items-center gap-8 border-t border-white/12 pt-8 lg:grid-cols-12 xl:mt-10">
      <p className="flex items-baseline gap-4 lg:col-span-3">
        <span className="text-[clamp(2.4rem,3.4vw,3.25rem)] font-semibold leading-none tracking-[-0.04em] text-white">{count}</span>
        <span className="mono max-w-[11rem] text-[11px] uppercase leading-relaxed tracking-[0.16em] text-white/60">
          Trusted by {rest.join(" ")}
        </span>
      </p>

      {/* Animated strip */}
      <div className="group/strip relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] motion-reduce:hidden lg:col-span-9">
        <Row logos={logos} />
        <Row logos={logos} hidden />
      </div>

      {/* Reduced motion: static, evenly spaced */}
      <ul className="hidden grid-cols-2 items-center gap-x-10 gap-y-6 motion-reduce:grid sm:grid-cols-4 lg:col-span-9">
        {logos.map((c) => (
          <li key={c.name} className="flex h-10 items-center">
            <Image src={c.src} alt={c.name} width={c.w} height={c.h} sizes="160px" className="logo-mono-light w-auto object-contain" style={{ height: c.oh }} />
          </li>
        ))}
      </ul>
    </div>
  );
}
