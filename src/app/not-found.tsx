import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <PageHeader crumbs={[{ label: "Home", href: "/" }, { label: "Not found" }]} eyebrow="404" title="This page isn’t part of the system." lede="The link may be outdated, or the page has moved.">
      <div className="mt-10">
        <ButtonLink href="/">Back to home</ButtonLink>
      </div>
    </PageHeader>
  );
}
