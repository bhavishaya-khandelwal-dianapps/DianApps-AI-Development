import { ButtonLink } from "@/components/ui/Button";
import { ContactForm } from "@/components/sections/ContactForm";
import { FaqList } from "@/components/ai/faq/FaqList";
import { ClosingVisual } from "@/components/ai/faq/ClosingVisual";

const cta = {
  title: "Your Next Product Deserves More Than Traditional Engineering.",
  text: "Let's transform your ideas into intelligent, scalable and production-ready AI solutions.",
  primary: "Book a Free AI Discovery Call",
  secondary: "Talk to Our AI Engineering Team",
};

/** Section 14 — FAQs, then the closing CTA with the working contact form (#contact). */
export function FaqCta() {
  return (
    <section id="faq" className="theme-ink grain section relative overflow-hidden" aria-label="FAQs and contact">
      <div
        aria-hidden="true"
        className="grid-lines pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(60%_40%_at_80%_10%,black,transparent)]"
      />

      {/* FAQs */}
      <div aria-labelledby="ai-faq-title" role="region" className="shell relative grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4" data-reveal>
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
            <p className="eyebrow mb-6 text-mist">FAQs</p>
            <h2 id="ai-faq-title" className="h2">
              Frequently Asked <span className="ai-h-accent">Questions</span>
            </h2>
            <p className="mt-6 max-w-[22rem] text-mist">
              Something else on your mind?{" "}
              <a href="#contact-form" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-signal">
                Ask our AI engineering team
              </a>
              .
            </p>
          </div>
        </div>
        <div className="lg:col-span-8" data-reveal>
          <FaqList />
        </div>
      </div>

      {/* Closing CTA + contact */}
      <div id="contact" aria-labelledby="ai-cta-title" role="region" className="relative mt-[var(--block-gap)] scroll-mt-20">
        <div className="relative overflow-hidden border-y border-white/10 bg-ink-2/60">
          <div aria-hidden="true" className="ai-glow" style={{ ["--gx" as string]: "82%", ["--gy" as string]: "40%" }} />
          <ClosingVisual className="pointer-events-none absolute inset-y-0 right-0 h-full w-full opacity-30 [mask-image:linear-gradient(90deg,transparent,black_35%,black)] lg:w-[60%] lg:opacity-80" />
          <div className="shell relative py-[clamp(72px,10vw,150px)]">
            <div className="max-w-[52rem]" data-reveal>
              <p className="eyebrow mb-6 text-mist">Start the build</p>
              <h2 id="ai-cta-title" className="display !text-[clamp(2.4rem,5vw,4.6rem)]">
                {cta.title}
              </h2>
              <p className="lede mt-7 max-w-[36rem]">{cta.text}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href="#contact-form">{cta.primary}</ButtonLink>
                <ButtonLink href="#contact-form" variant="ghost">
                  {cta.secondary}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>

        <div className="shell relative mt-[clamp(48px,6vw,96px)] grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <p className="ai-kbd text-mist">Share your requirements</p>
            <p className="h3 mt-4">Tell us what you want to build, and where AI should fit.</p>
            <ul className="mt-8 space-y-4 border-t border-white/12 pt-8 text-white/75">
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 flex-none bg-signal" />
                Every engagement starts with an NDA, your code, data and intellectual property belong to you completely.
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 flex-none bg-signal" />
                Most projects kick off within 1 - 2 weeks after the discovery call.
              </li>
            </ul>
          </div>
          <div id="contact-form" tabIndex={-1} className="scroll-mt-24 outline-none lg:col-span-8" data-reveal>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
