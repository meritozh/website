const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Prefix a root-relative path with the configured base (e.g. "/website" on GitHub Pages). */
export function withBase(path: string) {
  return `${base}${path}`;
}
