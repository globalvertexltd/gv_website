# Architecture and Deployment Guide: globalvertex.co.uk

How the website gets from GitHub to the live server, how each part works, and the commands to do every step by hand.
Describes the setup as of 28 December 2026.

**Before you start**
- Replace `SERVER_IP` with the server's IP address. It is left out on purpose: the GitHub repository is public and Cloudflare hides the address.
- No passwords are in this file. They are only in `/home/ubuntu/gv_website/.env` on the server.
- Commands marked **[PC]** run in PowerShell on your computer. All others run on the server, after logging in:

```powershell
# [PC] log in to the server
ssh -i $HOME\.ssh\gv_ovh ubuntu@SERVER_IP
```

## The whole picture

```text
Visitor's browser
      |  HTTPS
Cloudflare            DNS, hides the server address, SSL mode Full (strict)
      |  HTTPS
OVH server (Ubuntu 22.04, firewall allows only ports 22, 80, 443)
      |
      |  Docker network: gv_website_default
      +-- nginx     ports 80 and 443    HTTPS, redirects, form limit
      |     |
      +-- app       port 3000 (private) the website (Next.js)
      |     |  \
      |     |   +--> smtp.gmail.com:587  emails each enquiry
      +-- db        port 3306 (private) MySQL 8.4
      +-- certbot                       renews the HTTPS certificate
```

When someone sends the contact form: nginx checks the form limit, the app checks the input, saves it in MySQL, then emails it through Gmail. If the email fails, the message is still in MySQL.

---

# A. From GitHub to a running website

## A1. Get the code onto the server

| | |
|---|---|
| GitHub | https://github.com/globalvertexltd/gv_website (branch `main`) |
| Folder on the server | `/home/ubuntu/gv_website` |

```bash
cd ~
git clone https://github.com/globalvertexltd/gv_website.git
cd ~/gv_website
git log -1 --oneline      # shows which version you have
```

`git clone` is only for the first time. After that use `git pull` (see A7).

## A2. Create the password file (first time only)

Docker Compose reads all settings from `/home/ubuntu/gv_website/.env`. Git ignores this file, so it never reaches GitHub.

**Do not repeat this on the running server.** MySQL keeps the passwords it was first started with, so new ones here would lock the website out of its database.

```bash
cd ~/gv_website
umask 077
printf "MYSQL_PASSWORD=%s\nMYSQL_ROOT_PASSWORD=%s\nSMTP_USER=globalvertexltd@gmail.com\n" \
  "$(openssl rand -hex 24)" "$(openssl rand -hex 24)" > .env
chmod 600 .env
nano .env     # add this line, with the 16-letter Google app password:
              # SMTP_PASSWORD='abcdefghijklmnop'
```

To change only the Gmail app password later:

```bash
bash ~/set-app-password.sh                    # hidden input, then checks it with Gmail
cd ~/gv_website && docker compose up -d       # restart the app with the new password
```

`set-app-password.sh` exists only on the server, not in GitHub.

## A3. Build the images

```bash
cd ~/gv_website
docker compose --profile tools build     # builds app and migrate (about 3 minutes)
docker images                            # lists them
```

| Image | Where it comes from | Size | Used for |
|---|---|---|---|
| `gv_website-app:latest` | Built on the server from `Dockerfile` | 315 MB | The website |
| `gv_website-migrate:latest` | Built on the server (the `builder` stage) | 2.2 GB | Creating and updating tables |
| `mysql:8.4` | Docker Hub | 1.1 GB | Database |
| `nginx:alpine` | Docker Hub | 103 MB | Web server |
| `certbot/certbot:latest` | Docker Hub | 297 MB | HTTPS certificate |

**Where images are stored:** inside Docker's own storage on the server (`/var/lib/containerd` and `/var/lib/docker`). They are not ordinary files. Always manage them with `docker` commands and never edit those folders.

`hello-world` and `nginx:latest` are left over from before this project and are not used by it.

## A4. Start the containers

```bash
cd ~/gv_website
docker compose up -d       # start everything in the background
docker compose ps          # show what is running
```

| Container | Job | Reachable from the internet |
|---|---|---|
| `gv_website-nginx-1` | HTTPS, redirects, form limit; passes requests to the app | Yes: 80 and 443 |
| `gv_website-app-1` | The website | No |
| `gv_website-db-1` | MySQL | No |
| `gv_website-certbot-1` | Checks twice a day whether the certificate needs renewing | No |

