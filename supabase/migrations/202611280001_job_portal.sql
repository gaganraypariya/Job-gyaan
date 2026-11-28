-- Job Gyaan additive migration. Run in Supabase SQL Editor after backing up your project.
-- Existing rows and existing columns are preserved; new columns have safe defaults.
ALTER TABLE public.jobs ADD COLUMN IF NOT EXISTS selection_process text;
ALTER TABLE public.jobs ADD COLUMN IF NOT EXISTS salary text;
ALTER TABLE public.jobs ADD COLUMN IF NOT EXISTS application_process text;
ALTER TABLE public.jobs ADD COLUMN IF NOT EXISTS state text;
ALTER TABLE public.jobs ADD COLUMN IF NOT EXISTS job_type text;
ALTER TABLE public.jobs ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'published';
ALTER TABLE public.jobs ADD COLUMN IF NOT EXISTS is_featured boolean NOT NULL DEFAULT false;
ALTER TABLE public.jobs ADD COLUMN IF NOT EXISTS published_at timestamptz;
ALTER TABLE public.jobs ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

-- Keep timestamp current when a row changes.
CREATE OR REPLACE FUNCTION public.set_jobs_updated_at()
RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;
DROP TRIGGER IF EXISTS jobs_updated_at ON public.jobs;
CREATE TRIGGER jobs_updated_at BEFORE UPDATE ON public.jobs FOR EACH ROW EXECUTE FUNCTION public.set_jobs_updated_at();

CREATE INDEX IF NOT EXISTS jobs_category_status_created_idx ON public.jobs (category, status, created_at DESC);
CREATE INDEX IF NOT EXISTS jobs_featured_status_idx ON public.jobs (is_featured, status);
CREATE INDEX IF NOT EXISTS jobs_state_status_idx ON public.jobs (state, status);
CREATE UNIQUE INDEX IF NOT EXISTS jobs_slug_unique_idx ON public.jobs (slug);

-- Enable RLS. Public users can read only published notices; only Supabase Auth users
-- whose server-issued app_metadata.role is admin can manage records.
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Published jobs are readable by everyone" ON public.jobs;
CREATE POLICY "Published jobs are readable by everyone" ON public.jobs FOR SELECT USING (status = 'published');
DROP POLICY IF EXISTS "Admins manage jobs" ON public.jobs;
CREATE POLICY "Admins manage jobs" ON public.jobs FOR ALL TO authenticated
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
-- Admin login additionally requires the user's email to be in server env ADMIN_EMAILS.
-- Assign app_metadata.role=admin to trusted user IDs via Supabase Dashboard / Admin API.
