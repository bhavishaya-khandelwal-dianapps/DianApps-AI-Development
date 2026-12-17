/** Prefixes a root-relative public path with the deploy base path (empty outside GitHub Pages). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