`migrate` is not in this list because it runs once and stops. All four containers start again by themselves after a crash or a server reboot, unless you stopped them yourself.

Everyday commands:

```bash
docker compose logs --tail 50 app        # recent website messages and errors
docker compose logs -f nginx             # watch visits live (Ctrl+C to leave)
docker compose restart app               # restart one container
docker compose stop                      # stop the website, keep all data
docker compose up -d                     # start it again
```

**Never run `docker compose down -v`.** The `-v` permanently deletes the database and the certificate.

## A5. MySQL and the tables

| | |
|---|---|
| Container | `gv_website-db-1` (service name `db`) |
| Database | `app_db` |
| Users | `app_user` (used by the website), `root` (admin) |
| Data on the server | Docker volume `gv_website_db-data`, in `/var/lib/docker/volumes/gv_website_db-data/_data` |

**How it is created**
1. The first time the `db` container starts, MySQL creates the database `app_db` and `app_user` from the settings in `docker-compose.yml` and `.env`.
2. The tables are created by the `migrate` command, which runs the SQL files in `prisma/migrations/`:

```bash
cd ~/gv_website
docker compose run --rm migrate                                # create or update tables
docker compose run --rm migrate npx prisma migrate status      # check: "Database schema is up to date!"
```

It is safe to run again. It skips anything already done and keeps your data.

| Table | Contents |
|---|---|
| `ContactMessage` | Contact form: id, name, email, topic, company, message, createdAt |
| `EarlyAccessRequest` | Early-access sign-ups: id, email, appName, platform, createdAt |
| `_prisma_migrations` | Prisma's list of SQL files already run. Do not edit |

**To change a table:** edit `prisma/schema.prisma` on your PC, run `npm run db:migrate` (needs a local MySQL), push to GitHub, then follow A7.

**By hand, for a MySQL that is not in Docker:** `python scripts/create_db.py` creates the database, user and tables. The live server does not need it.

## A6. Look at the data in MySQL

**Option 1: on the server**

```bash
cd ~/gv_website
docker compose exec db sh -c 'MYSQL_PWD="$MYSQL_PASSWORD" mysql -uapp_user app_db'
```

The password is read inside the container, so you don't type it. At the `mysql>` prompt:

```sql
SHOW TABLES;
SELECT createdAt, name, email, topic, message FROM ContactMessage ORDER BY createdAt DESC LIMIT 20;
SELECT createdAt, email, appName, platform FROM EarlyAccessRequest ORDER BY createdAt DESC LIMIT 20;
EXIT;
```

**Option 2: MySQL Workbench on your PC, through a private SSH tunnel**

```bash
# On the server: get the database container's address (it can change after a restart)
docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' gv_website-db-1
# and the password for app_user (keep it private)
grep '^MYSQL_PASSWORD=' ~/gv_website/.env
```

```powershell
# [PC] keep this window open; put the address from above in place of DB_ADDRESS
ssh -i $HOME\.ssh\gv_ovh -N -L 3307:DB_ADDRESS:3306 ubuntu@SERVER_IP
```

In Workbench connect to host `127.0.0.1`, port `3307`, user `app_user`, database `app_db`.

Never add a `ports:` line to `db` in `docker-compose.yml` on the server. Docker bypasses the firewall, so that could put the database on the internet.

## A7. Put a new version live

```powershell
# [PC] send your changes to GitHub
git add -A
git status                 # check that no password file is listed
git commit -m "Describe the change"
git push
```

```bash
# On the server
cd ~/gv_website
docker tag gv_website-app:latest gv_website-app:previous    # keep the old version
git pull
docker compose --profile tools build
docker compose run --rm migrate
docker compose up -d
docker compose ps
```

**If the new version is broken**, go back to the old one. This does not undo table changes.

```bash
docker tag gv_website-app:previous gv_website-app:latest
docker compose up -d
```

If you changed a file in `docker/` (nginx), also run `docker compose restart nginx`.

---

# Your other questions

## Can the image be saved somewhere, so that the server only pulls it?

