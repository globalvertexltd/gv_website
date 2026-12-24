import type { MetadataRoute } from "next";
import { legalLinks, navLinks, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...navLinks, ...legalLinks].map((link) => ({
    url: new URL(link.href, siteUrl).toString(),
    changeFrequency: link.href === "/" ? "weekly" : "monthly",
    priority: link.href === "/" ? 1 : 0.7,
  }));
}
