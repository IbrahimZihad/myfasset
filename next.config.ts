import type { NextConfig } from "next";
import { siteConfig } from "./src/data/siteConfig";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

// Belt-and-braces protection for preview hosts. The metadata and robots route
// already switch to noindex, but a header also covers non-HTML responses.
const robotsHeaders = siteConfig.indexable
  ? []
  : [
      {
        key: "X-Robots-Tag",
        value: "noindex, nofollow, noarchive",
      },
    ];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      // Force the non-www canonical host in production.
      ...(siteConfig.indexable
        ? [
            {
              source: "/:path*",
              has: [{ type: "host" as const, value: `www.${siteConfig.hostname}` }],
              destination: `${siteConfig.url}/:path*`,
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
