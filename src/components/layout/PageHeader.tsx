import Link from "next/link";

type Crumb = { label: string; href?: string };

export function PageHeader({
  crumbs,
  eyebrow,
  title,
  lede,
  children,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  lede?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="theme-ink grain relative overflow-hidden pb-20 pt-[calc(var(--nav-h)+72px)] lg:pb-28">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_70%_at_80%_20%,black,transparent)]" />
      <div className="shell relative">
        <nav aria-label="Breadcrumb" className="mono mb-12 text-[11px] uppercase tracking-[0.14em] text-white/50">
          <ol className="flex flex-wrap gap-2">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex gap-2">
                {c.href ? (
                  <Link href={c.href} className="hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white/80">
                    {c.label}
                  </span>
                )}
                {i < crumbs.length - 1 && <span aria-hidden="true">/</span>}
              </li>
            ))}
          </ol>
        </nav>
        <p className="eyebrow mb-6 text-white/60">{eyebrow}</p>
        <h1 className="display max-w-[16ch]">{title}</h1>
        {lede && <p className="lede mt-8 max-w-[44rem]">{lede}</p>}
        {children}
      </div>
    </section>
  );
}
