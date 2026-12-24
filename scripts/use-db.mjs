// Sets the Prisma datasource provider from DB_PROVIDER.
// Prisma does not allow env() in `provider`, so this rewrites one line.
import { readFileSync, writeFileSync } from "node:fs";
import { config } from "dotenv";

config({ path: ".env.local", quiet: true });
config({ quiet: true });

const MAP = { mysql: "mysql", postgresql: "postgresql", postgres: "postgresql", supabase: "postgresql" };
const choice = (process.env.DB_PROVIDER || "mysql").toLowerCase();
const provider = MAP[choice];
if (!provider) {
  console.error(`Unknown DB_PROVIDER "${choice}". Use mysql | postgresql | supabase.`);
  process.exit(1);
}

const file = "prisma/schema.prisma";
const src = readFileSync(file, "utf8");
const re = /(datasource\s+db\s*\{[^}]*?provider\s*=\s*")([^"]+)(")/;
if (!re.test(src)) {
  console.error(`Could not find the datasource provider line in ${file}.`);
  process.exit(1);
}
const current = src.match(re)[2];
if (current !== provider) {
  writeFileSync(file, src.replace(re, `$1${provider}$3`));
  console.log(`prisma/schema.prisma provider: ${current} -> ${provider} (DB_PROVIDER=${choice})`);
  console.log("Migration history is per database. If you switched type, delete prisma/migrations and run `npm run db:migrate`.");
} else {
  console.log(`prisma/schema.prisma provider already "${provider}" (DB_PROVIDER=${choice})`);
}
