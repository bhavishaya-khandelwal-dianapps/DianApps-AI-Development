import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Plus } from "@/components/ui/icons";
import { industries, offices, services } from "@/content/home";
import { itemHref, sitemapGroups } from "@/content/sitemap";

export function SiteFooter() {
  return (
    <footer className="theme-ink relative border-t border-white/10 pt-20 pb-10" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Site footer
      </h2>
      <div className="shell">
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="muted mt-5 max-w-sm text-[0.95rem] leading-relaxed">
              AI-First Digital Product Engineering Partner.
            </p>
          </div>
          <nav aria-label="Services" className="lg:col-span-3">
            <p className="eyebrow mb-5 text-white/55">Services</p>
            <ul className="space-y-2.5 text-[0.95rem]">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-white/75 hover:text-white">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Industries" className="lg:col-span-3">
            <p className="eyebrow mb-5 text-white/55">Industries</p>
            <ul className="grid grid-cols-1 gap-2.5 text-[0.95rem] sm:grid-cols-2 lg:grid-cols-1">
              {industries.slice(0, 7).map((s) => (
                <li key={s.slug}>
                  <Link href={`/industries/${s.slug}`} className="text-white/75 hover:text-white">
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#industries" className="text-white hover:text-signal">
                  All 14 industries →
                </Link>
              </li>
            </ul>
          </nav>
          <div className="lg:col-span-2">
            <p className="eyebrow mb-5 text-white/55">Company</p>
            <ul className="space-y-2.5 text-[0.95rem]">
              <li><Link href="/work" className="text-white/75 hover:text-white">Work</Link></li>
              <li><Link href="/#partners" className="text-white/75 hover:text-white">AI Partnerships</Link></li>
              <li><Link href="/#why" className="text-white/75 hover:text-white">Why DianApps</Link></li>
              <li><Link href="/#faq" className="text-white/75 hover:text-white">FAQs</Link></li>
              <li><Link href="/#contact" className="text-white/75 hover:text-white">Contact</Link></li>
            </ul>
          </div>
        </div>

        {/* Expertise sitemap: grouped and collapsible on small screens */}
        <nav aria-label="Expertise" className="grid gap-x-8 border-b border-white/10 py-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-y-12">
          {sitemapGroups.map((g) => (
            <details
              key={g.title}
              className={`acc footer-group group border-b border-white/10 sm:border-0 ${g.items.length > 12 ? "lg:col-span-2" : ""}`}
            >
              <summary className="flex items-center justify-between py-4 sm:py-0 sm:pb-4">
                <span className="eyebrow text-white/60">{g.title}</span>
                <Plus className="text-white/60 transition-transform group-open:rotate-45 sm:hidden" size={14} />
              </summary>
              <ul className={`space-y-2 pb-5 text-[0.88rem] ${g.items.length > 12 ? "lg:columns-2 lg:gap-8 [&>li]:break-inside-avoid" : ""}`}>
                {g.items.map((it) => (
                  <li key={it}>
                    <Link href={itemHref(g, it)} className="text-white/55 hover:text-white">
                      {it}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </nav>

        <div className="grid gap-8 py-10 lg:grid-cols-12">
          <p className="eyebrow text-white/55 lg:col-span-3">Where we work</p>
          <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-6">
            {offices.map((o) => (
              <li key={o.city}>
                <p className="font-semibold">{o.city}</p>
                <p className="muted text-sm">{o.region}</p>
                <p className="mono mt-1 text-[10px] uppercase tracking-[0.14em] text-white/55">{o.kind}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© DianApps. All rights reserved.</p>
          <p className="mono text-[11px] uppercase tracking-[0.14em]">
            25+ countries served
          </p>
        </div>
      </div>
    </footer>
  );
}
