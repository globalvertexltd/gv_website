import type { DivisionId, Project } from "@/types";

export type Division = {
  id: DivisionId;
  number: string;
  category: string;
  title: string;
  href: string;
  /** Short text for the home page card */
  summary: string;
  /** Intro paragraph at the top of the division page */
  intro: string;
  /** Tailwind classes (written out in full so Tailwind can find them) */
  accent: { icon: string; label: string; link: string };
};

/** The four business divisions, in the order shown on the home page. */
export const divisions: Division[] = [
  {
    id: "apps",
    number: "01",
    category: "Software",
    title: "Global Mobile App Studio",
    href: "/apps",
    summary:
      "We architect and build lightweight, privacy-conscious iOS and Android applications for the UK, US, India, and EU.",
    intro:
      "iOS and Android apps designed and built by Global Vertex Ltd. RemindMe for Android is complete, and more apps are in progress.",
    accent: {
      icon: "border-indigo-100 bg-indigo-50 text-indigo-600",
      label: "text-indigo-600",
      link: "text-indigo-600 hover:text-indigo-700",
    },
  },
  {
    id: "websites",
    number: "02",
    category: "Web",
    title: "Website Development",
    href: "/websites",
    summary:
      "Fast, accessible, search-friendly websites and web applications for businesses in the UK and worldwide.",
    intro:
      "We design and build modern websites and web applications: mobile-first, accessible, secure and easy to manage.",
    accent: {
      icon: "border-blue-100 bg-blue-50 text-blue-600",
      label: "text-blue-600",
      link: "text-blue-600 hover:text-blue-700",
    },
  },
  {
    id: "saas",
    number: "03",
    category: "Cloud",
    title: "SaaS Products",
    href: "/saas",
    summary:
      "Subscription software that helps online sellers and app makers spot trends and automate fulfilment.",
    intro:
      "Cloud software products built from the tools we use to run our own retail and app businesses.",
    accent: {
      icon: "border-violet-100 bg-violet-50 text-violet-600",
      label: "text-violet-600",
      link: "text-violet-600 hover:text-violet-700",
    },
  },
  {
    id: "retail",
    number: "04",
    category: "E-Commerce",
    title: "Online Retail",
    href: "/retail",
    summary:
      "We curate, design, and retail quality lifestyle goods and custom-printed products across UK online storefronts.",
    intro:
      "Quality lifestyle goods and custom-printed products sold online in the UK, fulfilled by vetted print-on-demand partners.",
    accent: {
      icon: "border-teal-100 bg-teal-50 text-teal-700",
      label: "text-teal-700",
      link: "text-teal-700 hover:text-teal-800",
    },
  },
];

export function getDivision(id: DivisionId): Division {
  const division = divisions.find((d) => d.id === id);
  if (!division) throw new Error(`Unknown division "${id}"`);
  return division;
}

/** Websites, SaaS products and retail lines. Mobile apps live in features/apps/data.ts. */
export const projects: Record<Exclude<DivisionId, "apps">, Project[]> = {
  websites: [
    {
      id: "business-websites",
      name: "Business & Brand Websites",
      kind: "Website",
      description:
        "Fast marketing websites for companies and sole traders, with clear pages, contact forms and built-in SEO.",
      highlights: ["Mobile-first", "SEO-ready", "Accessible (WCAG AA)"],
      icon: "globe",
      gradient: "from-blue-600 to-sky-500",
      cta: "enquire",
    },
    {
      id: "ecommerce-storefronts",
      name: "E-Commerce Storefronts",
      kind: "Website",
      description:
        "Online shops with secure checkout, product catalogues and print-on-demand integrations for UK sellers.",
      highlights: ["Secure checkout", "Product catalogue", "POD integrations"],
      icon: "cart",
      gradient: "from-indigo-600 to-blue-600",
      cta: "enquire",
    },
    {
      id: "web-apps",
      name: "Web Apps & Customer Portals",
      kind: "Web application",
      description:
        "Custom dashboards, booking systems and customer portals built on a modern, secure Next.js stack.",
      highlights: ["Dashboards", "User accounts", "Cloud hosting"],
      icon: "dashboard",
      gradient: "from-slate-700 to-slate-900",
      cta: "enquire",
    },
  ],
  saas: [
    {
      id: "trend-insights",
      name: "Trend Insights Engine",
      kind: "SaaS product",
      description:
        "Track rising product and app-store search trends by region and category, with growth and competition scores.",
      highlights: ["UK · EU · US · India", "Growth tracking", "Competition scores"],
      icon: "trend",
      gradient: "from-violet-600 to-fuchsia-600",
      cta: "notify",
    },
    {
      id: "pod-connector",
      name: "Print-on-Demand Connector",
      kind: "SaaS product",
      description:
        "Connect one storefront to several print-on-demand providers, push products and keep orders in sync automatically.",
      highlights: ["Multi-provider", "Order sync", "Webhooks"],
      icon: "plug",
      gradient: "from-purple-600 to-indigo-600",
      cta: "notify",
    },
  ],
  retail: [
    {
      id: "uk-storefront",
      name: "Global Vertex Online Store",
      kind: "Online store",
      description:
        "Our UK online storefront for curated lifestyle goods and custom-printed products, with clear pricing and UK delivery.",
      highlights: ["UK delivery", "Secure payments", "14-day returns"],
      icon: "store",
      gradient: "from-teal-600 to-emerald-600",
      cta: "notify",
    },
    {
      id: "prints-posters",
      name: "Prints & Posters",
      kind: "Product range",
      description:
        "Minimalist line-art city posters and framed prints, made to order by our print-on-demand partners.",
      highlights: ["Made to order", "Matte & framed", "UK cities"],
      icon: "image",
      gradient: "from-amber-500 to-orange-600",
      cta: "notify",
    },
    {
      id: "apparel-accessories",
      name: "Apparel & Accessories",
      kind: "Product range",
      description: "Organic cotton tote bags, custom desk mats and everyday accessories with original designs.",
      highlights: ["Organic cotton", "Original designs", "Gift-ready"],
      icon: "shirt",
      gradient: "from-rose-500 to-pink-600",
      cta: "notify",
    },
  ],
};
