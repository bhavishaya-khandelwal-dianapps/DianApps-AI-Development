import { SectionHead } from "@/components/ai/shared/SectionHead";
import { TestimonialCarousel } from "@/components/ai/testimonials/TestimonialCarousel";

/** Section 13 — Client testimonials (approved quotes from @/content/home). */
export function AiTestimonials() {
  return (
    <section id="testimonials" aria-labelledby="ai-testimonials-title" className="theme-white section">
      <div className="shell">
        <SectionHead id="ai-testimonials-title" eyebrow="Client stories" title={"Technology Is Important.\nTrust Makes It Work."} />
        <div data-reveal>
          <TestimonialCarousel />
        </div>
      </div>
    </section>
  );
}
