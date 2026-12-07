const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const fallbackUrl = "https://myfasset.se";
const configuredUrl = (
  process.env.SITE_URL ??
  process.env.NEXT_PUBLIC_SITE_URL ??
  fallbackUrl
).trim();
const parsedUrl = new URL(
  configuredUrl.startsWith("http") ? configuredUrl : `https://${configuredUrl}`,
);
const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
const siteUrl = `${parsedUrl.protocol}//${hostname}${
  parsedUrl.port ? `:${parsedUrl.port}` : ""
}`.replace(/\/+$/, "");
const stagingHostPattern =
  /(^|\.)onrender\.com$|(^|\.)vercel\.app$|(^|\.)netlify\.app$|(^|\.)hostingersite\.com$|(^|\.)hstgr\.cloud$|^staging\.myfasset\.se$|^localhost$|^127\.0\.0\.1$|^0\.0\.0\.0$|\.local$/;
const indexable = !stagingHostPattern.test(hostname);

// Belt-and-braces protection for preview hosts. The metadata and robots route
// already switch to noindex, but a header also covers non-HTML responses.
const robotsHeaders = indexable
  ? []
  : [
      {
        key: "X-Robots-Tag",
        value: "noindex, nofollow, noarchive",
      },
    ];

/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      // Force the non-www canonical host in production.
      ...(indexable
        ? [
            {
              source: "/:path*",
              has: [{ type: "host", value: `www.${hostname}` }],
              destination: `${siteUrl}/:path*`,
              permanent: true,
            },
          ]
        : []),
      {
        source: "/",
        destination: "/en",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [...securityHeaders, ...robotsHeaders],
      },
    ];
  },
};

export default nextConfig;
