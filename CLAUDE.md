@AGENTS.md

# CLAUDE.md: Project Guidelines (Global Vertex Ltd website)

Public company website: Home (`/`), Contact (`/contact`), four divisions (01 `/apps` Mobile App Studio, 02 `/websites` Website Development,
03 `/saas` SaaS Products, 04 `/retail` Online Retail), Privacy Policy (`/privacy`), Terms & Conditions (`/terms`).
Every app, website and product currently shows the `PROJECT_STATUS` badge ("In Progress") from `src/lib/site.ts`.
Ported from `../0_sampleHtml/global_vertex_ltd.html` **without the admin panel** (no admin login, Trends Search
Engine or Print-on-Demand connector). There is no login and no protected area; do not add one unless asked.

## 1. Tech Stack & Core Decisions
- **Framework:** Next.js 16 (App Router) with **TypeScript** (`"strict": true`).
- **Database:** **MySQL by default**. It can be switched to **PostgreSQL** or **Supabase** (hosted PostgreSQL) by changing `DB_PROVIDER` in `.env.local` (see section 2). It stores early-access sign-ups from `/apps`.
- **ORM:** **Prisma 7** with driver adapters, for type-safe queries, migrations and SQL-injection protection. Never build SQL strings by hand. If raw SQL is needed, use the tagged template `prisma.$queryRaw\`...\`` (parameterised), never `$queryRawUnsafe` with user input.
- **Styling & UI:** **Tailwind CSS v4** + **shadcn/ui** (mobile-first, accessible primitives).
- **Validation:** **Zod** for all form inputs, Server Actions and API route payloads. Always `import { z } from "@/lib/zod"`, never from `"zod"`: it sets `jitless` before any schema is built, so Zod does not probe `eval` (the CSP blocks it and browsers report a violation).
- **Authentication:** none. If a protected area is ever needed, use **Auth.js (NextAuth v5)** with the Prisma adapter; never roll custom password auth.
- **Deployment:** Either **Docker + Nginx on the OVH server** (default for Global Vertex Ltd) or **Vercel**. Keep separate Preview/Staging and Production environments, each with its own database and secrets.

## 2. Database Switching (MySQL / PostgreSQL / Supabase)
The active database is chosen by one setting in `.env.local`:

```env
DB_PROVIDER="mysql"        # mysql | postgresql | supabase
DATABASE_URL="..."         # connection string matching DB_PROVIDER
```

How it works:
- `scripts/use-db.mjs` reads `DB_PROVIDER` and rewrites the single `provider = "..."` line in `prisma/schema.prisma` (Prisma does not allow env vars there). It runs automatically before `prisma generate`, `db:migrate` and `build`.
- `src/lib/db.ts` picks the matching driver adapter at runtime (`@prisma/adapter-mariadb` for MySQL, `@prisma/adapter-pg` for PostgreSQL/Supabase). The client is created lazily by `getDb()`, so pages that never touch the database build and render without database secrets.
- Supabase uses `provider = "postgresql"`. Runtime uses the pooled URL (`DATABASE_URL`, port 6543); migrations use `DIRECT_URL` (port 5432).

