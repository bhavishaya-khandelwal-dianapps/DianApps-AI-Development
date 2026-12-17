import { aiFaqs } from "@/content/ai/faq";
import { Plus } from "@/components/ui/icons";

/** Native <details> accordions (height animates via `details.acc` in globals.css). */
export function FaqList() {
  return (
    <div className="border-t border-white/12">
      {aiFaqs.map((f, i) => (
        <details key={f.q} className="acc group border-b border-white/12">
          <summary className="ai-faq-summary">
            <span className="ai-kbd w-8 flex-none pt-1.5 text-mist/70" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="flex-1 text-[1.1rem] font-semibold leading-snug tracking-[-0.01em] sm:text-[1.2rem]">{f.q}</h3>
            <span className="ai-faq-icon" aria-hidden="true">
              <Plus size={13} />
            </span>
          </summary>
          <p className="max-w-[44rem] pb-7 pr-2 leading-relaxed sm:pl-12 sm:pr-12 text-mist">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
