import Image from "next/image";
import { enterpriseAi } from "@/content/home";
import { EnterpriseStack } from "./EnterpriseStack";

export function EnterpriseAI() {
  return (
    <section id="enterprise-ai" aria-labelledby="eai-title" className="theme-ink grain section overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(50% 50% at 25% 50%, rgba(44,82,190,0.28), transparent 70%)" }}
      />
      <div className="shell relative">
        <div className="mb-[var(--head-gap)] grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow mb-6 text-white/60">Enterprise AI</p>
            <h2 id="eai-title" className="h2">
              {enterpriseAi.title}
            </h2>
          </div>
          <p className="lede self-end lg:col-span-5" data-reveal>
            {enterpriseAi.sub}
          </p>
        </div>

        <EnterpriseStack layers={enterpriseAi.layers} />

        <ul
          aria-label="Technology partners"
          className="mt-[var(--block-gap)] flex flex-wrap items-center justify-center gap-x-12 gap-y-8 border-t border-white/10 pt-10 lg:justify-between"
          data-reveal
        >
          {enterpriseAi.strip.map((p) => (
            <li key={p.name} className="flex items-center gap-2.5 text-white/70">
              <Image
                src={p.src}
                alt={p.alt ?? p.name}
                width={p.w}
                height={p.h}
                className={`w-auto ${p.badge ? "h-11" : `logo-mono-light ${p.label ? "h-6" : "h-8"}`}`}
              />
              {p.label && <span className="text-sm font-medium">{p.label}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
