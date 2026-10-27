import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Industries } from "@/components/sections/Industries";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Partners } from "@/components/sections/Partners";
import { Process } from "@/components/sections/Process";
import { EnterpriseAI } from "@/components/sections/EnterpriseAI";
import { TrackRecord } from "@/components/sections/TrackRecord";
import { Awards } from "@/components/sections/Awards";
import { Security } from "@/components/sections/Security";
import { Testimonials } from "@/components/sections/Testimonials";
import { Why } from "@/components/sections/Why";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionWipe } from "@/components/motion/SectionWipe";
import { HydrationMark } from "@/components/layout/HydrationMark";

const INK = "#060816";
const HERO_BLACK = "#060504"; // hero backdrop base, so the wipe continues it seamlessly
const PAPER = "#f4f2ed";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Hero />
      <SectionWipe from={HERO_BLACK} to={PAPER} />
      <Awards />
      <Services />
      <Industries />
      <CaseStudies />
      <Partners />
      <Process />
      <EnterpriseAI />
      <TrackRecord />
      <Security />
      <SectionWipe from={INK} to={PAPER} />
      <Testimonials />
      <Why />
      <Faq />
      <SectionWipe from={PAPER} to={INK} />
      <Contact />
      <HydrationMark />
    </>
  );
}
