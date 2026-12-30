import type { MetadataRoute } from "next";
import { apps } from "@/features/apps/data";
import { legalLinks, navLinks, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const appLegalLinks = apps.flatMap((app) =>
    app.legal ? [{ href: app.legal.privacyHref }, { href: app.legal.termsHref }] : [],
  );

  return [...navLinks, ...legalLinks, ...appLegalLinks].map((link) => ({
    url: new URL(link.href, siteUrl).toString(),
    changeFrequency: link.href === "/" ? "weekly" : "monthly",
    priority: link.href === "/" ? 1 : 0.7,
  }));
}
