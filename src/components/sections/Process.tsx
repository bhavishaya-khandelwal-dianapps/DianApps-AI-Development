import { processIntro, processSteps } from "@/content/home";
import { ProcessWorkflow } from "./ProcessWorkflow";

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="process-section relative text-text">
      <ProcessWorkflow title={processIntro.title} sub={processIntro.sub} steps={processSteps} />
    </section>
  );
}
