import "server-only";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";
import { getEnv } from "@/lib/env";

function createAdapter() {
  const env = getEnv();
  if (env.DB_PROVIDER === "mysql") {
    const url = new URL(env.DATABASE_URL);
    return new PrismaMariaDb({
      host: url.hostname,
      port: Number(url.port || 3306),
      user: decodeURIComponent(url.username),
      password: decodeURIComponent(url.password),
      database: url.pathname.replace(/^\//, ""),
      connectionLimit: 10,
      allowPublicKeyRetrieval: true, // MySQL 8 caching_sha2_password without TLS
    });
  }
  // postgresql and supabase (use the pooled URL, port 6543, for Supabase)
  return new PrismaPg({ connectionString: env.DATABASE_URL });
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

/** Single Prisma client, created on first use. */
export function getDb(): PrismaClient {
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = new PrismaClient({ adapter: createAdapter() });
  }
  return globalForPrisma.prisma;
}
