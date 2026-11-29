# Deploy (Cloudflare Workers + D1)

Stack: Next.js 15 via OpenNext (`@opennextjs/cloudflare`) on Workers, Cloudflare D1 (SQLite) with Drizzle, admin password as a Worker secret. R2 (documents) is only needed once online purchase is switched on.

## Release (since 2026-11-18, `D:\core-process\AGENTS.md` step 4)

Production changes only through a frozen candidate and Nithi's GO line. Nothing else deploys: not a push to `main`, not `npm run deploy`, not `wrangler deploy`.

1. Commit. Then, from the project folder: `node scripts/candidate.mjs`. It runs `npm test`, then `npm run cf:build`, and freezes `worker.ts`, `lib/edge.ts`, `.open-next/` (with the assets and prebuilt-page cache), `wrangler.jsonc`, `migrations/`, `package.json` and `package-lock.json` in `release-candidates/<id>/`. It prints `GO deploy <id> index <sha256>`. It prints no GO line for uncommitted code.
2. Nithi sends the GO line. The owner runs `node scripts/deploy.mjs <id> <sha256>`. It re-hashes the frozen folder and runs `wrangler deploy` from it. It strips `CLOUDFLARE_API_TOKEN` and uses the owner's Wrangler login (gopanther.th account `94ae8d1f…`). Then it updates `Live:` in `CLEAR.md`.
3. Rollback: Nithi sends `GO rollback <id>`, and the owner runs `node scripts/deploy.mjs <id> --rollback`. That redeploys that frozen folder; it does not call `wrangler rollback`. Only candidates that were live before qualify (`release-candidates/live-history.log`).

Settings in `release.config.json`: `target` `worker`, `workerName` `unlimit-insure`, `out` `.open-next/assets` (must equal `assets.directory`).

- **`release-candidates/` is git-ignored** (~46 MB per candidate). Back up the folder; rollback needs it.
- **Dry run without deploying:** from `release-candidates/<id>/`, run `node ../../node_modules/wrangler/bin/wrangler.js deploy --dry-run --config wrangler.jsonc --outdir <temp>`. The first candidate, `20261118-ef75bea-1`, bundled 233 asset files, 1.67 MB gzip, with bindings DB, ASSETS and PURCHASE_ENABLED.
- **`JOURNEY_REDIRECTS` (`wrangler.jsonc` vars, CLEAR row 41):** `"1"` while no insurance products are published. `worker.ts` then answers `/quote`, `/quote/results`, `/compare` and `/plans/*` with the advisor redirect itself (~1 ms CPU instead of 22–37 ms). The change that publishes real products must set it to `"0"`, or those pages stay redirects. `/buy/*` follows `PURCHASE_ENABLED` instead.
- **`/advisor` is prebuilt** (row 42): the browser reads the car and plan picks from the URL; `worker.ts` adds `X-Robots-Tag: noindex` when the URL has any.
- **D1 migrations are not part of a deploy.** `deploy.mjs` never runs `--remote` or `d1`. A change that adds a file under `migrations/` needs Nithi's explicit yes to run `npm run db:migrate:remote` before the GO deploy. Write it in the batch reply next to the GO line.
- **Next.js 16** (C13, 2026-11-18): Next 16.4.6 with `@opennextjs/cloudflare` 1.20.16; `--dangerouslyUseUnsupportedNextVersion` is gone. OpenNext 1.20.6 with Next 16 gave 500 on every dynamic page (`preview-props.json`), so keep OpenNext at 1.20.16 or later.
- **Untracked files that affect a build:**
  - `.open-next/` and `.next/` are rebuilt by `cf:build`.
  - `.dev.vars` is local only and never uploaded.
  - A copied `.wrangler/` from another checkout can serve stale cache locally; copy only `.wrangler/state/v3/d1`.
  - `release-candidates/`.
- **Local preview caveat:** on `wrangler dev`, a server-action redirect fetches its page from `SITE_URL` (the live site), so admin pages break after a form submit locally. Production is fine. `e2e:shop` reloads the target; see `docs/progress.md`, 2026-11-18.

### Workers Builds auto-deploy: still on (as of 2026-11-29)

