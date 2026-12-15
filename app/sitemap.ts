import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/src/config/site";

const staticRoutes = [
  "/",
  "/services",
  "/about",
  ...(siteConfig.features.portfolio ? ["/portfolio"] : []),
  "/process",
  "/contact",
  "/privacy-policy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [...staticRoutes, ...services.map((s) => `/services/${s.slug}`)];
  return routes.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.startsWith("/services") ? 0.8 : 0.5,
  }));
}
