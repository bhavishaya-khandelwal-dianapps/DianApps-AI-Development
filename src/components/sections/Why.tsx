import { why } from "@/content/home";

export function Why() {
  return (
    <section id="why" aria-labelledby="why-title" className="theme-paper section border-t border-[var(--rule)] bg-paper-2">
      <div className="shell">
        <div className="mb-[var(--head-gap)] grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6" data-reveal>
            <p className="eyebrow mb-6 text-muted">About DianApps</p>
            <h2 id="why-title" className="h2">
              {why.title}
            </h2>
          </div>
          <p className="lede self-end lg:col-span-5 lg:col-start-8" data-reveal>
            {why.sub}
          </p>
        </div>
        <ol className="grid border-l border-t border-[var(--rule)] sm:grid-cols-2 lg:grid-cols-3">
          {why.items.map((w, i) => (
            <li
              key={w.title}
              className="group relative border-b border-r border-[var(--rule)] p-7 sm:p-9 lg:p-10"
              data-reveal
            >
              <p className="mono flex items-center gap-2 text-xs text-muted">
                <span className="h-2 w-2 bg-signal transition-transform duration-500 group-hover:rotate-45" />
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-6 text-[1.45rem] font-semibold leading-tight tracking-[-0.02em]">{w.title}</h3>
              <p className="mt-4 leading-relaxed text-muted">{w.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
