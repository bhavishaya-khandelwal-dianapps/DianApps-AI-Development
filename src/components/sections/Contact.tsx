import { hero, servicesCta } from "@/content/home";
import { LogoMark } from "@/components/ui/Logo";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="theme-ink grain section relative overflow-hidden">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(60%_60%_at_20%_40%,black,transparent)]" />
      <div className="shell relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal>
          <LogoMark className="h-12 w-auto" />
          <h2 id="contact-title" className="display mt-10 !text-[clamp(2.6rem,5vw,4.75rem)]">
            {hero.cta.label}
          </h2>
          <p className="lede mt-7 max-w-[30rem]">{servicesCta.text}</p>
          <ul className="mt-10 space-y-4 border-t border-white/12 pt-8 text-white/75">
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 flex-none bg-signal" />
              Every engagement starts with an NDA, your code, data and intellectual property belong to you completely.
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 flex-none bg-signal" />
              Most projects kick off within 1 - 2 weeks after the discovery call.
            </li>
          </ul>
        </div>
        <div className="lg:col-span-7" data-reveal>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
