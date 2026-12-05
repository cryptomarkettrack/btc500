/**
 * Security headers for SSR documents.
 *
 * The 2026-12-05 SEO audit flagged the site for having no Content-Security-Policy
 * and no X-Frame-Options. Both are applied here rather than in vercel.json
 * because `/embed` is a widget that third-party sites iframe on purpose: it must
 * keep `frame-ancestors *`, while every other page should refuse framing.
 *
 * The policy is deliberately permissive where the app relies on runtime
 * behaviour the build cannot enumerate:
 *  - `script-src 'unsafe-inline'` is required by the GA4 consent bootstrap and
 *    TanStack's hydration scripts, which are inline in the document.
 *  - `connect-src https: wss:` covers the exchange price streams the browser
 *    opens directly (Coinbase/Kraken/Binance WebSockets) and the price APIs.
 * Tightening either without moving those scripts to nonces would break the live
 * ticker or analytics, so the policy still allowlists the third-party script
 * origins that actually load and blocks everything else from running.
 */
export const CSP_BASE = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://*.vercel-insights.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https: wss:",
  "frame-src 'self' https://www.googletagmanager.com",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

/** Permissive frame source for the embeddable widget. */
export const CSP_EMBED = `${CSP_BASE}; frame-ancestors *`;

/** Default policy for every non-embed document. */
export const CSP_DEFAULT = `${CSP_BASE}; frame-ancestors 'self'`;

export function isEmbedPath(pathname: string): boolean {
  return pathname === "/embed" || pathname.startsWith("/embed/") || pathname === "/embed/";
}

/**
 * Add CSP + clickjacking protection to an HTML response.
 *
 * Non-HTML responses (PNG cards, JSON data, RSS) are left untouched: the
 * document policy is meaningless there and `X-Frame-Options` would break the
 * OG image or feeds being loaded in unexpected contexts.
 */
export function withSecurityHeaders(response: Response, pathname: string): Response {
  if (!(response.headers.get("content-type") ?? "").includes("text/html")) return response;

  const headers = new Headers(response.headers);
  const embed = isEmbedPath(pathname);

  headers.set("Content-Security-Policy", embed ? CSP_EMBED : CSP_DEFAULT);
  if (!embed && !headers.has("X-Frame-Options")) {
    headers.set("X-Frame-Options", "SAMEORIGIN");
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
