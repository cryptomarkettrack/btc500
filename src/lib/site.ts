/**
 * Site-wide constants and SEO helpers.
 * Single source of truth for base URL and page meta generation.
 */

export const SITE_URL = "https://btc500.net";
export const SITE_NAME = "BTC500";
/** GA4 web stream. Loaded only on the production host; see GoogleAnalytics. */
export const GA_MEASUREMENT_ID = "G-GM4WBKY74P";
export const SITE_TAGLINE = "Buy Bitcoin 500 Days Before Halving";
export const TWITTER_HANDLE = "@btc500halving";
/**
 * Cache-bust URL for the default share card.
 *
 * X/Telegram/LinkedIn cache OG images per URL. The artwork at /og/default.png
 * was replaced on 2026-11-15, but every preview of https://btc500.net kept
 * showing the previous version because the image URL never changed. The bytes
 * here are identical to /og/default.png — only the URL is new, which forces
 * social crawlers to fetch the current artwork. Do not "deduplicate" this back
 * to /og/default.png until the old previews have been replaced.
 */
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og/default-v2.png`;
export const DEFAULT_OG_IMAGE_ALT = "BTC500 — Bitcoin Halving Countdown & Strategy";
/**
 * Last time homepage footer copy was reviewed. Page-specific — not a global
 * "today" stamp and not a default for other pages' dateModified.
 */
export const HOME_LAST_REVIEWED = "2026-12-05";
/** @deprecated Use page-specific dates. Kept so existing homepage imports compile. */
export const SITE_DATE_MODIFIED = HOME_LAST_REVIEWED;

/** Human-readable date for a page's review stamp, e.g. "5 December 2026". */
export function formatReviewDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
export const LOGO_URL = `${SITE_URL}/icons/icon-512.png`;
export const CONTACT_EMAIL = "btc500halving@gmail.com";
/**
 * Named person responsible for methodology and content, supplied by the site
 * owner on 2026-11-26. Keep in sync with the visible line on /about and the
 * Person entity linked from the global Organization through #author.
 */
export const AUTHOR_NAME = "Philip Kasapov";
export const AUTHOR_JOB_TITLE = "Senior Software Engineer";

/**
 * Permissive crawler directives.
 *
 * No `max-snippet` value is emitted. `max-snippet:-1` already means "no limit",
 * but the 2026-12-05 SEO audit read it as snippet blocking ("nosnippet or
 * max-snippet:0") and warned the page could not be quoted in search results.
 * Google's default when the directive is absent is the same unlimited behaviour,
 * so dropping it removes the ambiguity without changing what Google can show.
 */
export const ROBOTS_INDEX_FOLLOW = "index, follow, max-image-preview:large";

/** Primary brand social profiles (also used in Organization schema). */
export const SOCIAL_PROFILES = [
  "https://x.com/btc500halving",
  "https://www.instagram.com/btc500halving",
] as const;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface PageHeadOptions {
  path: string;
  title: string;
  description: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogType?: "website" | "article" | "product";
  twitterTitle?: string;
  twitterDescription?: string;
  noIndex?: boolean;
  includeHreflang?: boolean;
  schema?: unknown | unknown[];
  /** Article / page dates for Open Graph */
  publishedTime?: string;
  modifiedTime?: string;
}

export interface WebPageSchemaOptions {
  path: string;
  name: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  datePublished?: string;
  dateModified?: string;
}

export interface SpeakableSchemaOptions {
  path: string;
  /** CSS selectors pointing at the concise, speakable summary content on the page. */
  cssSelectors: string[];
  /** Optional XPath expressions pointing at speakable content (alternative to cssSelector). */
  xpath?: string[];
}

/**
 * JSON-LD Speakable schema — the core AEO structured-data technique.
 * Lets answer engines (Google Assistant, Siri, Perplexity, ChatGPT with search)
 * pull the exact short summary paragraph from the page as the spoken answer.
 */
export function generateSpeakableSchema({ path, cssSelectors, xpath }: SpeakableSchemaOptions) {
  return {
    "@context": "https://schema.org",
    "@type": "SpeakableSpecification",
    cssSelector: cssSelectors,
    ...(xpath && xpath.length ? { xpath } : {}),
    mainEntityOfPage: absoluteUrl(path),
  };
}

/** Convenience: speakable schema pointing at a `.lead` paragraph (used by all articles). */
export function generateArticleSpeakableSchema(path: string) {
  return generateSpeakableSchema({
    path,
    cssSelectors: [".lead"],
  });
}

/** Absolute URL for a site path (leading slash optional). */
export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

/** JSON-LD WebPage + BreadcrumbList schema used across tool pages. */
export function generateWebPageSchema({
  path,
  name,
  description,
  breadcrumbs,
  datePublished,
  dateModified,
}: WebPageSchemaOptions) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    url,
    description,
    ...(dateModified ? { dateModified } : {}),
    ...(datePublished ? { datePublished } : {}),
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: LOGO_URL,
        width: 512,
        height: 512,
      },
    },
    // The Person node is declared once in __root.tsx; reference it by @id so
    // every page carries a named author without duplicating the entity.
    author: { "@id": `${SITE_URL}/#author` },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path),
      })),
    },
  };
}

