import { faqs } from "@/content/home";
import { Plus } from "@/components/ui/icons";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="theme-paper section">
      <div className="shell">
        <div className="mb-[var(--head-gap)]" data-reveal>
          <p className="eyebrow mb-6 text-muted">FAQs</p>
          <h2 id="faq-title" className="h2">
            {faqs.title}
          </h2>
        </div>
        <div className="grid gap-x-12 lg:grid-cols-2">
          {faqs.columns.map((col, c) => (
            <div key={c} className="border-t border-[var(--rule)]" data-reveal>
              {col.map((f) => (
                <details key={f.q} className="acc group border-b border-[var(--rule)]">
                  <summary className="flex items-start justify-between gap-6 py-6 text-[1.15rem] font-semibold tracking-[-0.01em] transition-colors hover:text-blue">
                    <h3>{f.q}</h3>
                    <span className="mt-0.5 grid h-8 w-8 flex-none place-items-center rounded-full border border-[var(--rule)] transition-[transform,background-color,color] duration-500 group-open:rotate-45 group-open:border-transparent group-open:bg-signal group-open:text-white">
                      <Plus size={13} />
                    </span>
                  </summary>
                  <p className="max-w-[40rem] pb-7 pr-12 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
