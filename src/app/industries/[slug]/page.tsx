import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { industries } from "@/content/home";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/Button";

export function generateStaticParams() {
  return industries.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = industries.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: s.name, description: s.description, alternates: { canonical: `/industries/${s.slug}` } };
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const index = industries.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const s = industries[index];

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Industries", href: "/#industries" }, { label: s.name }]}
        eyebrow={`Industry ${String(index + 1).padStart(2, "0")} / ${industries.length}`}
        title={s.heading}
        lede={s.description}
      >
        <div className="mt-10">
          <ButtonLink href="/#contact">Talk to Our AI Engineers</ButtonLink>
        </div>
      </PageHeader>
      <section className="theme-paper section" aria-labelledby="more-title">
        <div className="shell">
          <div className="relative mb-20 aspect-[21/9] overflow-hidden rounded-[24px] bg-navy">
            <Image src={s.image} alt="" fill sizes="100vw" className="object-cover [filter:grayscale(1)_contrast(1.15)]" priority />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(160deg,#1e3a8a,#2c52be_55%,#0c1130)] mix-blend-color" />
          </div>
          <h2 id="more-title" className="eyebrow mb-6 text-muted">
            Other industries
          </h2>
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {industries
              .filter((x) => x.slug !== s.slug)
              .map((x) => (
                <li key={x.slug}>
                  <Link href={`/industries/${x.slug}`} className="block border-t border-[var(--rule)] py-4 font-medium hover:text-blue">
                    {x.name}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>
    </>
  );
}
