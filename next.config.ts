import type { NextConfig } from "next";

// Legacy WordPress URLs that Google still has indexed. Each 301 hands the
// old page's link equity to its closest live equivalent. Specific rules must
// stay above the catch-alls — Next.js matches top-down.
const legacyRedirects = [
  // Old top-level WordPress pages
  { source: "/weddings", destination: "/wedding-venue-in-temple-georgia" },
  { source: "/venue", destination: "/wedding-venue-in-temple-georgia" },
  { source: "/gallery", destination: "/about" },
  { source: "/photography-sessions", destination: "/about" },
  { source: "/events", destination: "/" },
  { source: "/corporate-events", destination: "/" },
  { source: "/birthday-parties", destination: "/" },
  { source: "/graduation-celebrations", destination: "/" },
  { source: "/reunions", destination: "/" },
  { source: "/sample-page", destination: "/" },
  { source: "/2021/11/03/hello-world", destination: "/" },

  // The Dallas GA page originally shipped under this botched slug
  { source: "/wedd", destination: "/wedding-venue-near-dallas-georgia" },

  // Tag archives with a good topical home
  { source: "/tag/kennesaw-wedding-venue", destination: "/wedding-venue-near-kennesaw-ga" },
  { source: "/tag/west-georgia-wedding-venue", destination: "/wedding-venue-in-temple-georgia" },

  // Category archive with a good topical home
  { source: "/category/wedding-planning", destination: "/how-to-select-a-wedding-venue" },

  // Catch-alls for the remaining WordPress cruft
  { source: "/tag/:slug*", destination: "/" },
  { source: "/category/:slug*", destination: "/" },
  { source: "/author/:slug*", destination: "/" },
  { source: "/wp-content/:path*", destination: "/" },
  { source: "/wp-admin/:path*", destination: "/" },
  { source: "/wp-login.php", destination: "/" },
  { source: "/wp-comments-post.php", destination: "/" },
  { source: "/feed", destination: "/" },
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Route only the already-published Macie campaign to its dedicated page.
      // Temporary redirects preserve all UTM and Meta click parameters.
      {
        source: "/contact",
        has: [
          { type: "query", key: "utm_campaign", value: "grove_spring_2027" },
          { type: "query", key: "utm_content", value: "macie_v2" },
        ],
        destination: "/spring-wedding",
        permanent: false,
      },
      {
        source: "/contact",
        has: [{ type: "query", key: "ad_id", value: "120257913522620492" }],
        destination: "/spring-wedding",
        permanent: false,
      },
      ...legacyRedirects.map((r) => ({ ...r, permanent: true })),
    ];
  },
};

export default nextConfig;
