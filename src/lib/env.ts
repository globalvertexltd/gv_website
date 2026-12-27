import "server-only";
import { z } from "@/lib/zod";

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DB_PROVIDER: z.enum(["mysql", "postgresql", "supabase"]).default("mysql"),
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  DIRECT_URL: z.string().optional(),
  // Enquiry notifications. Optional: without them enquiries are only saved to the database.
  SMTP_HOST: z.string().default("smtp.gmail.com"),
  SMTP_PORT: z.coerce.number().int().default(587),
  SMTP_USER: z.string().optional(),
  SMTP_PASSWORD: z.string().optional(),
  CONTACT_TO: z.string().optional(), // defaults to SMTP_USER
  NEXT_PUBLIC_SITE_URL: z.string().default("http://localhost:3000"),
});

export type Env = z.infer<typeof schema>;

let cached: Env | undefined;

/**
 * Validated server environment. Parsed on first use so pages that never touch
 * the database still render (and build) without database secrets.
 * SKIP_ENV_VALIDATION=1 is set only during `docker build`, where secrets are absent.
 */
export function getEnv(): Env {
  if (!cached) {
    cached = process.env.SKIP_ENV_VALIDATION
      ? (process.env as unknown as Env)
      : schema.parse(process.env);
  }
  return cached;
}