Rules for keeping the schema portable across all three:
- Only use native types that exist in both MySQL and PostgreSQL. `@db.Text` is fine (use it for long strings, since MySQL's default `String` is `VARCHAR(191)`). Avoid `@db.Uuid`, `@db.JsonB`, `@db.LongText`, `@db.TinyInt` and other single-database types.
- Prefer `String @id @default(cuid())` for IDs, `DateTime` for timestamps, `Json` for JSON.
- Avoid case-insensitive search modes and Postgres-only features (arrays, `mode: "insensitive"`) in shared code.
- Migration history is per database. When switching provider, delete `prisma/migrations/` and run `npm run db:migrate` against the new empty database.

## 3. Folder Structure
Follow Next.js App Router conventions strictly. Static assets live in `public/`; all source code lives in `src/`, organised by feature.

```text
├── public/                     # Static assets served at "/"
├── prisma/
│   ├── schema.prisma           # Data models; provider line set by scripts/use-db.mjs
│   └── migrations/             # Generated SQL migrations (commit these)
├── scripts/use-db.mjs          # Switches the Prisma provider from DB_PROVIDER
├── docker/                     # nginx.conf (HTTPS site), nginx.bootstrap.conf (before the first certificate), nginx-start.sh
├── src/
│   ├── app/
│   │   ├── (marketing)/        # Public pages: /, /apps, /websites, /saas, /retail, /privacy, /terms (+ header/footer layout)
│   │   ├── layout.tsx          # Root layout (fonts, metadata, Toaster)
│   │   ├── loading.tsx  error.tsx  not-found.tsx
│   │   ├── sitemap.ts  robots.ts
│   │   └── globals.css         # Tailwind import, design tokens, site utility classes
│   ├── components/
│   │   ├── ui/                 # shadcn/ui primitives
│   │   ├── layout/             # Navbar, MobileNav, Footer, CopyEmailButton
│   │   ├── legal/              # LegalPage layout (TOC + article) and PrintButton
│   │   ├── StatusBadge.tsx     # "In Progress" pill (label from PROJECT_STATUS)
│   │   └── BrandMark.tsx       # Logo
│   ├── features/
│   │   ├── apps/               # App catalogue data, AppsGrid (filter), AppIcon
│   │   ├── divisions/          # data.ts (4 divisions + websites/SaaS/retail items), DivisionHeader, ProjectGrid, DivisionPage
│   │   ├── contact/            # ContactForm (used on /contact and in EnquiryDialog), actions.ts, schema.ts
│   │   └── early-access/       # EarlyAccessDialog, actions.ts (Server Action), schema.ts (Zod; allowed names come from apps + "notify" projects)
│   ├── generated/prisma/       # Generated Prisma client (git-ignored)
│   ├── lib/
│   │   ├── site.ts             # siteUrl, company details (No. 16732736, address, email), PROJECT_STATUS, nav links
│   │   ├── zod.ts              # Zod with jitless config; import z from here
│   │   ├── submitSafely.ts     # Wraps form Server Actions: 429 / network errors become a form error, not the error page
│   │   ├── mail.ts             # sendToInbox: enquiry emails over SMTP (Gmail, STARTTLS)
│   │   ├── db.ts  env.ts  utils.ts
│   └── types/index.ts
├── prisma.config.ts  next.config.ts  Dockerfile  docker-compose.yml
├── .env.local                  # Local secrets (NEVER commit)
└── .env.example                # Template of required env vars (commit this)
```

Company details (Company No., registered office, email) live only in `src/lib/site.ts`. Change them there.

### Naming Conventions
- Folders & routes: `kebab-case`.
- React components: `PascalCase.tsx`.
- Utilities, hooks & actions: `camelCase.ts`.

## 4. Secrets & Environment Variables
- All secrets go in `.env.local` (local) or the server/hosting environment (production). Never hard-code them and never commit `.env.local`.
- Every new variable must be added to `.env.example` (with a dummy value) and to the Zod schema in `src/lib/env.ts`.
- Only variables prefixed `NEXT_PUBLIC_` reach the browser. Never put a secret behind `NEXT_PUBLIC_`.
- `NEXT_PUBLIC_SITE_URL` is baked in at **build** time (canonical links, Open Graph, `sitemap.xml`, `robots.txt`). Read it via `siteUrl` from `@/lib/site`. Production is `https://globalvertex.co.uk`, set by the `NEXT_PUBLIC_SITE_URL` build arg in `Dockerfile`/`docker-compose.yml`; `.env*` files never reach the Docker build.
- Read server env values through `getEnv()` from `@/lib/env`, not `process.env`, in application code.

## 5. Performance & Architecture
- **Default to React Server Components.** Add `"use client"` only at the lowest leaf that needs state, event handlers or browser APIs (today: Navbar links, MobileNav, AppsGrid, EarlyAccessDialog, CopyEmailButton, PrintButton).
- **Nested `layout.tsx` files** share persistent UI.
- **Optimise media & fonts:** always `next/image` and `next/font`.
- **Data access only on the server:** Prisma is imported only in `actions.ts`, `queries.ts`, route handlers and server components.

## 6. Responsive UI & Design Standards
Must render cleanly at 360px+, 768px+ and 1280px+ with zero horizontal overflow.
- **Mobile-first Tailwind.**
- **Design tokens first:** `obsidian`, `alabaster`, fonts (`font-display`, `font-sans`, `font-mono`) are defined in `globals.css` `@theme`. Site utilities: `fluid-hero`, `fluid-h1`, `fluid-h2`, `tap-target` (44px), `tap-cta` (48px), `safe-*`, `hero-mesh`, `bg-dot-grid`, `view-enter`, `no-print`, `print-full`.
- **Accessibility:** WCAG 2.1 AA contrast, visible focus rings, semantic HTML, 44×44px touch targets.
- **SEO & metadata:** export `metadata` in every public `page.tsx`; keep `sitemap.ts` and `robots.ts` in sync with `navLinks`.

## 7. Security Checklist
- Validate every Server Action and route handler input with Zod before touching the database.
- Public forms (contact/enquiry, early access) have no session; they use Zod, a honeypot field and generic error messages.
- Form rate limiting is in `docker/nginx.conf`: POST requests (Server Actions) are limited to ~5 per minute per IP (429 above that); GET is never limited. Forms wrap their action with `submitSafely` so a 429 shows a "please wait" toast. nginx must forward `Host $http_host` and `X-Forwarded-Host $http_host`, or Next.js rejects Server Actions whose Origin includes a port.
- Enquiries are saved first, then emailed; an email failure is logged and never shown to the visitor.
- nginx trusts `CF-Connecting-IP` only from Cloudflare's ranges, so the limit applies per visitor. nginx also handles HTTPS, HSTS and the www/HTTP redirects.
- Return generic error messages to the client; log details on the server.
- Security headers, including the Content Security Policy, are set in `next.config.ts`. The CSP uses the "without nonces" setup so pages stay static; keep new code free of third-party script/style/font hosts or add them to the CSP deliberately.

## 8. Commands
```bash
npm run dev          # start dev server (http://localhost:3000)
npm run db:use       # apply DB_PROVIDER to prisma/schema.prisma
npm run db:migrate   # create/apply a migration in development
npm run db:studio    # browse data (early-access sign-ups)
npm run build        # production build
npm run lint         # lint
docker compose up -d --build     # run the production stack on the OVH server
docker compose run --rm migrate  # apply migrations on the server
```
