export type AppCategory = "Productivity" | "Education & Games" | "Health & Fitness" | "Communication";

export type MobileApp = {
  id: string;
  name: string;
  category: AppCategory;
  regions: string[];
  description: string;
  /** Tailwind gradient stops for the icon tile, e.g. "from-amber-500 to-orange-600" */
  gradient: string;
  icon: "bell" | "star" | "pulse" | "chat";
  /** Optional per-app status, e.g. "Launching Soon". Defaults to PROJECT_STATUS. */
  status?: string;
  /** Set for apps made for Android only. Other apps are for iOS and Android. */
  androidOnly?: boolean;
  /** The app's own legal pages, linked from its card and listed in sitemap.xml. */
  legal?: { privacyHref: string; termsHref: string };
  /** Google Play page. The button shows only when `live` is true. */
  googlePlay?: { url: string; live: boolean };
};

export type DivisionId = "apps" | "websites" | "saas" | "retail";

export type ProjectIcon = "globe" | "cart" | "dashboard" | "trend" | "plug" | "store" | "image" | "shirt";

/** A website, SaaS product or retail line shown on a division page. */
export type Project = {
  id: string;
  name: string;
  kind: string;
  description: string;
  highlights: string[];
  icon: ProjectIcon;
  /** Tailwind gradient stops for the icon tile */
  gradient: string;
  /** "notify" opens the early-access form; "enquire" opens the enquiry form. */
  cta: "notify" | "enquire";
  /** Optional per-item status, e.g. "Launching Soon". Defaults to PROJECT_STATUS. */
  status?: string;
};

export type TocItem = { id: string; label: string };

/** Return shape of public Server Actions used with useActionState. */
export type ActionResult =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; fieldErrors?: Record<string, string[] | undefined> };
