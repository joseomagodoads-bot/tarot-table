/** Resolve a file from `public/` against Vite's `base`, including GitHub Pages. */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  const clean = path.replace(/^\/+/, "");
  return `${base}${clean}`;
}
