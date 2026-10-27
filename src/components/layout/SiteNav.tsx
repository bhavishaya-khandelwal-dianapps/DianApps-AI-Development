"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { ArrowRight, Chevron, Plus } from "@/components/ui/icons";
import { industries, services } from "@/content/home";
import { sitemapGroups, itemHref } from "@/content/sitemap";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

type MenuId = "services" | "industries" | null;

const simpleLinks = [
  { label: "Work", href: "/work" },
  { label: "AI Partnerships", href: "/#partners" },
  { label: "About", href: "/#why" },
];

export function SiteNav() {
  const [open, setOpen] = useState<MenuId>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const baseId = useId();

  // Intro: nav items drop in one after another on first load.
  useEffect(() => {
    const items = navRef.current?.querySelectorAll("[data-nav-in]");
    if (!items?.length || prefersReducedMotion()) return;
    const tw = gsap.fromTo(
      items,
      { opacity: 0, y: -14, filter: "blur(6px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.9, stagger: 0.06, ease: "expo.out", delay: 0.05, clearProps: "filter,transform" },
    );
    return () => {
      tw.kill();
      gsap.set(items, { clearProps: "all" });
      items.forEach((el) => ((el as HTMLElement).style.opacity = "1"));
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close everything on navigation (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    const onDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const hoverOpen = (id: MenuId) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    setOpen(id);
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    closeTimer.current = window.setTimeout(() => setOpen(null), 160);
  };

  const solid = scrolled || open !== null || mobile || pathname !== "/";
  // Over the light home hero (transparent bar) the nav switches to dark ink.
  const onLight = !solid;

  return (
    <header
      ref={navRef}
      data-tone={onLight ? "light" : "dark"}
      className="site-nav fixed inset-x-0 top-0 z-50 transition-colors duration-500"
      onPointerLeave={hoverClose}
    >
      <a href="#main" className="sr-only-focusable btn absolute left-4 top-3 z-[60]">
        Skip to content
      </a>
      <div
        className={`absolute inset-0 -z-10 transition-[background-color,backdrop-filter,border-color] duration-500 border-b ${
          solid
            ? "bg-ink/[0.94] backdrop-blur-xl border-white/10"
            : "bg-transparent border-transparent"
        }`}
      />
      <nav aria-label="Primary" className="shell flex h-[var(--nav-h)] items-center justify-between gap-6">
        <Link href="/" aria-label="DianApps home" className="shrink-0" data-nav-in>
          <Logo tone={onLight ? "dark" : "light"} />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {(["services", "industries"] as const).map((id) => (
            <li key={id} onPointerEnter={hoverOpen(id)} data-nav-in>
              <button
                type="button"
                aria-expanded={open === id}
                aria-controls={`${baseId}-${id}`}
                onClick={() => setOpen(open === id ? null : id)}
                className="flex items-center gap-1.5 rounded-full px-4 py-2 text-[0.95rem] text-[var(--nav-fg-soft)] transition-colors hover:text-[var(--nav-fg)] aria-expanded:text-[var(--nav-fg)]"
              >
                {id === "services" ? "Services" : "Industries"}
                <Chevron className={`transition-transform duration-300 ${open === id ? "rotate-180" : ""}`} />
              </button>
            </li>
          ))}
          {simpleLinks.map((l) => (
            <li key={l.href} onPointerEnter={() => setOpen(null)} data-nav-in>
              <Link
                href={l.href}
                className="rounded-full px-4 py-2 text-[0.95rem] text-[var(--nav-fg-soft)] transition-colors hover:text-[var(--nav-fg)]"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3" data-nav-in>
          <Link href="/#contact" className="btn hidden !min-h-[44px] !text-[0.92rem] sm:inline-flex">
            <span>Contact Us</span>
            <span className="btn-arrow">
              <ArrowRight size={13} />
            </span>
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-[var(--nav-rule)] lg:hidden"
            aria-expanded={mobile}
            aria-controls={`${baseId}-mobile`}
            aria-label={mobile ? "Close menu" : "Open menu"}
            onClick={() => setMobile((m) => !m)}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 top-0 h-[1.5px] w-full bg-current transition-transform duration-500 ${mobile ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-current transition-transform duration-500 ${mobile ? "-translate-y-[5.5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </nav>

      {/* Desktop mega menus */}
      <div
        id={`${baseId}-services`}
        hidden={open !== "services"}
        onPointerEnter={hoverOpen("services")}
        className="absolute inset-x-0 top-full hidden border-b border-white/10 bg-ink/95 backdrop-blur-xl lg:block"
      >
        <div className="shell grid grid-cols-12 gap-10 py-10">
          <div className="col-span-7">
            <p className="eyebrow mb-6 text-white/60">Core services</p>
            <ul className="grid grid-cols-2 gap-x-8">
              {services.map((s, i) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex items-start gap-4 border-t border-white/10 py-4"
                  >
                    <span className="mono pt-1 text-xs text-white/55">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="flex items-center gap-2 font-semibold">
                        <span className="h-2 w-2" style={{ background: s.color }} />
                        {s.name}
                        <ArrowRight size={13} className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                      </span>
                      <span className="mt-1 line-clamp-2 block text-sm text-white/55">{s.description}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-5 grid grid-cols-2 content-start gap-x-8 gap-y-10 border-l border-white/10 pl-10">
            {sitemapGroups.slice(0, 4).map((g) => (
              <div key={g.title}>
                <p className="eyebrow mb-3 text-white/50">{g.title}</p>
                <ul className="space-y-1.5 text-sm">
                  {g.items.slice(0, 4).map((it) => (
                    <li key={it}>
                      <Link href={itemHref(g, it)} className="text-white/70 hover:text-white">
                        {it}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        id={`${baseId}-industries`}
        hidden={open !== "industries"}
        onPointerEnter={hoverOpen("industries")}
        className="absolute inset-x-0 top-full hidden border-b border-white/10 bg-ink/95 backdrop-blur-xl lg:block"
      >
        <div className="shell py-10">
          <p className="eyebrow mb-6 text-white/60">Industries</p>
          <ul className="grid grid-cols-4 gap-x-8">
            {industries.map((ind, i) => (
              <li key={ind.slug}>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="group flex items-center gap-3 border-t border-white/10 py-3.5 text-white/80 hover:text-white"
                >
                  <span className="mono text-xs text-white/55">{String(i + 1).padStart(2, "0")}</span>
                  {ind.name}
                  <ArrowRight size={13} className="ml-auto opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile full-screen menu */}
      <div
        id={`${baseId}-mobile`}
        hidden={!mobile}
        className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] overflow-y-auto bg-ink lg:hidden"
      >
        <div className="shell flex min-h-full flex-col py-6">
          {[
            { title: "Services", items: services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })) },
            { title: "Industries", items: industries.map((s) => ({ label: s.name, href: `/industries/${s.slug}` })) },
          ].map((g) => (
            <details key={g.title} className="acc group border-b border-white/10">
              <summary className="flex items-center justify-between py-5 text-2xl font-semibold tracking-tight">
                {g.title}
                <Plus className="transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <ul className="grid gap-1 pb-5">
                {g.items.map((it) => (
                  <li key={it.href}>
                    <Link href={it.href} className="block py-2 text-white/75">
                      {it.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          {simpleLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMobile(false)}
              className="border-b border-white/10 py-5 text-2xl font-semibold tracking-tight"
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-auto pt-10">
            <Link href="/#contact" onClick={() => setMobile(false)} className="btn w-full justify-between">
              <span>Talk to Our AI Engineers</span>
              <span className="btn-arrow">
                <ArrowRight size={14} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
