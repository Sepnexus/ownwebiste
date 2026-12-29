import type { MetadataRoute } from "next";

const base = process.env.PUBLIC_BASE_URL ?? "https://sepnexus.com";

// Public pages are open to every crawler, including AI answer engines
// (GPTBot, ClaudeBot, PerplexityBot, Google-Extended). Private areas are not.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Sign-in pages are not listed: they carry a noindex tag, which a crawler must be able to read.
      disallow: ["/admin", "/dashboard", "/api/"],
    },
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
