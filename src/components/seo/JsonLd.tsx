import { faqs } from "@/content/home";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

/** Organization + FAQPage structured data, built only from on-page content. */
export function JsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "DianApps",
      url: SITE_URL,
      logo: `${SITE_URL}/assets/brand/logo-mark.svg`,
      description: SITE_DESCRIPTION,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.columns.flat().map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