/**
 * Standard page head (title, description, OG, Twitter, canonical).
 * Mirrors the shape used by existing routes so migrations stay behavior-preserving.
 */
export function generatePageHead({
  path,
  title,
  description,
  keywords,
  ogTitle,
  ogDescription,
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt = DEFAULT_OG_IMAGE_ALT,
  ogType = "website",
  twitterTitle,
  twitterDescription,
  noIndex = false,
  includeHreflang = true,
  schema,
  publishedTime,
  modifiedTime,
}: PageHeadOptions) {
  const url = absoluteUrl(path);
  const resolvedOgTitle = ogTitle ?? title;
  const resolvedOgDescription = ogDescription ?? description;
  const resolvedTwitterTitle = twitterTitle ?? resolvedOgTitle;
  const resolvedTwitterDescription = twitterDescription ?? resolvedOgDescription;

  // Keep titles under ~60 chars for SERP display when possible; never truncate forced titles.
  const meta: Array<Record<string, unknown>> = [
    { title },
    { name: "description", content: description },
  ];

  if (keywords) {
    meta.push({ name: "keywords", content: keywords });
  }

  if (noIndex) {
    meta.push({ name: "robots", content: "noindex, nofollow" });
    meta.push({ name: "googlebot", content: "noindex, nofollow" });
  } else {
    meta.push({
      name: "robots",
      content: ROBOTS_INDEX_FOLLOW,
    });
  }

  meta.push(
    { property: "og:title", content: resolvedOgTitle },
    { property: "og:description", content: resolvedOgDescription },
    { property: "og:type", content: ogType },
    { property: "og:url", content: url },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: "en_US" },
    { property: "og:image", content: ogImage },
    { property: "og:image:secure_url", content: ogImage },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:type", content: "image/png" },
    { property: "og:image:alt", content: ogImageAlt },
  );

  if (publishedTime) {
    meta.push({ property: "article:published_time", content: publishedTime });
  }
  if (modifiedTime) {
    meta.push({ property: "article:modified_time", content: modifiedTime });
  }

  meta.push(
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:site", content: TWITTER_HANDLE },
    { name: "twitter:creator", content: TWITTER_HANDLE },
    { name: "twitter:title", content: resolvedTwitterTitle },
    { name: "twitter:description", content: resolvedTwitterDescription },
    { name: "twitter:image", content: ogImage },
    { name: "twitter:image:alt", content: ogImageAlt },
  );

  const links: Array<Record<string, string>> = [{ rel: "canonical", href: url }];

  if (includeHreflang) {
    links.push(
      { rel: "alternate", hrefLang: "en", href: url },
      { rel: "alternate", hrefLang: "x-default", href: url },
    );
  }

  const schemas = schema == null ? [] : Array.isArray(schema) ? schema : [schema];

  // IMPORTANT: TanStack Router drops `head().scripts` in this version. The only
  // JSON-LD path it renders is a meta entry keyed `"script:ld+json"` (see the
  // `"script:ld+json" in m` branch in @tanstack/react-router headContentUtils).
  // Using `scripts:` here silently produced zero structured data on every page.
  for (const s of schemas) {
    meta.push({ "script:ld+json": s });
  }

  return {
    meta,
    links,
  };
}

