import { z } from "@/lib/zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100, "Name is too long"),
  email: z.email("Enter a valid email address").max(254).transform((v) => v.trim().toLowerCase()),
  company: z.string().trim().max(120, "Company name is too long").optional().or(z.literal("")),
  topic: z.string().trim().min(2, "Choose a topic").max(120),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters)")
    .max(5000, "Message is too long (5,000 characters max)"),
  // Honeypot: real users never see or fill this field.
  website: z.string().max(0).optional(),
});

/** Topics offered in the dropdown on /contact. Enquire buttons pass their own topic. */
export const contactTopics = [
  "General enquiry",
  "Website development project",
  "SaaS products",
  "Mobile apps",
  "Online retail order",
  "Privacy or data request",
] as const;