On 2026-11-29 Nithi changed a setting in the dashboard, but the next push (`55738af`) still started a build. Builds on `main` have failed at the deploy step since 2026-11-26 (Cloudflare's own `opennextjs-cloudflare deploy`), so the live site has only changed through `scripts/deploy.mjs`, but a later build could succeed and go live without a GO line. Until it is fully off, nobody pushes to `main` without Nithi's yes. To switch it off:

Cloudflare dashboard → **Workers & Pages** → **unlimit-insure** → **Settings** → **Build** → Git repository `gopantherth-sketch/unlimit-insure` → **Disconnect** (or, under Branch control, turn off automatic production deployments for `main`).

## Live

- Production: https://unlimitinsure.com (account `94ae8d1f7781195ee6756040995a97fc`). `worker.ts` redirects http and `www` to it; the workers.dev address is off (`workers_dev: false`).
- D1 `unlimit-insure`: `10bc6601-2379-4a44-b8ee-8ff48d897fcb` (APAC), migration `0000_init` applied, MOCK catalogue seeded
- Admin secrets: set with `wrangler secret put` (see step 4 below)

## Go live now (Core checklist)

History: done 2026-09-26 (C1). Its deploy step is replaced by **Release** above; do not use `npm run deploy` or the dashboard retry.

The Worker and D1 database already exist. Online purchase is **off** (`PURCHASE_ENABLED=false` in `wrangler.jsonc`), so no R2 bucket is needed: "select plan" buttons go to the advisor form and `/buy` redirects there.

Run in the project folder on the PC (after `git pull` and `npm install`):

1. `npm run db:migrate:remote` — applies `0001_event_counts`, `0002_admin_users`, `0003_applications`. Answer yes.
2. Secrets (type the values when prompted; never paste them in chat):
   - `npx wrangler secret put ADMIN_USERNAME`
   - `npx wrangler secret put ADMIN_PASSWORD` (12+ characters)
   - `npx wrangler secret put SESSION_SECRET` (random, 32+ characters; recommended)
3. Deploy, either way:
   - Dashboard → Workers & Pages → unlimit-insure → Settings → Build: build command `npx opennextjs-cloudflare build --dangerouslyUseUnsupportedNextVersion`, deploy command `npx opennextjs-cloudflare deploy`, branch `main`, then retry the latest build; or
   - from the PC: `npm run deploy`.
4. Check on the live URL: homepage loads; quote journey reaches results; "เลือกแผนนี้" opens the advisor form; submit a test advisor request; log in at `/admin/login` and see the lead; delete nothing.
5. Report back: live URL, which checks passed, any error text.

## Switch on online purchase (later)

Only when real products are imported and verified, the broker licence wording is confirmed and the receiving account is known.

1. Enable R2 on the account (dashboard → R2), then `npx wrangler r2 bucket create unlimit-insure-docs`.
2. In `wrangler.jsonc`: uncomment `r2_buckets` and set `"PURCHASE_ENABLED": "true"` (PM commits this).
3. Owner: admin → ตั้งค่า → enter the receiving account and PromptPay ID.
4. Deploy. Buttons switch from the advisor form to the online application.

## Admin accounts

- **Break-glass owner**: `ADMIN_USERNAME` / `ADMIN_PASSWORD` secrets. Always an owner, not stored in D1, so the team can't be locked out. Use it to create personal accounts, then keep it for emergencies. Rotating `ADMIN_PASSWORD` ends its sessions.
- **Personal accounts**: `/admin/users` (owners only). Roles: **owner** (manage users, verify and publish products) and **staff** (leads, import drafts). New and reset passwords are temporary; the user must set their own at next login. Disabling a user or resetting their password ends their sessions immediately.
- **Signing key**: sessions are signed with `SESSION_SECRET` (optional secret, 32+ characters) or, if unset, `ADMIN_PASSWORD`. Setting `SESSION_SECRET` means rotating the break-glass password no longer signs out personal accounts. `npx wrangler secret put SESSION_SECRET`.
- **Passwords** are PBKDF2-SHA256, 100,000 iterations (the Workers maximum), per-user salt. On the Workers Free plan (10 ms CPU per request) a personal-account login can exceed the CPU limit; if logins fail with "exceeded CPU", move to Workers Paid or ask the PM to lower the iteration count (stored per hash, so existing passwords keep working). The break-glass login doesn't hash and is unaffected.

## Automatic deploys from GitHub (retired 2026-11-18)

History only: releases go through **Release** above, and this auto-deploy is still to be switched off (see above). Before that, the Worker was connected to `gopantherth-sketch/unlimit-insure`. In the dashboard (Workers & Pages → unlimit-insure → Settings → Build) set:

- Build command: `npx opennextjs-cloudflare build --dangerouslyUseUnsupportedNextVersion`
- Deploy command: `npx opennextjs-cloudflare deploy`
- Production branch: `main`

Git builds do **not** apply D1 migrations. Pending as of this commit: `0001_event_counts`, `0002_admin_users`, `0003_applications` — run `npm run db:migrate:remote` (applies whatever is pending). When a change adds a file under `migrations/`, run `npm run db:migrate:remote` before (or right after) the push that needs it.

## Local

```bash
npm install
cp .dev.vars.example .dev.vars        # set ADMIN_PASSWORD (12+ chars)
npm run db:migrate:local              # creates local D1 under .wrangler/
npm run db:seed:build && npm run db:seed:local   # MOCK catalogue
npm run dev                           # http://localhost:3000, local D1 binding
npm run preview                       # production build in the Workers runtime (http://localhost:8787)
```

## First production deploy

1. Create the database: `npx wrangler d1 create unlimit-insure` and put the printed `database_id` into `wrangler.jsonc`.
2. Apply migrations: `npm run db:migrate:remote`.
3. Load the catalogue: mock for a preview (`npm run db:seed:remote`) or the real import once verified data exists.
4. Document storage: only when switching on online purchase (see above).
5. Secrets: `npx wrangler secret put ADMIN_USERNAME` and `npx wrangler secret put ADMIN_PASSWORD`. Optional `SESSION_SECRET` (32+ chars) signs admin and customer-tracking cookies; without it `ADMIN_PASSWORD` is used, so rotating the password also logs customers out of their tracking pages (their private link + phone check still works).
6. Deploy: `npm run deploy`, or connect the GitHub repo in the dashboard (Workers & Pages → Create → Import a repository) with build command `npx opennextjs-cloudflare build --dangerouslyUseUnsupportedNextVersion` and deploy command `npx opennextjs-cloudflare deploy`.
7. Staff alerts (optional, later; either or both). Messages contain only the reference and an admin link.
   - LINE: create a LINE Official Account with Messaging API enabled (LINE Developers console), then `npx wrangler secret put LINE_CHANNEL_ACCESS_TOKEN` and `npx wrangler secret put LINE_ALERT_TO` (comma-separated user or group IDs; add the bot to the team group to get its group ID).
   - Email: a Resend account with a verified sending domain, then secrets `RESEND_API_KEY`, `ALERT_EMAIL_FROM` (e.g. `alerts@<domain>`) and `ALERT_EMAIL_TO` (comma-separated).
   - Check in admin → ตั้งค่า → ส่งข้อความทดสอบ.
8. Payment details: log in as owner → ตั้งค่า → enter the receiving account name and PromptPay ID (or bank + account). Until then customers see "ทีมงานจะแจ้งช่องทางชำระเงินให้คุณ".
9. Domain: Workers → unlimit-insure → Settings → Domains & Routes → add the custom domain. Then set `NEXT_PUBLIC_SITE_URL=https://<domain>` as a build variable and redeploy (sitemap, robots, canonical URLs).

## Schema changes

Edit `lib/db/schema.ts` → `npm run db:generate` → review the SQL in `migrations/` → `db:migrate:local` → test → `db:migrate:remote` before deploying code that needs it.

## Windows notes

- `npm install` needs no Python or Visual Studio: `better-sqlite3` is pinned to 12.x, which downloads a prebuilt binary. If a future version falls back to `node-gyp`, use `npm install --ignore-scripts` then `npm rebuild esbuild workerd` (better-sqlite3 is only used by tests and seed scripts).
- If a user-level `CLOUDFLARE_API_TOKEN` is set on the PC with other permissions, `wrangler login` and account detection fail. Clear it for the terminal session only: PowerShell `Remove-Item Env:CLOUDFLARE_API_TOKEN`.

## Notes

- Bundle: ~1.2 MiB gzip (Workers free limit 3 MiB).
- `seed/mock-catalog.sql` deletes and re-inserts catalogue tables. Do not run it against production once real products, quote snapshots or applications exist.
- Customer documents live only in R2 (`applications/<id>/<doc>`); D1 holds metadata. Nothing is public: customers download through a signed cookie, staff through the admin session.
- Admin sessions are signed with the admin password; changing it signs everyone out.
