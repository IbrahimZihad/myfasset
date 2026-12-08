const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const siteUrl = "https://myfasset.se";

/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "host", value: "www.myfasset.se" }],
        destination: `${siteUrl}/en`,
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.myfasset.se" }],
        destination: `${siteUrl}/:path*`,
        permanent: true,
      },
      {
        source: "/",
        destination: `${siteUrl}/en`,
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
