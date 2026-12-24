/**
 * Public URL of the site, used for canonical links, Open Graph, sitemap.xml and robots.txt.
 * NEXT_PUBLIC_ values are baked in at BUILD time: production builds get it from the Docker
 * build arg (default https://globalvertex.co.uk); local builds read .env.local.
 */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// Company details shown across the site (as registered at Companies House).
export const site = {
  name: "Global Vertex Ltd",
  tagline: "Apps, Web, SaaS & Retail",
  description:
    "Global Vertex Ltd is a UK company building mobile apps, websites and SaaS products, and running an online retail business. Registered in England & Wales.",
  companyNumber: "16732736",
  registeredOffice: "Suite RA01, 195-197 Wood Street, London, E17 3NU",
  email: "globalvertexltd@gmail.com",
  jurisdiction: "England & Wales",
  companiesHouseUrl: "https://find-and-update.company-information.service.gov.uk/company/16732736",
} as const;

/**
 * Default status shown on every app, website and product while they are being built.
 * Change it here and every badge follows. To change one item only (e.g. the first app
 * to "Launching Soon"), set `status` on that item in features/apps/data.ts or
 * features/divisions/data.ts.
 */
export const PROJECT_STATUS = "In Progress";

/** Top navigation (desktop pill bar and mobile menu). */
export const navLinks = [
  { href: "/", label: "Home", longLabel: "Home" },
  { href: "/apps", label: "Apps", longLabel: "Mobile Apps" },
  { href: "/websites", label: "Websites", longLabel: "Website Development" },
  { href: "/saas", label: "SaaS", longLabel: "SaaS Products" },
  { href: "/retail", label: "Retail", longLabel: "Online Retail" },
  { href: "/contact", label: "Contact", longLabel: "Contact Us" },
] as const;

/** Legal pages: linked from the footer and the bottom of the mobile menu. */
export const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
] as const;
