import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/content/home";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/icons";

// Every slug is prerendered via generateStaticParams, so blocking on params is fine.
export const instant = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return {};
  return { title: `${c.name} — ${c.subtitle}`, description: c.solution, alternates: { canonical: `/work/${c.slug}` } };
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = caseStudies.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const c = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Work", href: "/work" }, { label: c.name }]}
        eyebrow={c.subtitle}
        title={c.name}
        lede={c.meta ? `Client location: ${c.meta}` : undefined}
      />
      <section className="theme-paper section" aria-label={`${c.name} case study`}>
        <div className="shell">
          <div className="relative mb-20 aspect-[16/8] overflow-hidden rounded-[24px] bg-ink">
            <Image src={c.image.src} alt={c.image.alt} fill sizes="100vw" className="object-cover" priority />
          </div>
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-7">
              <div>
                <h2 className="eyebrow mb-4 text-muted">The Challenge</h2>
                <p className="text-[clamp(1.25rem,2vw,1.6rem)] leading-snug tracking-[-0.01em]">{c.challenge}</p>
              </div>
              <div>
                <h2 className="eyebrow mb-4 text-muted">The Solution</h2>
                <p className="text-[clamp(1.25rem,2vw,1.6rem)] leading-snug tracking-[-0.01em]">{c.solution}</p>
              </div>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <h2 className="eyebrow mb-4 text-muted">The Result</h2>
              <ul className="border-t border-[var(--rule)]">
                {c.results.map((r) => (
                  <li key={r.label} className="border-b border-[var(--rule)] py-6">
                    <p className="text-5xl font-semibold tracking-[-0.04em]">{r.value}</p>
                    <p className="mt-2 text-muted">{r.label}</p>
                  </li>
                ))}
              </ul>
              <ButtonLink href="/#contact" className="mt-10">
                Talk to Our AI Engineers
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
      <section className="theme-ink section !py-20">
        <div className="shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="eyebrow text-white/55">Next case study</p>
          <Link href={`/work/${next.slug}`} className="link-arrow text-[clamp(1.6rem,3vw,2.6rem)] font-semibold tracking-[-0.03em]">
            {next.name}
            <ArrowRight size={22} />
          </Link>
        </div>
      </section>
    </>
  );
}
