# Job Gyaan

A Next.js App Router government-job information portal backed by the existing Supabase `public.jobs` table.

## Setup
1. Install dependencies with `npm install`.
2. Add environment variables in `.env.local` (never commit secrets):
   - `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL.
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase publishable/anon key.
   - `NEXT_PUBLIC_SITE_URL` — canonical deployed site URL, e.g. `https://example.com`.
   - `ADMIN_EMAILS` — comma-separated approved administrator email addresses.
3. Apply `supabase/migrations/202611280001_job_portal.sql` in the Supabase SQL Editor. It is additive and preserves existing records. Existing rows default to published; new admin-created records default to draft.
4. Create an Auth user for each administrator and set its **app_metadata** claim to `{"role":"admin"}` using the trusted Supabase Dashboard/Admin API. Do not set this role from user-editable metadata. Configure Supabase Auth redirect/site URLs for the deployed domain.
5. Run `npm run dev`, then `npm run build` for production validation.

## Features
Responsive job listings, category/state/department pages, search, pagination, job detail SEO and structured data, sitemap/robots, WhatsApp/Telegram sharing, print action, and a Supabase Auth-protected dashboard. Public database reads are restricted by RLS to published records. Admin writes require both an allowlisted email and the trusted `app_metadata.role=admin` database policy.

## Existing schema / deployment notes
The repository did not include a database dump or Supabase schema, so the exact live table definition could not be inspected. This migration adds the requested columns without dropping or resetting data. The existing app assumes `jobs` already has `id`, `title`, `slug`, `category`, `organization`, `location`, `qualification`, `vacancies`, `start_date`, `last_date`, fee fields, `age_min`, `age_max`, `apply_link`, `notification_link`, `description`, and `created_at`. Confirm those columns and any existing RLS policies in your Supabase project before applying. This GitHub environment cannot run `npm install` or `npm run build`; build validation must be run in the repository checkout/CI.

Listings only become visible when published; no fake job data is seeded. Official details should always be confirmed at the issuer's website.
