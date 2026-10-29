import Image from "next/image";
import Link from "next/link";
import { caseStudies, workCta, workIntro } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/icons";
import { CaseStack } from "./CaseStack";
import { CaseIntro } from "./CaseIntro";

const FRAME = 16 / 10; // shared frame ratio for every case image

export function CaseStudies() {
  return (
    <section id="work" aria-labelledby="work-title" className="theme-ink grain section">
      <CaseIntro eyebrow="Selected work · 03" title={workIntro.title} sub={workIntro.sub} />
      <div className="shell mt-[clamp(8px,2vw,32px)]">
        <CaseStack>
          {caseStudies.map((c, i) => (
            <article
              key={c.slug}
              data-case
              aria-labelledby={`case-${c.slug}`}
              className="lg:sticky lg:top-[calc(var(--nav-h)+20px)] lg:flex lg:min-h-[min(calc(100svh-var(--nav-h)-40px),820px)] lg:pb-6"
            >
              <div
                data-case-inner
                className="relative grid w-full origin-top gap-8 overflow-hidden rounded-[28px] border border-white/10 bg-ink-2 p-6 sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-12"
                style={{ "--accent": c.accent } as React.CSSProperties}
              >
                <div aria-hidden="true" data-case-shade className="pointer-events-none absolute inset-0 z-10 bg-ink opacity-0" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full opacity-25 blur-[90px]"
                  style={{ background: c.accent }}
                />
                <div className="relative flex flex-col lg:col-span-5">
                  <p className="mono text-[11px] uppercase tracking-[0.16em] text-white/50">
                    {String(i + 1).padStart(2, "0")} / {String(caseStudies.length).padStart(2, "0")}
                    {c.meta && <span className="ml-3 text-white/55">· {c.meta}</span>}
                  </p>
                  <h3 id={`case-${c.slug}`} className="mt-5 text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.04em]">
                    {c.name}
                  </h3>
                  <p className="mt-3 font-medium" style={{ color: c.accent === "#4F5BFF" ? "#8E96FF" : c.accent }}>
                    {c.subtitle}
                  </p>

                  <dl className="mt-8 grid gap-6 text-[0.95rem] leading-relaxed sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    <div>
                      <dt className="eyebrow mb-2 text-white/50">The Challenge</dt>
                      <dd className="text-white/72">{c.challenge}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow mb-2 text-white/50">The Solution</dt>
                      <dd className="text-white/72">{c.solution}</dd>
                    </div>
                  </dl>

                  <div className="mt-auto pt-8">
                    <p className="eyebrow mb-4 text-white/50">The Result</p>
                    <ul className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/12 pt-5 sm:grid-cols-3">
                      {c.results.map((r) => (
                        <li key={r.label}>
                          <p className="text-[clamp(1.75rem,2.6vw,2.4rem)] font-semibold leading-none tracking-[-0.03em]">{r.value}</p>
                          <p className="mt-2 text-sm text-white/60">{r.label}</p>
                        </li>
                      ))}
                    </ul>
                    <Link href={`/work/${c.slug}`} className="link-arrow mt-8 text-white">
                      View {c.name} Case Study
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>

                <div className="relative order-first flex items-center justify-center [perspective:1400px] lg:order-none lg:col-span-7">
                  <div
                    data-tilt
                    className="relative w-full max-w-full overflow-hidden rounded-[18px] border border-white/10 bg-ink shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)] [transform:rotateY(-6deg)_rotateX(4deg)] [transform-style:preserve-3d] lg:max-h-full"
                    style={{ width: `min(100%, calc((100svh - var(--nav-h) - 220px) * ${FRAME}))` }}
                  >
                    <div className="flex h-8 items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-4" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-white/20" />
                      <span className="h-2 w-2 rounded-full bg-white/20" />
                      <span className="h-2 w-2 rounded-full bg-white/20" />
                    </div>
                    {/* Every case uses the same frame; the whole image fits inside it
                        (nothing cropped) on a background matching its edges */}
                    <div className="relative w-full" style={{ aspectRatio: FRAME, background: c.image.bg ?? "#000" }}>
                      <div
                        className="absolute inset-0 m-auto max-h-full max-w-full overflow-hidden"
                        style={{
                          aspectRatio: `${c.image.w} / ${c.image.h}`,
                          [c.image.w / c.image.h >= FRAME ? "width" : "height"]: "100%",
                          borderRadius: c.image.r,
                        }}
                      >
                        <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </CaseStack>

        <aside aria-labelledby="work-cta" className="mt-[var(--block-gap)] grid gap-10 border-t border-white/12 pt-12 lg:grid-cols-12" data-reveal>
          <h3 id="work-cta" className="h3 !text-[clamp(1.75rem,3vw,2.75rem)] lg:col-span-6">
            {workCta.title}
          </h3>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="lede">{workCta.text}</p>
            <ButtonLink href="/work" className="mt-8">
              {workCta.button}
            </ButtonLink>
          </div>
        </aside>
      </div>
    </section>
  );
}
