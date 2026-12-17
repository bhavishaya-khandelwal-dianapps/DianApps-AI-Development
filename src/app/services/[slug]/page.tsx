import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/content/home";
import { sitemapGroups, slugify } from "@/content/sitemap";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/icons";

// Every slug is prerendered via generateStaticParams, so blocking on params is fine.
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: s.name, description: s.description, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const index = services.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const s = services[index];
  const groups = sitemapGroups.filter((g) => g.service === s.slug);
  const next = services[(index + 1) % services.length];

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/#services" }, { label: s.name }]}
        eyebrow={`Service ${String(index + 1).padStart(2, "0")} / 08`}
        title={s.name}
        lede={s.description}
      >
        <div className="mt-10">
          <ButtonLink href="/#contact">Talk to Our Experts</ButtonLink>
        </div>
      </PageHeader>

      {groups.length > 0 && (
        <section className="theme-paper section" aria-labelledby="expertise-title">
          <div className="shell">
            <h2 id="expertise-title" className="h2 mb-14">
              Expertise
            </h2>
            {groups.map((g) => (
              <div key={g.title} className="mb-14 last:mb-0">
                <p className="eyebrow mb-6 text-muted">{g.title}</p>
                <ul className="grid border-l border-t border-[var(--rule)] sm:grid-cols-2 lg:grid-cols-3">
                  {g.items.map((it) => (
                    <li key={it} id={slugify(it)} className="scroll-mt-32 border-b border-r border-[var(--rule)] p-6 text-lg font-medium target:bg-white">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="theme-ink section !py-20">
        <div className="shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="eyebrow text-white/55">Next service</p>
          <Link href={`/services/${next.slug}`} className="link-arrow text-[clamp(1.6rem,3vw,2.6rem)] font-semibold tracking-[-0.03em]">
            {next.name}
            <ArrowRight size={22} />
          </Link>
        </div>
      </section>
    </>
  );
}
