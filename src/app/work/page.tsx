import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { caseStudies, workCta, workIntro } from "@/content/home";
import { PageHeader } from "@/components/layout/PageHeader";
import { ArrowRight } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Work",
  description: workCta.text,
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Home", href: "/" }, { label: "Work" }]} eyebrow="Selected work" title={workIntro.title} lede={workIntro.sub} />
      <section className="theme-paper section" aria-label="Case studies">
        <ul className="shell grid gap-6 md:grid-cols-3">
          {caseStudies.map((c) => (
            <li key={c.slug}>
              <Link href={`/work/${c.slug}`} className="group block overflow-hidden rounded-[22px] bg-white">
                <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                  <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-105" />
                </div>
                <div className="p-7">
                  <h2 className="text-3xl font-semibold tracking-[-0.03em]">{c.name}</h2>
                  <p className="mt-1 text-muted">{c.subtitle}</p>
                  <p className="link-arrow mt-6">
                    View {c.name} Case Study <ArrowRight size={14} />
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
