// HTML sitemap groups from the source document. Capitalisation normalised; wording unchanged.
// No dedicated pages exist yet for individual expertise items, so each links to its parent
// service page. Replace `href` values once the real URL map is available (see CONTENT_FLAGS.md).

export type SitemapGroup = { title: string; service: string; items: string[] };

export const sitemapGroups: SitemapGroup[] = [
  {
    title: "AI Expertise",
    service: "ai-services",
    items: ["AI Development", "ML Development", "Generative AI", "Computer Vision", "AI Agent", "AI Chatbot Development Services", "Robotic Process Automation", "LLM Solutions", "NLP Solutions", "AI Consulting"],
  },
  {
    title: "Salesforce Expertise",
    service: "salesforce-services",
    items: ["Salesforce Consulting Services", "Salesforce Implementation Services", "Salesforce Integration Services", "Salesforce Customization Services", "Salesforce Support Services", "Salesforce App Development Services", "Agentforce Services"],
  },
  {
    title: "AWS Expertise",
    service: "aws-services",
    items: ["AWS AI Solutions", "AWS Cloud Managed Services", "AWS Operations Management", "AWS API Gateway Services", "AWS Cloud Migration Assessment", "AWS Lambda Serverless Application Design"],
  },
  {
    title: "App Expertise",
    service: "mobile-application-services",
    items: ["Mobile App Development Services", "iOS App Development Services", "Android App Development Services", "Flutter App Development Services", "React Native Development Services", "Super App Development"],
  },
  {
    title: "Website Expertise",
    service: "website-development",
    items: ["Web App Development", "Frontend Development", "Backend Development", "Full-Stack Development", "Low-Code Development", "PWA Solutions", "UI/UX Designs"],
  },
  {
    title: "Data & Analytics",
    service: "custom-services",
    items: ["Big Data Services", "Data Engineering", "Predictive Analytics and Data Science", "Business Intelligence"],
  },
  {
    title: "Cloud Expertise",
    service: "cloud-solutions",
    items: ["Cloud Engineering Services", "Cloud Migration Services", "Cloud Integration Services", "Cloud App Development Services", "Cloud Security Services", "Cloud Managed Services", "Cloud Consulting Services"],
  },
  {
    title: "Custom Services",
    service: "custom-services",
    items: ["ERP Software Development", "MVP Development Solution", "Blockchain Technology", "Wearable Technology", "IoT Solutions", "AR/VR Technology", "DevOps"],
  },
  {
    title: "Hire Developers",
    service: "staff-augmentation",
    items: ["React JS Developer", "Golang Developer", "Node.js Developer", "PHP Developer", "Vue.js Developer", "Ruby on Rails Developer", "iOS Developer", "Salesforce Developer", "React Native Developer", "JavaScript Developer", "Android Developer", "Python Developer", "Flutter Developer", "Angular Developer", "Java Developer", "AWS Developer", "AI Developer"],
  },
];

export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Expertise items that have their own page. Everything else links to its parent service.
const dedicatedPages: Record<string, string> = {
  "AI Development": "/ai-development-services",
};

export const itemHref = (g: SitemapGroup, item: string) =>
  dedicatedPages[item] ?? `/services/${g.service}#${slugify(item)}`;
