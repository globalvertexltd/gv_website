# Global Vertex Ltd website

The public website of Global Vertex Ltd (Company No. 16732736), a UK company with four divisions: mobile apps, website development, SaaS products and online retail.
Built with Next.js 16 (App Router) + TypeScript, Prisma, Tailwind CSS, shadcn/ui and Zod.

Pages: **Home** (`/`), the four divisions **01 Mobile Apps** (`/apps`), **02 Website Development** (`/websites`), **03 SaaS Products** (`/saas`), **04 Online Retail** (`/retail`), plus **Contact** (`/contact`), **Privacy Policy** (`/privacy`) and **Terms & Conditions** (`/terms`).
It is a port of `../0_sampleHtml/global_vertex_ltd.html` with the admin panel removed.

The database stores two things:
- **Enquiries** (`ContactMessage` table) from the `/contact` page and every "Enquire About a Project" / "App Support" button.
- **Early-access sign-ups** (`EarlyAccessRequest` table) from the "Notify Me" buttons on the apps, SaaS and retail pages.

Read them with `npm run db:studio` (opens a browser view of the tables). Enquiries are also emailed to `CONTACT_TO` when the SMTP settings are filled in; early-access sign-ups are not. It is **MySQL by default** and can be switched to **PostgreSQL** or **Supabase** with one setting.

---

## 1. Quick start

```bash
# 1. Install dependencies
npm install

# 2. Create your local secrets file from the template
cp .env.example .env.local

# 3. Edit .env.local: set DB_PROVIDER and DATABASE_URL (see section 3)

# 4. Create the database tables
npm run db:migrate

# 5. Start the dev server
npm run dev                # http://localhost:3000
```

Requirements: Node.js 20.9+ (22 LTS recommended), and a running MySQL 8 / PostgreSQL 15+ database or a Supabase project.
For a quick local MySQL: `docker compose up -d db` (uncomment its `ports` line first).

The pages work without a database; only submitting the early-access form needs one.

---

## 2. Folder structure: what is what

| Path | What it is | Do you edit it? |
|---|---|---|
| `public/` | Static files served from `/` (favicon, images). | Yes, add assets here |
| `prisma/schema.prisma` | Database tables. The `provider` line is set automatically from `DB_PROVIDER`. | Yes, to add/change tables |
| `prisma/migrations/` | Generated SQL history of schema changes. | No, generated. Commit it |
| `prisma.config.ts` | Tells the Prisma CLI where the schema is and which URL to migrate. | Rarely |
| `scripts/use-db.mjs` | Switches the schema provider to match `DB_PROVIDER`. | No |
| `src/app/(marketing)/` | All public pages and their shared header/footer layout. The `(…)` brackets group routes without adding to the URL. | Yes |
| `src/app/layout.tsx` | Root HTML shell: fonts, metadata, toast container. | Sometimes |
| `src/app/loading.tsx`, `error.tsx`, `not-found.tsx` | Loading skeleton, error screen and 404 page. | Sometimes |
| `src/app/sitemap.ts`, `robots.ts` | Generated `sitemap.xml` and `robots.txt`. | When adding pages |
| `src/app/globals.css` | Tailwind import, brand colours, fonts and site utility classes. | Yes, for theming |
| `src/lib/site.ts` | **Company details** (name, Company No., registered office, email), top menu (`navLinks`), footer legal links (`legalLinks`), and `PROJECT_STATUS` (the default "In Progress" label; give one item its own `status` in its data file to override it, e.g. "Launching Soon"). | Yes |
| `src/features/divisions/data.ts` | The four divisions (numbers, titles, text) and the websites / SaaS products / retail lines listed on their pages. | Yes, to add or edit items |
| `src/components/ui/` | shadcn/ui building blocks. Added with `npx shadcn@latest add <name>`. | Rarely |
| `src/components/layout/` | Navbar, mobile menu, footer. | Yes |
| `src/components/legal/` | Shared layout for the Privacy and Terms pages. | Sometimes |
| `src/features/apps/` | App catalogue (`data.ts`), the filterable grid and app icons. | Yes, to add/edit apps |
| `src/features/early-access/` | Early-access form dialog, its Server Action and Zod schema. | Sometimes |
| `src/features/contact/` | Enquiry form (used on `/contact` and in the Enquire pop-ups), its Server Action and Zod schema. | Sometimes |
| `src/lib/db.ts` | The single Prisma client; picks the right driver for MySQL or Postgres. | No |
| `src/lib/env.ts` | Checks that every required env variable is present and valid. | When adding a secret |
| `src/generated/prisma/` | Auto-generated database client. | No, git-ignored |
| `Dockerfile`, `docker-compose.yml`, `docker/nginx.conf` | Production deployment on the OVH server. | When changing hosting |
| `.env.example` | List of every env variable with dummy values. | Yes, whenever you add a variable |
| `.env.local` | **Your real secrets.** | Yes, never commit |
| `CLAUDE.md` | Coding rules for Claude Code and developers. | When conventions change |

---

## 3. Secrets: where to put them

