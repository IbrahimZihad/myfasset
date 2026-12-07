/**
 * ---------------------------------------------------------------------------
 * SINGLE SOURCE OF TRUTH FOR NAP, BRAND AND INDEXING
 * ---------------------------------------------------------------------------
 * Update the values below and every header, footer, contact block, sitemap,
 * robots file and JSON-LD schema follows automatically.
 *
 * Production: set NEXT_PUBLIC_SITE_URL (or SITE_URL) to the paid domain.
 * Staging:    set it to the .onrender.com / .vercel.app preview URL and the
 *             site automatically switches to noindex, nofollow.
 * ---------------------------------------------------------------------------
 */

const FALLBACK_URL = "https://myfasset.se";

const configuredUrl = (
  process.env.SITE_URL ??
  process.env.NEXT_PUBLIC_SITE_URL ??
  FALLBACK_URL
).trim();

const parsedUrl = new URL(
  configuredUrl.startsWith("http") ? configuredUrl : `https://${configuredUrl}`,
);

// Canonical host is always the non-www version of the configured domain.
const canonicalHost = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
const canonicalUrl = `${parsedUrl.protocol}//${canonicalHost}${
  parsedUrl.port ? `:${parsedUrl.port}` : ""
}`.replace(/\/+$/, "");

const STAGING_HOST_PATTERN =
  /(^|\.)onrender\.com$|(^|\.)vercel\.app$|(^|\.)netlify\.app$|(^|\.)hostingersite\.com$|(^|\.)hstgr\.cloud$|^staging\.myfasset\.se$|^localhost$|^127\.0\.0\.1$|^0\.0\.0\.0$|\.local$/;

const indexable = !STAGING_HOST_PATTERN.test(canonicalHost);

export const siteConfig = {
  /** Public brand name used in the logo, headings and schema. */
  name: "MYFASSET",
  /** Registered legal entity. */
  legalName: "Myfasset AB",
  /** Swedish organisation number (Bolagsverket). */
  organisationNumber: "559314-7407",
  /** Short alternative name for entity matching. */
  alternateName: "Myfasset",
  url: canonicalUrl,
  hostname: canonicalHost,
  indexable,
  founded: "2021-02-02",
  logo: "/myfasset-logo.png",
  logoWidth: 1100,
  logoHeight: 581,
  logoAlt: "MYFASSET — Myfasset AB logo",
  email: "info@myfasset.se",
  phone: {
    display: "+46 70 007 93 77",
    href: "+46700079377",
  },
  address: {
    street: "Nyvången 16A, LGH 1102",
    postalCode: "302 57",
    city: "Halmstad",
    region: "Halland",
    country: "Sweden",
    countryCode: "SE",
  },
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Nyv%C3%A5ngen%2016A%2C%20302%2057%20Halmstad%2C%20Sweden",
  /**
   * Public profiles used for entity disambiguation. Add LinkedIn and GitHub
   * here once the official company accounts exist — do not invent them.
   */
  social: {
    linkedin: null as string | null,
    github: null as string | null,
  },
  registry: {
    ratsit: "https://ratsit.se/5593147407-Myfasset_AB",
    bolagsfakta: "https://bolagsfakta.se/5593147407-Myfasset_AB",
    lei: "https://lei-lookup.com/record/98450009C158B4378858",
  },
  areaServed: [
    "Halmstad",
    "Gothenburg",
    "Malmö",
    "Stockholm",
    "Sweden",
  ],
  seo: {
    defaultTitle: "Software Development in Halmstad | MYFASSET",
    defaultDescription:
      "MYFASSET is a Swedish software company in Halmstad building SaaS platforms, web applications and mobile apps for growing businesses across Sweden.",
    ogImage: "/og-en.png",
    ogImageSv: "/og-sv.png",
    ogImageWidth: 1200,
    ogImageHeight: 630,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? null,
  },
} as const;

export type SiteConfig = typeof siteConfig;

export function getSameAsProfiles(): string[] {
  return [
    siteConfig.registry.ratsit,
    siteConfig.registry.bolagsfakta,
    siteConfig.registry.lei,
    siteConfig.social.linkedin,
    siteConfig.social.github,
  ].filter((value): value is string => Boolean(value));
}

export function formatAddress(country: string = siteConfig.address.country) {
  return `${siteConfig.address.street}, ${siteConfig.address.postalCode} ${siteConfig.address.city}, ${country}`;
}