**Yes, but it is not set up yet.** Today the server downloads the code and builds the image itself. You could store the image in a registry such as GitHub Container Registry (`ghcr.io`) or Docker Hub.

| | Now: build on the server | With a registry |
|---|---|---|
| Server needs | The full code, and memory to build | `docker-compose.yml`, `docker/` and `.env` |
| Going back to an old version | Only if you kept the image | Pull any older tag |
| Extra work | None | A registry login and one more push |

The steps below have **not been tested** on this project.

1. On GitHub (as `globalvertexltd`) create a token: **Settings > Developer settings > Personal access tokens > Tokens (classic)**, with `write:packages`.
2. Build and push. Your PC is short of memory, so do this on the server or with GitHub Actions:

```bash
cd ~/gv_website
docker login ghcr.io -u globalvertexltd          # paste the token as the password
docker compose --profile tools build
V=$(git rev-parse --short HEAD)                  # version = commit id
for n in app migrate; do
  docker tag gv_website-$n:latest ghcr.io/globalvertexltd/gv_website-$n:$V
  docker tag gv_website-$n:latest ghcr.io/globalvertexltd/gv_website-$n:latest
  docker push ghcr.io/globalvertexltd/gv_website-$n:$V
  docker push ghcr.io/globalvertexltd/gv_website-$n:latest
done
```

3. In `docker-compose.yml`, add an `image:` line to each service:

```yaml
  app:
    image: ghcr.io/globalvertexltd/gv_website-app:${APP_TAG:-latest}
  migrate:
    image: ghcr.io/globalvertexltd/gv_website-migrate:${APP_TAG:-latest}
```

4. From then on, updating the server is:

```bash
docker compose --profile tools pull app migrate
docker compose run --rm migrate
docker compose up -d
```

The image contains no passwords, because `.dockerignore` leaves out `.env` files. Keep the package private anyway.

**Without a registry**, you can save the image as a file:

```bash
docker save gv_website-app:latest | gzip > ~/gv_website-app.tar.gz     # save
gunzip -c ~/gv_website-app.tar.gz | docker load                        # load it on another server
```

## Is the image tagged `latest`?

**Yes.** Docker Compose names it `gv_website-app:latest`. But `latest` is only a label that means "the last one built here":
- It does not update by itself. You get a new version only after `git pull` and `build`.
- Each build moves the label to the new image, so the old one is hard to find. That is why A7 tags it `previous` first.
- With a registry, also use a version tag, such as the commit id, so you always know what is running.

The database is fixed to the `mysql:8.4` series on purpose, so it never jumps to a new major version by accident.

## Where is the MySQL backup, and how do I pull it?

**There is no automatic backup yet.** The only copy of the data is in the Docker volume on the server. Until backups are set up, make one by hand:

```bash
# 1. On the server: create a backup
mkdir -p ~/backups && chmod 700 ~/backups
cd ~/gv_website
F=~/backups/app_db_$(date +%F_%H%M).sql.gz
docker compose exec -T db sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysqldump -uroot --single-transaction --no-tablespaces app_db' | gzip > "$F"
chmod 600 "$F"
gunzip -c "$F" | tail -1      # must say "-- Dump completed on ..."
```

```powershell
# 2. [PC] copy the backups to your computer
mkdir $HOME\gv_backups -Force
scp -i $HOME\.ssh\gv_ovh "ubuntu@SERVER_IP:backups/*.sql.gz" $HOME\gv_backups\
```

Backups contain visitors' names and emails. Keep them private, outside the project folder, and delete old ones.

**Restore.** This **replaces** everything in the live tables with the backup, so make a fresh backup first:

```bash
cd ~/gv_website
docker compose stop app
gunzip -c ~/backups/FILE_NAME.sql.gz | docker compose exec -T db sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysql -uroot app_db'
docker compose start app
```

The backup and restore were tested on 28 December 2026 using a temporary MySQL container, and the row counts matched the live database.

---

# B. nginx, HTTPS and Cloudflare

## B1. nginx: what was changed

Files are in `docker/`. The nginx container reads them from there, so they are not built into an image.

| File | Purpose |
|---|---|
| `nginx.conf` | The live HTTPS website |
| `nginx.bootstrap.conf` | Used only before the first certificate exists; answers Let's Encrypt and shows 503 to everyone else |
| `nginx-start.sh` | Picks one of the two, and reloads nginx when the certificate changes (checks every minute) |

