import type { NextConfig } from "next";

/**
 * GITHUB_PAGES=true builds a static export served from
 * https://<user>.github.io/DianApps-AI-Development/ (see .github/workflows/pages.yml).
 * Without it, dev and production builds behave as before.
 */
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? "/DianApps-AI-Development" : "";

const nextConfig: NextConfig = {
  // Lets phones and other machines on the LAN use hot reload against `next dev`.
  allowedDevOrigins: ["10.0.0.203"],
  // Static export supports neither; a static host serves prebuilt HTML either way.
  cacheComponents: !isPages,
  partialPrefetching: !isPages,
  // Dev-only navigation checks run only on segments that opt in with `export const instant`.
  // The [slug] pages are fully prerendered, so their awaited params never block.
  ...(!isPages && { experimental: { instantInsights: { validationLevel: "manual-warning" } } }),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_STATIC_EXPORT: isPages ? "true" : "",
  },
  ...(isPages && {
    output: "export",
    basePath,
    trailingSlash: true,
    // GitHub Pages has no image optimizer; the loader only adds the base path.
    images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts" },
  }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
