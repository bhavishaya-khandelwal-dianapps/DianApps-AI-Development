import { processIntro, processSteps } from "@/content/home";
import { ConveyorSection } from "./ConveyorSection";

export function Process() {
  return <ConveyorSection id="process" eyebrow="Our process · 06 stages" title={processIntro.title} sub={processIntro.sub} items={processSteps} />;
}
