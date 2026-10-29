import { why } from "@/content/home";
import { ConveyorSection } from "./ConveyorSection";

const items = why.items.map((w, i) => ({ n: String(i + 1).padStart(2, "0"), ...w }));

export function Why() {
  return (
    <ConveyorSection
      id="why"
      eyebrow={`About DianApps · ${String(items.length).padStart(2, "0")} reasons`}
      title={why.title}
      sub={why.sub}
      items={items}
      showSub
    />
  );
}