All secrets live in **`.env.local`** in the project root (same folder as `package.json`).
It is listed in `.gitignore` and must **never** be committed. `.env.example` is the committed template.

| Variable | What it is | Where to get it |
|---|---|---|
| `DB_PROVIDER` | Which database: `mysql`, `postgresql` or `supabase` | Your choice (default `mysql`) |
| `DATABASE_URL` | Database connection string used by the app | Your DB server / Supabase dashboard |
| `DIRECT_URL` | Supabase only: direct connection used for migrations | Supabase > Connect > ORMs |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, used in `sitemap.xml` and `robots.txt` | Your domain |

### Example `.env.local`

```env
DB_PROVIDER="mysql"
DATABASE_URL="mysql://app_user:S3cret%40pass@localhost:3306/app_db"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

### Adding a new API key
1. Add it to `.env.local` with the real value.
2. Add it to `.env.example` with an empty or dummy value.
3. Add it to the schema in `src/lib/env.ts` so the app fails fast if it is missing.
4. Use it in server code via `getEnv().MY_API_KEY` from `@/lib/env`.
5. Add it to the production environment (`.env` on the server plus the `environment` list in `docker-compose.yml`, or Vercel project settings).

### Production secrets
- **OVH / Docker:** put them in `.env` on the server (next to `docker-compose.yml`, `chmod 600`, not in Git).
- **Vercel:** Project > Settings > Environment Variables, separately for Preview and Production.

---

## 4. Switching the database

Change **two lines** in `.env.local`, then regenerate:

```env
DB_PROVIDER="postgresql"     # mysql | postgresql | supabase
DATABASE_URL="postgresql://app_user:CHANGE_ME@localhost:5432/app_db?schema=public"
```

```bash
npm run db:use        # rewrites the provider line in prisma/schema.prisma
rm -rf prisma/migrations   # migration history is per database type
npm run db:migrate    # creates tables in the new database
```

| `DB_PROVIDER` | `DATABASE_URL` format | Extra |
|---|---|---|
| `mysql` (default) | `mysql://USER:PASSWORD@HOST:3306/DB_NAME` | MySQL 8+ or MariaDB 10.6+ |
| `postgresql` | `postgresql://USER:PASSWORD@HOST:5432/DB_NAME?schema=public` | Postgres 15+, Neon, etc. |
| `supabase` | `postgresql://postgres.REF:PASSWORD@aws-0-REGION.pooler.supabase.com:6543/postgres` | Also set `DIRECT_URL` (same host, port `5432`) for migrations |

---

## 5. Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` / `npm start` | Production build / run |
| `npm run lint` | Lint the code |
| `npm run db:use` | Apply `DB_PROVIDER` to the Prisma schema |
| `npm run db:generate` | Regenerate the Prisma client |
| `npm run db:migrate` | Create & apply a migration (development) |
| `npm run db:deploy` | Apply existing migrations (production) |
| `npm run db:studio` | Open Prisma Studio to read enquiries and early-access sign-ups |

---

## 6. Deployment

### Option A: OVH server with Docker + Nginx
Visitors reach Cloudflare, which connects to nginx on the server over HTTPS, which passes requests to the app.

**First deployment**
```bash
git clone https://github.com/globalvertexltd/gv_website.git && cd gv_website
nano .env && chmod 600 .env          # see "Production server" in .env.example
docker compose up -d --build         # until a certificate exists, nginx only answers Let's Encrypt
docker compose run --rm migrate      # creates the tables

# Once the DNS A records for @ and www point at this server:
docker compose run --rm --entrypoint certbot certbot certonly --webroot -w /var/www/certbot \
  --cert-name globalvertex.co.uk -d globalvertex.co.uk -d www.globalvertex.co.uk \
  --email globalvertexltd@gmail.com --agree-tos --no-eff-email
```
nginx switches to HTTPS within a minute (`docker/nginx-start.sh`). Then set Cloudflare to **Proxied** with SSL/TLS mode **Full (strict)**. The `certbot` service renews the certificate and nginx picks up the new one by itself.

**Updates**
```bash
git pull
docker compose --profile tools build
docker compose run --rm migrate
docker compose up -d
```

The database has no published port, so only the other containers can reach it. Add an `A` record only, not `AAAA`: over IPv6, Docker hides the real visitor address from nginx.

### Option B: Vercel
1. Import the Git repo in Vercel.
2. Add every variable from `.env.example` under Settings > Environment Variables.
3. Use a hosted database (Supabase, Neon, or a MySQL server reachable from the internet).
4. Run `npx prisma migrate deploy` in the build command or a CI step.

---

## 7. Before going live
- Set `NEXT_PUBLIC_SITE_URL` to the real domain.
- Have the Privacy Policy and Terms reviewed by a solicitor. The website-development and SaaS sections (and the retention periods in Privacy section 9) are reasonable starting points, not legal advice.
- Set up regular database backups (`mysqldump` from the `db` container, copied off the server).
- When RemindMe is live on Google Play, set `googlePlay.live` to `true` in `src/features/apps/data.ts`. This shows its Google Play button.
- When an app, site or product launches, change `PROJECT_STATUS` in `src/lib/site.ts` (or give that item its own status).
