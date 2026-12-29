import type { MetadataRoute } from "next";

const base = process.env.PUBLIC_BASE_URL ?? "https://sepnexus.com";

// The public pages. Add a route here when a new public page ships.
const ROUTES: [path: string, priority: number][] = [
  ["/", 1],
  ["/services", 0.9],
  ["/portfolio", 0.8],
  ["/hosting", 0.8],
  ["/about", 0.7],
  ["/contact", 0.7],
  ["/legal/privacy", 0.2],
  ["/legal/terms", 0.2],
  ["/legal/security", 0.2],
  ["/legal/dpa", 0.2],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(([path, priority]) => ({
    url: `${base}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
