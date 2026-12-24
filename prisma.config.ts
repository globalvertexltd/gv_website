import { config } from "dotenv";
import { defineConfig } from "prisma/config";

// Load .env.local first (local secrets), then .env as a fallback.
config({ path: ".env.local", quiet: true });
config({ quiet: true });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: {
    // Supabase: migrations must use the direct/session connection (port 5432).
    url: process.env.DIRECT_URL || process.env.DATABASE_URL || "",
  },
});
