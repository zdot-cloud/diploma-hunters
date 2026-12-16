# Diploma Hunters — First Semester PDF Store

A production-ready, mobile-first digital-product store for **Diploma Hunters**, built for
Polytechnic Diploma First Year, First Semester students in Bangladesh.

Students browse PDF study packs, pay manually with **bKash / Nagad**, submit a transaction ID,
and receive **admin-verified** download access. PDFs live in a private Supabase Storage bucket and
are delivered only through short-lived signed URLs.

- **Frontend:** Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui + Lucide
- **Backend:** Supabase (Auth, PostgreSQL, Storage, RLS, Edge Function)
- **Hosting:** Netlify (free tier) · **Code:** GitHub
- **Payments:** manual bKash/Nagad verification — no payment gateway, no fake approvals

---

## Features

### Storefront
- Black / yellow Diploma Hunters branding, custom design system, subtle motion.
- Responsive homepage: hero, subject marquee, featured collection, 3-step purchase flow,
  benefits, testimonials, FAQ and CTA.
- Prominent **Check Result** button that opens the official
  [BTEB result portal](https://result.bteb.gov.bd/result-search) in a new tab (no fake checker).
- PDF store with live search, category filters, product cards, preview dialogs and empty states.
- SEO-friendly product pages with metadata, Open Graph, Product JSON-LD and sitemap.

### Authentication (Supabase Auth)
- Email + password sign up with full name, confirm password and email verification.
- Google OAuth sign-in / sign-up.
- Forgot password → email reset link → set new password.
- Secure cookie-based sessions, server-side session refresh (`proxy.ts`), logout.
- Student profile and account settings.

### Student dashboard
- Profile + account status.
- My Purchases (approved PDFs with secure download buttons).
- Orders with pending / approved / rejected states and an order timeline.
- Manual payment submission form with validation.
- Settings (name, phone, password reset, session).

### Admin dashboard (server-verified role)
- Overview: students, PDFs, orders, pending/approved/rejected, recorded revenue.
- PDF management: upload cover + private PDF + optional watermarked preview, edit, delete,
  activate/deactivate, feature on homepage.
- Order management: review payment method / TrxID / sender number, approve, reject, internal notes.
- Student management: search, purchase history, suspend / reactivate.
- Payment settings: bKash number, Nagad number, payment instructions.
- Website settings: hero copy, announcement bar, contact details, social links.

### Security
- PostgreSQL **Row Level Security** on every table.
- Admin role checks inside the database (`is_admin()`), never trusted from the client.
- Atomic `approve_order()` / `reject_order()` RPCs that insert the purchase row.
- Private `pdfs` and `previews` buckets; only `covers` is public.
- Signed download URLs expire in 60 seconds; previews in 3 minutes.
- Server-only service-role client with rate-limited download endpoint.
- Input validation with Zod on both client and server.
- File type + size validation (PDF ≤ 25 MB, cover ≤ 5 MB).
- Duplicate TrxID protection and one-pending-order-per-PDF constraint.
- Suspended accounts are blocked from ordering, downloading and dashboard access.

---

## Project structure

```
src/
  app/
    (site)/                 # public storefront (header/footer)
      page.tsx              # homepage
      store/                # catalogue + product detail + loading state
      checkout/[code]/      # manual payment flow
    (auth)/                 # login, signup, forgot/reset password, verify email
    auth/                   # OAuth + email OTP callback route handlers
    dashboard/              # student area (layout + pages)
    admin/                  # admin area (layout + products/orders/students/settings)
    api/download/[id]/      # signed PDF download (auth + purchase check)
    api/preview/[id]/       # signed watermarked preview
    actions/                # server actions (auth, orders, admin, profile)
    sitemap.ts robots.ts
  components/
    brand/ site/ dashboard/ admin/ ui/
  lib/
    supabase/               # browser, server, admin clients + config
    data.ts orders.ts admin-data.ts auth.ts validation.ts types.ts
supabase/
  migrations/0001_init.sql  # schema, RLS, triggers, storage policies, defaults
  functions/secure-download # optional Edge Function alternative
```

---

## 1. Create the Supabase project

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run the entire contents of
   [`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql).
   This creates tables, indexes, triggers, RPCs, RLS policies, the three storage buckets and
   default site settings.
3. In **Project Settings → API**, copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` secret key → `SUPABASE_SERVICE_ROLE_KEY` (server only)

### Google OAuth

1. In Google Cloud Console create an OAuth 2.0 Client (Web application).
2. Add the authorized redirect URI:
   `https://<project-ref>.supabase.co/auth/v1/callback`
3. In Supabase **Authentication → Providers → Google**, enable it and paste the client ID/secret.
4. In **Authentication → URL Configuration** set:
   - Site URL: `https://your-site.netlify.app` (or `http://localhost:4000` for local)
   - Redirect URLs: `http://localhost:4000/**` and `https://your-site.netlify.app/**`

### Email verification / reset templates

Supabase's default templates work with this app. Keep the confirmation and recovery links
pointing at the project's `/auth/v1/verify` endpoint; the app handles both
`/auth/callback?code=...` and `/auth/confirm?token_hash=...` flows and sends users to the right page.

---

## 2. Create your first admin

Admin rights are **never** granted from the frontend. After you register a normal account:

```sql
-- Replace with the user's id from Authentication → Users
insert into public.admin_roles (user_id, role)
values ('00000000-0000-0000-0000-000000000000', 'admin')
on conflict (user_id) do update set role = 'super_admin';
```

Log out and back in — the **Admin** link appears in the account menu and dashboard.
There is deliberately no UI to promote an account.

---

## 3. Environment variables

Copy `.env.example` to `.env.local` for local development:

```bash
cp .env.example .env.local
```

| Variable | Where | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | public | No trailing slash. Used by SEO + auth redirects. |
| `NEXT_PUBLIC_SUPABASE_URL` | public | Supabase project URL. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | Safe anon key. |
| `SUPABASE_SERVICE_ROLE_KEY` | **server only** | Never prefix with `NEXT_PUBLIC_`. |

> Without Supabase keys the marketing site still renders a demo catalogue so you can review the
> design, but authentication, checkout and the admin dashboard are disabled. Nothing is faked:
> the login screen tells you Supabase is not configured.

---

## 4. Run locally

```bash
bun install
bun run dev --port 4000
```

Open <http://localhost:4000>. Quality gate:

```bash
bun run typecheck
bun run build     # optional locally
```

### First-run checklist
1. Sign up with email → verify via the email link.
2. Log in, open `/admin` after inserting your admin role.
3. **Admin → Settings** set your real bKash/Nagad numbers and instructions.
4. **Admin → PDFs → Upload PDF**: add cover, private PDF, optional preview, price, category.
5. Buy a PDF with a test account, submit a fake TrxID, approve it from admin.
6. Confirm the download appears under **Dashboard → My Purchases** and a signed URL is issued.

---

## 5. Deploy to Netlify (free tier)

1. Push this repository to GitHub.
2. In Netlify, **Add new site → Import from Git** and pick the repo.
3. Netlify reads [`netlify.toml`](netlify.toml) and installs `@netlify/plugin-nextjs`.
4. Add the four environment variables under **Site configuration → Environment variables**.
5. Deploy. Then update:
   - `NEXT_PUBLIC_SITE_URL` to the Netlify URL (or custom domain).
   - Supabase **Site URL** + **Redirect URLs** to the production domain.
   - Google OAuth redirect URI is unchanged (it points at Supabase).
6. Custom domain: add it in Netlify → Domain management, then update Supabase + Google settings
   to the final domain.

Do **not** enable static export — Supabase auth cookies, server actions and signed downloads need
the Next.js runtime provided by the Netlify adapter.

---

## 6. Manual purchase workflow

1. Student clicks **Buy Now** → login required.
2. An order is created with a server-derived price (`prepare_order_insert` trigger) and a
   unique `DH-XXXXX` code.
3. Checkout shows the admin-configured bKash/Nagad numbers and instructions.
4. Student submits **method, TrxID, sender number**. The DB rejects duplicate TrxIDs and
   non-pending orders.
5. Dashboard shows **Pending**.
6. Admin verifies against their payment statement and clicks **Approve & grant access**.
7. `approve_order()` atomically updates the order and inserts a `purchases` row.
8. The student can now download via `/api/download/[productId]`, which checks the purchase and
   issues a 60-second signed URL. No public PDF URL ever reaches the browser.

Rejections keep the order history and set a generic message for the student; internal admin notes
are never shown to students.

---

## 7. Data model

| Table | Purpose |
| --- | --- |
| `profiles` | Student name, email, phone, avatar, suspension flag (auto-created on signup). |
| `admin_roles` | Trusted admin roles (`admin`, `super_admin`). DB-only writes. |
| `products` | PDF metadata, price, cover URL, private file paths, visibility. |
| `orders` | One purchase request per product, server-priced, status enum. |
| `payments` | Method, transaction ID, sender number — one per order, unique TrxID. |
| `purchases` | Granted access (created only by admin approval RPC). |
| `site_settings` | JSON document for payment + website configuration. |

Indexes cover order history, status queues, product visibility, email lookup and unique
user/product purchases. RLS and storage policies are defined in the migration.

---

## 8. Security notes

- `SUPABASE_SERVICE_ROLE_KEY` is only imported by `src/lib/supabase/admin.ts`, which is used
  exclusively inside server actions/routes after `requireAdmin()`.
- Admin pages call `requireAdmin()` on the server; the sidebar is cosmetic.
- Approve/reject go through `security definer` RPCs that verify `is_admin()` inside PostgreSQL.
- Storage policies allow public reads only for `covers`. `pdfs`/`previews` are private.
- The download route validates the authenticated user, suspension state, purchase row and
  applies a simple per-user rate limit before signing.
- Auth actions validate with Zod, use PKCE Supabase sessions and HttpOnly cookies.
- No secrets are committed; `.env.local` is git-ignored.

---

## 9. Scripts

| Command | Description |
| --- | --- |
| `bun run dev --port 4000` | Start development server |
| `bun run typecheck` | TypeScript check |
| `bun run build` | Production build |
| `bun run start` | Start built app |

---

## 10. Optional: deploy the Edge Function

The Next.js download route already implements signed downloads securely. If you prefer to issue
URLs from Supabase directly:

```bash
supabase functions deploy secure-download
supabase secrets set SUPABASE_SERVICE_ROLE_KEY=... # if not auto-injected
```

Call it with the user's access token and `{ "product_id": "..." }`; it returns a 60-second URL.

---

## 11. Troubleshooting

- **“Supabase isn’t connected”** — environment variables are missing or the dev server wasn’t
  restarted after editing `.env.local`.
- **Google login returns to `/login?error=oauth`** — check the Supabase redirect allow-list and
  the Google authorized redirect URI.
- **Emails don’t arrive** — Supabase free tier uses a limited SMTP sender; check spam or configure
  custom SMTP later if needed.
- **Cover upload fails** — the `covers` bucket must exist (created by the migration) and the file
  must be PNG/JPG/WebP under 5 MB.
- **Download says access denied** — approval may not have completed; check Orders → status and
  the `purchases` row.
- **Admin link missing** — insert the role in `admin_roles`, then sign out/in.

---

© Diploma Hunters. Independent study-resource platform, not affiliated with BTEB.
