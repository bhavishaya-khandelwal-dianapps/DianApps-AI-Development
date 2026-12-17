import type { MetadataRoute } from "next";
import { caseStudies, industries, services } from "@/content/home";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/work",
    "/ai-development-services",
    ...services.map((s) => `/services/${s.slug}`),
    ...industries.map((s) => `/industries/${s.slug}`),
    ...caseStudies.map((s) => `/work/${s.slug}`),
  ];
  return paths.map((p) => ({ url: `${SITE_URL}${p}`, priority: p === "/" ? 1 : 0.7 }));
}