1. **HTTPS:** uses the Let's Encrypt certificate and allows only TLS 1.2 and 1.3.
2. **Redirects:** HTTP and `www` go to `https://globalvertex.co.uk`, keeping the page address.
3. **Real visitor address:** behind Cloudflare, every visitor would appear to have a Cloudflare address and would share one form limit. nginx now reads the real address from Cloudflare's `CF-Connecting-IP` header, and trusts it only when the connection comes from Cloudflare's own address ranges.
4. **Form limit:** 5 quick form submissions per visitor, then about one every 12 seconds. Extra ones get error 429 and a "please wait" message. Viewing pages is never limited.
5. **HSTS:** browsers remember for 30 days to use only HTTPS.
6. **Unknown names:** requests for any other name, or the bare IP address, are dropped.

Apply a change to nginx:

```bash
cd ~/gv_website
git pull
docker compose restart nginx
docker compose exec nginx nginx -t        # must say "syntax is ok"
docker compose logs --tail 20 nginx
```

## B2. Going live: the order used

**Step 1. DNS records.** In Cloudflare **DNS > Records**, added as **DNS only** (grey cloud) first, so Let's Encrypt could reach the server directly:

| Type | Name | Value |
|---|---|---|
| A | `@` | `SERVER_IP` |
| A | `www` | `SERVER_IP` |

The MX, TXT (SPF) and autodiscover records were not changed. Do not add an AAAA (IPv6) record: Docker would hide the real address of the connection, and the form limit would stop working per visitor.

**Step 2. Certificate.** Practice first, then the real one:

```bash
cd ~/gv_website
# practice (nothing is saved)
docker compose run --rm --entrypoint certbot certbot certonly --webroot -w /var/www/certbot \
  --cert-name globalvertex.co.uk -d globalvertex.co.uk -d www.globalvertex.co.uk \
  --email globalvertexltd@gmail.com --agree-tos --no-eff-email --dry-run
# real: the same command without --dry-run
docker compose run --rm --entrypoint certbot certbot certonly --webroot -w /var/www/certbot \
  --cert-name globalvertex.co.uk -d globalvertex.co.uk -d www.globalvertex.co.uk \
  --email globalvertexltd@gmail.com --agree-tos --no-eff-email
```

nginx switches to HTTPS within a minute. The certificate is stored in the Docker volume `gv_website_letsencrypt`.

**Step 3. Cloudflare settings, in this order**
1. **SSL/TLS > Overview:** **Full (strict)**. Set this before turning on the proxy. "Flexible" would cause an endless redirect.
2. **Email Address Obfuscation:** off. It rewrites the email addresses in the pages, which can cause errors on this site.
3. **DNS > Records:** `@` and `www` changed to **Proxied** (orange cloud).

**Step 4. Renewal.** Automatic. The first certificate lasts until 27 March 2027, and certbot renews it before then. To test renewal:

```bash
docker compose exec certbot certbot renew --dry-run --no-random-sleep-on-renew
docker compose exec certbot certbot certificates      # shows the expiry date
```

**Step 5. Check from your PC**

```powershell
# [PC]
curl.exe -I https://globalvertex.co.uk          # 200
curl.exe -I http://www.globalvertex.co.uk/apps  # 301 to https://globalvertex.co.uk/apps
```

## B3. Server security

1. Deleted the old, unused `nginx` container and the `~/nginx` folder.
2. Installed all pending Ubuntu and Docker updates and rebooted.
3. Turned on the firewall, allowing SSH first:

```bash
sudo ufw allow 22/tcp comment SSH        # always first, or you lock yourself out
sudo ufw allow 80/tcp comment HTTP
sudo ufw allow 443/tcp comment HTTPS
sudo ufw default deny incoming
sudo ufw enable
sudo ufw status verbose
```

Ports published by Docker bypass this firewall. The database is private because `docker-compose.yml` does not publish its port.

---

# C. Project structure

Built with Next.js 16, TypeScript, Tailwind CSS, Prisma 7 and MySQL 8.4.