/**
 * Wrap a route's page-specific schemas in a single `@graph` script tag.
 *
 * WebSite, Organization and the site-wide WebApplication live in __root.tsx and
 * are emitted on every URL; they must not be re-declared on a deep page. Use
 * `{ "@id": `${SITE_URL}/#organization` }` to reference them from a graph node.
 */
export function generateGraphSchema(schemas: ReadonlyArray<unknown>) {
  const nodes = schemas.flatMap((schema) => {
    const node = schema as Record<string, unknown>;
    if (Array.isArray(node["@graph"])) return node["@graph"] as Record<string, unknown>[];
    const withoutContext = { ...node };
    delete withoutContext["@context"];
    return [withoutContext];
  });

  return { "@context": "https://schema.org", "@graph": nodes };
}

export function generateFaqSchema(items: ReadonlyArray<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/** HowTo markup for the visible 3-step BTC500 rule. Only emit on pages that show the steps. */
export function generateHowToSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to use the BTC500 Bitcoin strategy",
    description:
      "A three-step, rules-based Bitcoin approach: buy 500 days before each halving, hold through the event, and sell 500 days after.",
    totalTime: "P1000D",
    estimatedCost: {
      "@type": "MonetaryAmount",
      currency: "USD",
      value: "0",
    },
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Buy 500 days before the next Bitcoin halving",
        text: "Buy Bitcoin on the date that is exactly 500 days before the next halving. BTC500 tracks live block height and shows that buy date on the homepage countdown.",
        url: `${SITE_URL}/#step-buy`,
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Hold through the halving",
        text: "Hold the position as the halving occurs (every 210,000 blocks, roughly every four years). Do not trade the headlines around the event.",
        url: `${SITE_URL}/#step-hold`,
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Sell 500 days after the halving",
        text: "Exit exactly 500 days after the halving, then wait for the next cycle's buy date. Repeat every ~4 years. Past performance does not guarantee future results.",
        url: `${SITE_URL}/#step-sell`,
      },
    ],
  };
}

export function generateDatasetSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "BTC500 historical Bitcoin prices",
    description:
      "Daily Bitcoin USD prices from Bitstamp used to backtest the BTC500 strategy across the 2012, 2016, 2020, and 2024 halving cycles.",
    url: `${SITE_URL}/simulator`,
    creator: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    license: "https://creativecommons.org/licenses/by/4.0/",
    temporalCoverage: "2011-07-17/..",
    variableMeasured: "Bitcoin closing price in USD",
    measurementTechnique: "Historical daily close from Bitstamp",
    isAccessibleForFree: true,
  };
}

const PAGE_LABELS: Record<string, string> = {
  "/": "Home",
  "/bitcoin-500-day-cycle": "Bitcoin 500-Day Cycle",
  "/halving-dates": "Halving Dates",
  "/when-to-sell-bitcoin-after-halving": "When to Sell Bitcoin",
  "/simulator": "Simulator",
  "/dca": "DCA vs Lump Sum",
  "/timeline": "Time Machine",
  "/liquidation": "Liquidation",
  "/insider-trading": "Insider Trading",
  "/bitcoin-etf": "Bitcoin ETF Absorption",
  "/news": "News",
  "/articles": "Articles",
  "/embed-kit": "Embed Kit",
  "/about": "About",
  "/contact": "Contact",
  "/editorial-policy": "Editorial Policy",
  "/privacy": "Privacy",
  "/terms": "Terms",
};

/** Visible breadcrumb trail for a path. Homepage and embeds return []. */
export function crumbsForPath(pathname: string, articleTitle?: string): BreadcrumbItem[] {
  if (!pathname || pathname === "/" || pathname.startsWith("/embed")) return [];

  if (pathname.startsWith("/articles/")) {
    return [
      { name: "Home", path: "/" },
      { name: "Articles", path: "/articles" },
      { name: articleTitle || "Article", path: pathname },
    ];
  }

  const label = PAGE_LABELS[pathname];
  if (!label) return [];
  return [
    { name: "Home", path: "/" },
    { name: label, path: pathname },
  ];
}
