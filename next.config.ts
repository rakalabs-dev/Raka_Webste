import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // AutoQuote was replaced by AutoVolt.
      { source: "/case-studies/ev-autoquote", destination: "/case-studies/autovolt", permanent: true },
      { source: "/portfolio/autovolt-ev-survey-quoting", destination: "/case-studies/autovolt", permanent: true },
      { source: "/portfolio/bidivolt-bidirectional-charger-ordering", destination: "/case-studies/bidivolt", permanent: true },
      { source: "/portfolio/partnervolt-partner-led-charger-sales", destination: "/case-studies/partnervolt", permanent: true },
      // Projects removed from the portfolio: send old links to the portfolio page.
      { source: "/case-studies/ev-crm-automation", destination: "/portfolio", permanent: true },
      ...[
        "automated-quote-invoice-system",
        "crm-ecommerce-automation-system",
        "smart-automation-architecture-optimization-webhooks",
        "automated-quote-customer-notification-system",
        "ai-powered-hr-management-automation-n8n",
        "hubspot-crm-transformation-1",
      ].map((slug) => ({ source: `/portfolio/${slug}`, destination: "/portfolio", permanent: true })),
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