```text
gv_website/
├── src/                        All website code
│   ├── app/                    Pages: each folder is a web address
│   │   ├── (marketing)/        Home, apps, websites, saas, retail, contact, privacy, terms
│   │   ├── layout.tsx          Outer frame of every page (fonts, page titles)
│   │   ├── globals.css         Colours, fonts and shared styles
│   │   ├── error.tsx  not-found.tsx  loading.tsx
│   │   └── sitemap.ts  robots.ts      For search engines
│   ├── components/             Shared pieces of the pages
│   │   ├── ui/                 Buttons, inputs, dialogs
│   │   ├── layout/             Menu and footer
│   │   ├── legal/              Layout of the privacy and terms pages
│   │   └── home/               App preview on the home page
│   ├── features/               One folder per feature: its form, checks and server code
│   │   ├── contact/            Contact form: saves to MySQL, then sends the email
│   │   ├── early-access/       Early-access sign-up form
│   │   ├── apps/               App list (data.ts) and grid
│   │   └── divisions/          Text and items for the business divisions (data.ts)
│   ├── lib/                    Shared tools
│   │   ├── site.ts             Company name, address, email, menu links
│   │   ├── db.ts               Database connection
│   │   ├── mail.ts             Sends email through Gmail
│   │   ├── env.ts              Checks the settings and passwords
│   │   └── submitSafely.ts  utils.ts  zod.ts
│   └── types/                  Shared TypeScript types
├── prisma/
│   ├── schema.prisma           Definition of the tables
│   └── migrations/             SQL files that create the tables
├── docker/                     nginx settings and start script (section B)
├── scripts/
│   ├── use-db.mjs              Switches between MySQL and PostgreSQL
│   └── create_db.py            Creates database and tables by hand
├── public/                     Images and other files served as they are
├── Dockerfile                  Recipe for the website image
├── docker-compose.yml          Defines the containers, network and volumes
├── next.config.ts              Next.js settings and security headers
├── prisma.config.ts            Prisma settings
├── package.json                Libraries and npm commands
├── .env.example                List of settings, without real passwords
├── README.md                   Setup guide for developers
├── CLAUDE.md  AGENTS.md        Rules for AI coding assistants
└── Architecht.md               This document
```

**Never commit:** `.env` (server passwords) and `.env.local` (your PC's passwords). Git ignores both.

**Created automatically, not in GitHub:** `node_modules/` (libraries), `.next/` (built site), `src/generated/` (Prisma code).

| To change | Edit |
|---|---|
| Company details, contact email, menu | `src/lib/site.ts` |
| List of apps | `src/features/apps/data.ts` |
| Websites, SaaS and retail items | `src/features/divisions/data.ts` |
| Contact form topics and rules | `src/features/contact/schema.ts` |
| Privacy policy or terms | `src/app/(marketing)/privacy/page.tsx`, `src/app/(marketing)/terms/page.tsx` |
| RemindMe privacy policy or terms | Change the text in the RemindMe project, run its `tools/make_web_pages.py`, then copy the pages here |
| Show the RemindMe Google Play button | Set `googlePlay.live` to `true` in `src/features/apps/data.ts` |
| AdMob seller file (`/app-ads.txt`) | `public/app-ads.txt` |
| Table columns | `prisma/schema.prisma`, then create a migration (A5) |
| Redirects or form limit | `docker/nginx.conf` |

---

# What Claude did, in order

1. **Tested** the website: all pages at phone, tablet and desktop sizes, forms, links, accessibility and security.
2. **Wrote** `scripts/create_db.py`, and committed the project to GitHub.
3. **Changed the code for production:** Gmail notifications, HTTPS, redirects, the real visitor address fix, certificate renewal, passwords from `.env`, and Next.js 16.5.3.
4. **Set up the server:** removed the old nginx, downloaded the code, created `.env`, built the images, started the containers and created the tables.
5. **Went live:** got the certificate after you added the DNS records, then tested everything through Cloudflare.
6. **Secured the server:** updates, firewall and reboot, then checked everything again.

# Still to do

- [ ] Automatic MySQL backups, with copies kept off the server
- [ ] Turn off SSH password login, so only the key works (keep a safe copy of `gv_ovh` first)
- [ ] Two accessibility fixes: contrast of "Streak 5" on the home page, and an underline for one link on the privacy page
- [ ] The privacy page says the site honours Global Privacy Control, but there is no code for it
- [ ] Solicitor's review of the Privacy Policy and Terms
