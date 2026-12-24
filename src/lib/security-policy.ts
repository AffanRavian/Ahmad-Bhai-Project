export const GOOGLE_MAPS_URL = "https://www.google.com/maps";

type PolicyOptions = { nonce: string; isDevelopment: boolean; isHttps: boolean };

/** What a page may load and where it may send data. Everything not listed here is blocked. */
export function contentSecurityPolicy({ nonce, isDevelopment, isHttps }: PolicyOptions): string {
  const rules: Record<string, string[]> = {
    "default-src": ["'self'"],
    // Only scripts that carry this visit's nonce run, and the scripts those load.
    "script-src": ["'self'", `'nonce-${nonce}'`, "'strict-dynamic'"],
    "style-src": ["'self'"],
    // next/image writes a style attribute on each image.
    "style-src-attr": ["'unsafe-inline'"],
    "img-src": ["'self'", "data:"],
    "connect-src": ["'self'"],
    // On every page, not only /contact: a visitor who arrives there through a link on this site
    // still has the policy of the page they started on. The exact path allows nothing but the map.
    "frame-src": [GOOGLE_MAPS_URL],
    "form-action": ["'self'"],
    "frame-ancestors": ["'none'"],
    "base-uri": ["'none'"],
    "object-src": ["'none'"],
  };
  if (isDevelopment) {
    // Hot reload and React's error messages need these.
    rules["script-src"]?.push("'unsafe-eval'");
    rules["style-src"]?.push("'unsafe-inline'");
    rules["connect-src"]?.push("ws:");
  }
  if (isHttps) rules["upgrade-insecure-requests"] = [];

  return Object.entries(rules)
    .map(([name, sources]) => [name, ...sources].join(" "))
    .join("; ");
}
