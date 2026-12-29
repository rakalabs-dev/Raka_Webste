import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // AutoQuote was replaced by AutoVolt.
      { source: "/case-studies/ev-autoquote", destination: "/case-studies/autovolt", permanent: true },
      { source: "/portfolio/autovolt-ev-survey-quoting", destination: "/case-studies/autovolt", permanent: true },
    ];
  },
  images: {
    dangerouslyAllowSVG: true, // ✅ allow external SVG
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;", // ✅ required for safety
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cdn.simpleicons.org",
      },
      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
    ],
  },
};

export default nextConfig;
