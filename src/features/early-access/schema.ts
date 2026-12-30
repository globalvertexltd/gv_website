import { z } from "@/lib/zod";
import { appNames } from "@/features/apps/data";
import { projects } from "@/features/divisions/data";

/** Also sent for Android-only apps, where there is no store to choose. */
export const ANDROID_PLATFORM = "Android (Google Play)";

export const platforms = [
  { value: "iOS & Android", label: "Both iOS & Android" },
  { value: "iOS (Apple App Store)", label: "iOS (Apple App Store)" },
  { value: ANDROID_PLATFORM, label: "Android (Google Play)" },
] as const;

/** Sent for SaaS products and retail lines, where no app platform is asked. */
export const WEB_PLATFORM = "Web";

/** Everything people can register interest in: mobile apps plus "notify" projects. */
export const earlyAccessNames = [
  ...appNames,
  ...Object.values(projects)
    .flat()
    .filter((p) => p.cta === "notify")
    .map((p) => p.name),
];

export const earlyAccessSchema = z.object({
  email: z.email("Enter a valid email address").max(254).transform((v) => v.trim().toLowerCase()),
  // Stored in the `appName` column; holds any app, product or store name above.
  appName: z.enum(earlyAccessNames as [string, ...string[]], "Unknown product"),
  platform: z.enum([WEB_PLATFORM, ...platforms.map((p) => p.value)], "Choose a platform"),
  // Honeypot: real users never see or fill this field.
  website: z.string().max(0).optional(),
});

export type EarlyAccessInput = z.infer<typeof earlyAccessSchema>;
