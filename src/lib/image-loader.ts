/** Static-export image loader: serves files as-is, prefixed with the deploy base path. */
export default function imageLoader({ src }: { src: string; width: number; quality?: number }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return src.startsWith("/") && !src.startsWith(`${base}/`) ? `${base}${src}` : src;
}
